import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';

export interface AppVersionInfo {
  versionName: string;
  versionCode: number;
  packageName: string;
}

export interface AppUpdateProgress {
  receivedBytes: number;
  totalBytes: number;
  /** -1 when the server does not provide a content length. */
  progress: number;
}

interface NativeAppUpdater {
  getAppInfo(): Promise<AppVersionInfo>;
  downloadAndInstall(options: { url: string }): Promise<{ installerOpened: boolean }>;
  addListener(
    eventName: 'downloadProgress',
    listener: (progress: AppUpdateProgress) => void,
  ): Promise<PluginListenerHandle>;
}

export const appUpdater = registerPlugin<NativeAppUpdater>('AppUpdater');

export interface AppUpdateCheckResult {
  currentVersion: string;
  latestVersion: string;
  updateAvailable: boolean;
  releaseNotes: string;
  downloadUrl: string;
  releaseUrl: string;
  publishedAt?: string;
}

interface GitHubRelease {
  tag_name: string;
  body: string | null;
  html_url: string;
  published_at: string | null;
  assets: Array<{
    name: string;
    browser_download_url: string;
  }>;
}

const LATEST_RELEASE_API =
  'https://api.github.com/repos/AYUB-ALIKHAN-J/moneymanager/releases/latest';

export function isAndroidUpdaterAvailable(): boolean {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
}

export async function checkForAppUpdate(): Promise<AppUpdateCheckResult> {
  if (!isAndroidUpdaterAvailable()) {
    throw new Error('App updates are available only in the Android app.');
  }

  const [appInfo, release] = await Promise.all([
    appUpdater.getAppInfo(),
    fetchLatestRelease(),
  ]);
  const latestVersion = release.tag_name.replace(/^v/i, '');
  const expectedAssetName = `buxman-${latestVersion}.apk`.toLowerCase();
  const apkAsset =
    release.assets.find((asset) => asset.name.toLowerCase() === expectedAssetName) ??
    release.assets.find((asset) => asset.name.toLowerCase().endsWith('.apk'));

  if (!apkAsset) {
    throw new Error('The latest GitHub release does not include an APK yet.');
  }
  if (!apkAsset.browser_download_url.startsWith('https://github.com/AYUB-ALIKHAN-J/moneymanager/releases/download/')) {
    throw new Error('The release APK URL is not a trusted GitHub release link.');
  }

  return {
    currentVersion: appInfo.versionName,
    latestVersion,
    updateAvailable: compareVersions(latestVersion, appInfo.versionName) > 0,
    releaseNotes: release.body?.trim() ?? '',
    downloadUrl: apkAsset.browser_download_url,
    releaseUrl: release.html_url,
    publishedAt: release.published_at ?? undefined,
  };
}

async function fetchLatestRelease(): Promise<GitHubRelease> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(LATEST_RELEASE_API, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(
        response.status === 404
          ? 'No published Android release was found on GitHub.'
          : `GitHub could not check for updates (HTTP ${response.status}).`,
      );
    }

    const release = (await response.json()) as GitHubRelease;
    if (!release.tag_name || !Array.isArray(release.assets)) {
      throw new Error('GitHub returned release information in an unexpected format.');
    }
    return release;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('The update check timed out. Check your connection and try again.');
    }
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function compareVersions(left: string, right: string): number {
  const leftParts = parseVersion(left);
  const rightParts = parseVersion(right);

  for (let index = 0; index < 3; index += 1) {
    if (leftParts[index] !== rightParts[index]) {
      return leftParts[index] > rightParts[index] ? 1 : -1;
    }
  }
  return 0;
}

function parseVersion(version: string): [number, number, number] {
  const match = /^v?(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/i.exec(version.trim());
  if (!match) {
    throw new Error(`Cannot compare app version “${version}”.`);
  }
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}
