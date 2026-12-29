package com.pixel.reimburse

import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import androidx.activity.result.ActivityResult
import androidx.core.content.FileProvider
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.ActivityCallback
import com.getcapacitor.annotation.CapacitorPlugin
import java.io.File
import java.net.HttpURLConnection
import java.net.URI
import java.net.URL
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicBoolean

@CapacitorPlugin(name = "AppUpdater")
class AppUpdaterPlugin : Plugin() {
    private val executor = Executors.newSingleThreadExecutor()
    private val mainHandler = Handler(Looper.getMainLooper())
    private val downloadInProgress = AtomicBoolean(false)
    private var pendingApkFile: File? = null

    @PluginMethod
    fun getAppInfo(call: PluginCall) {
        try {
            val packageInfo = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                context.packageManager.getPackageInfo(
                    context.packageName,
                    android.content.pm.PackageManager.PackageInfoFlags.of(0)
                )
            } else {
                @Suppress("DEPRECATION")
                context.packageManager.getPackageInfo(context.packageName, 0)
            }
            val result = JSObject().apply {
                put("versionName", packageInfo.versionName ?: "")
                put("versionCode", if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    packageInfo.longVersionCode
                } else {
                    @Suppress("DEPRECATION")
                    packageInfo.versionCode.toLong()
                })
                put("packageName", context.packageName)
            }
            call.resolve(result)
        } catch (error: Exception) {
            call.reject("Unable to read the installed app version", error)
        }
    }

    @PluginMethod
    fun downloadAndInstall(call: PluginCall) {
        val downloadUrl = call.getString("url")?.trim()
        if (downloadUrl.isNullOrEmpty()) {
            call.reject("A release APK URL is required")
            return
        }
        if (!isTrustedReleaseUrl(downloadUrl)) {
            call.reject("The release APK URL is not a trusted GitHub release")
            return
        }
        if (!downloadInProgress.compareAndSet(false, true)) {
            call.reject("An app update is already in progress")
            return
        }

        executor.execute {
            try {
                val apkFile = downloadApk(downloadUrl)
                mainHandler.post {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
                        !context.packageManager.canRequestPackageInstalls()
                    ) {
                        pendingApkFile = apkFile
                        val settingsIntent = Intent(
                            Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:${context.packageName}")
                        )
                        try {
                            startActivityForResult(call, settingsIntent, "handleInstallPermissionResult")
                        } catch (error: Exception) {
                            pendingApkFile = null
                            apkFile.delete()
                            downloadInProgress.set(false)
                            call.reject("Could not open Android's install permission settings", error)
                        }
                    } else {
                        launchInstaller(call, apkFile)
                    }
                }
            } catch (error: Exception) {
                mainHandler.post {
                    downloadInProgress.set(false)
                    call.reject(error.message ?: "Unable to download the app update", error)
                }
            }
        }
    }

    @ActivityCallback
    private fun handleInstallPermissionResult(call: PluginCall?, result: ActivityResult) {
        val apkFile = pendingApkFile
        pendingApkFile = null
        if (call == null || apkFile == null) {
            apkFile?.delete()
            downloadInProgress.set(false)
            return
        }

        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O ||
            !context.packageManager.canRequestPackageInstalls()
        ) {
            apkFile.delete()
            downloadInProgress.set(false)
            call.reject("Allow Buxman to install unknown apps, then try the update again")
            return
        }

        launchInstaller(call, apkFile)
    }

    private fun launchInstaller(call: PluginCall, apkFile: File) {
        try {
            val apkUri = FileProvider.getUriForFile(
                context,
                "${context.packageName}.fileprovider",
                apkFile
            )
            val installIntent = Intent(Intent.ACTION_VIEW).apply {
                setDataAndType(apkUri, "application/vnd.android.package-archive")
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            }
            if (installIntent.resolveActivity(context.packageManager) == null) {
                throw IllegalStateException("No Android package installer is available")
            }
            context.startActivity(installIntent)
            call.resolve(JSObject().apply { put("installerOpened", true) })
        } catch (error: Exception) {
            call.reject(error.message ?: "Could not open the Android package installer", error)
        } finally {
            downloadInProgress.set(false)
        }
    }

    private fun downloadApk(downloadUrl: String): File {
        val updatesDirectory = File(context.cacheDir, "updates")
        if (!updatesDirectory.exists() && !updatesDirectory.mkdirs()) {
            throw IllegalStateException("Could not prepare app update storage")
        }

        val partialFile = File(updatesDirectory, "buxman-update.apk.part")
        val apkFile = File(updatesDirectory, "buxman-update.apk")
        partialFile.delete()

        var connection: HttpURLConnection? = null
        try {
            connection = URL(downloadUrl).openConnection() as? HttpURLConnection
                ?: throw IllegalStateException("Unsupported release download connection")
            connection.instanceFollowRedirects = true
            connection.connectTimeout = 20_000
            connection.readTimeout = 30_000
            connection.setRequestProperty("User-Agent", "Buxman-Android-Updater")
            connection.setRequestProperty("Accept", "application/octet-stream")

            val responseCode = connection.responseCode
            if (responseCode != HttpURLConnection.HTTP_OK) {
                throw IllegalStateException("GitHub returned HTTP $responseCode for the APK")
            }
            if (!isTrustedFinalDownloadUrl(connection.url.toURI())) {
                throw IllegalStateException("GitHub redirected the APK download to an untrusted host")
            }

            val totalBytes = connection.contentLengthLong
            if (totalBytes > MAX_APK_BYTES) {
                throw IllegalStateException("The release APK is larger than the 200 MB safety limit")
            }

            var receivedBytes = 0L
            var lastReportedProgress = -2
            var lastUnknownSizeReport = 0L
            connection.inputStream.use { input ->
                partialFile.outputStream().buffered().use { output ->
                    val buffer = ByteArray(DEFAULT_BUFFER_SIZE)
                    while (true) {
                        val count = input.read(buffer)
                        if (count < 0) break
                        receivedBytes += count
                        if (receivedBytes > MAX_APK_BYTES) {
                            throw IllegalStateException("The release APK is larger than the 200 MB safety limit")
                        }
                        output.write(buffer, 0, count)

                        val progress = if (totalBytes > 0) {
                            ((receivedBytes * 100) / totalBytes).toInt().coerceIn(0, 100)
                        } else {
                            -1
                        }
                        val shouldReport = if (progress >= 0) {
                            progress != lastReportedProgress
                        } else {
                            receivedBytes - lastUnknownSizeReport >= UNKNOWN_SIZE_PROGRESS_INTERVAL
                        }
                        if (shouldReport) {
                            lastReportedProgress = progress
                            lastUnknownSizeReport = receivedBytes
                            emitProgress(receivedBytes, totalBytes, progress)
                        }
                    }
                }
            }

            if (receivedBytes == 0L || !hasZipSignature(partialFile)) {
                throw IllegalStateException("The downloaded file is not a valid APK archive")
            }
            if (totalBytes > 0 && receivedBytes != totalBytes) {
                throw IllegalStateException("The APK download ended before the file was complete")
            }

            if (apkFile.exists() && !apkFile.delete()) {
                throw IllegalStateException("Could not replace the previous app update")
            }
            if (!partialFile.renameTo(apkFile)) {
                throw IllegalStateException("Could not save the downloaded app update")
            }
            emitProgress(receivedBytes, totalBytes, 100)
            return apkFile
        } catch (error: Exception) {
            partialFile.delete()
            throw error
        } finally {
            connection?.disconnect()
        }
    }

    private fun emitProgress(receivedBytes: Long, totalBytes: Long, progress: Int) {
        mainHandler.post {
            notifyListeners("downloadProgress", JSObject().apply {
                put("receivedBytes", receivedBytes)
                put("totalBytes", totalBytes)
                put("progress", progress)
            })
        }
    }

    private fun hasZipSignature(file: File): Boolean {
        return file.inputStream().use { input ->
            input.read() == 0x50 && input.read() == 0x4b &&
                input.read() == 0x03 && input.read() == 0x04
        }
    }

    private fun isTrustedReleaseUrl(value: String): Boolean {
        return try {
            val uri = URI(value)
            uri.scheme.equals("https", ignoreCase = true) &&
                uri.host.equals("github.com", ignoreCase = true) &&
                uri.path.startsWith("/AYUB-ALIKHAN-J/moneymanager/releases/download/")
        } catch (_: Exception) {
            false
        }
    }

    private fun isTrustedFinalDownloadUrl(uri: URI): Boolean {
        val allowedHosts = setOf(
            "github.com",
            "release-assets.githubusercontent.com",
            "objects.githubusercontent.com"
        )
        return uri.scheme.equals("https", ignoreCase = true) &&
            uri.host?.lowercase() in allowedHosts
    }

    companion object {
        private const val MAX_APK_BYTES = 200L * 1024L * 1024L
        private const val UNKNOWN_SIZE_PROGRESS_INTERVAL = 1024L * 1024L
    }
}