import { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { toast } from '@/lib/toast';
import { triggerBuxMilestone } from '@/lib/bux-milestone';

import { Expense, ExpenseStatus } from '@/types/expense';
import { useTransactionStore } from '@/lib/useTransactionStore';
import { storageService } from '@/lib/storage';
import { settingsService } from '@/lib/settings';
import { haptics } from '@/lib/haptics';
import { smsParser } from '@/lib/sms-parser';
import { nlpEngine } from '@/lib/nlp-engine';
import { ocrService } from '@/lib/ocr-service';
import { mediaStorage } from '@/lib/media-storage';
import { localIntelligence } from '@/lib/intelligence';
import {
  findDuplicateExpense,
  applySettlementMatch,
  SettlementMatch,
} from '@/lib/mobile-loop-intelligence';
import { Sheet } from '@/components/ui/m';
import { formatCurrency } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';
import { mileageService, fuelService } from '@/lib/modules-storage';
import { audio } from '@/lib/audio';
import {
  AppSpace,
  LifeModuleId,
  MoneySubTab,
  Tab,
  resolveLegacyTab,
} from '@/lib/nav-config';

import { Screen, useGlobalBackListener, useBackHandler } from '@/components/ui/m';
import { MobileDock } from '@/components/shell/MobileDock';
import { MoneySpace } from '@/components/shell/MoneySpace';
import { LifeSpace } from '@/components/shell/LifeSpace';
import { FEATURES } from '@/config/features';
import { BiometricLock } from '@/components/biometric-lock';
import { SMSExpenseNudge } from '@/components/sms-expense-nudge';
import { PermissionGuard } from '@/components/permission-guard';
import { FloatingAddMenu } from '@/components/floating-add-menu';
import { GlobalLiveWorkoutBar } from '@/components/gym/GlobalLiveWorkoutBar';
import { DashboardModule } from '@/components/dashboard/DashboardModule';
import { Bux } from '@/components/brand/Bux';
import { AskBuxSheet } from '@/components/AskBuxSheet';
import { AskBuxContextualLaunch } from '@/components/ask-bux/types';
import { ExpenseDetailView } from '@/components/ExpenseDetailView';

const ExpenseForm = lazy(() =>
  import('@/components/expense-form').then((m) => ({ default: m.ExpenseForm }))
);
const PendingTransactionsModal = lazy(() =>
  import('@/components/pending-transactions-modal').then((m) => ({ default: m.PendingTransactionsModal }))
);
const SmsInboxScannerModal = lazy(() =>
  import('@/components/sms-inbox-scanner-modal').then((m) => ({ default: m.SmsInboxScannerModal }))
);
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const SettingsPageModule = lazy(() =>
  import('@/components/settings-page').then((m) => ({ default: m.SettingsPage }))
);

const SPACE_ORDER: Record<AppSpace, number> = {
  home: 0,
  money: 1,
  life: 2,
  you: 3,
};

const pageVariants = {
  initial: (dir: number) => ({
    opacity: 0,
    x: dir === 0 ? 0 : dir * 24,
    scaleX: 1.03,
    scaleY: 0.972,
  }),
  animate: {
    opacity: 1,
    x: 0,
    scaleX: [1.03, 0.986, 1.005, 1],
    scaleY: [0.972, 1.014, 0.996, 1],
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir === 0 ? 0 : -dir * 16,
    scaleX: 0.98,
    scaleY: 1.015,
    transition: { duration: 0.12, ease: [0.4, 0, 1, 1] as const },
  }),
};

const Index = ({ splashActive = false }: { splashActive?: boolean }) => {
  const reduceMotion = useReducedMotion();
  const [expenses, setExpenses] = useState(() => storageService.getExpenses());
  const [logs, setLogs] = useState(() => fuelService.getLogs());
  const [vehicles, setVehicles] = useState(() => mileageService.getVehicles());
  const [settings, setSettings] = useState(() => settingsService.get());

  const [activeSpace, setActiveSpace] = useState<AppSpace>('home');
  const [navDirection, setNavDirection] = useState<number>(1);
  const [moneySubTab, setMoneySubTab] = useState<MoneySubTab>('expenses');
  const [activeLifeModule, setActiveLifeModule] = useState<LifeModuleId | null>(null);
  const [dockHiddenByScroll, setDockHiddenByScroll] = useState(false);

  const [isFabOpen, setIsFabOpen] = useState(false);
  const [autoOpenExpenseForm, setAutoOpenExpenseForm] = useState(false);
  const [sharedDraftExpense, setSharedDraftExpense] = useState<Expense | undefined>(undefined);
  const [isCapturedExpenseEdit, setIsCapturedExpenseEdit] = useState(false);
  const [settlementMatch, setSettlementMatch] = useState<SettlementMatch | null>(null);
  const [expenseToDelete, setExpenseToDelete] = useState<Expense | null>(null);
  const [isSmsScanOpen, setIsSmsScanOpen] = useState(false);
  const [isAskBuxOpen, setIsAskBuxOpen] = useState(false);
  const [askBuxContext, setAskBuxContext] = useState<AskBuxContextualLaunch | null>(null);
  const [askBuxSelectedExpense, setAskBuxSelectedExpense] = useState<Expense | null>(null);
  const handledShareIds = useRef(new Set<string>());

  const { theme, toggle: toggleTheme } = useTheme();

  const switchSpace = useCallback((nextSpace: AppSpace) => {
    setActiveSpace((prev) => {
      if (prev !== nextSpace) {
        setNavDirection(SPACE_ORDER[nextSpace] >= SPACE_ORDER[prev] ? 1 : -1);
      }
      return nextSpace;
    });
  }, []);

  // Navigate using either legacy Tab IDs or new spaces
  const navigateToLegacyTab = useCallback((tab: Tab) => {
    haptics.selection();
    setDockHiddenByScroll(false);
    const resolved = resolveLegacyTab(tab);
    switchSpace(resolved.space);
    if (resolved.moneyTab) setMoneySubTab(resolved.moneyTab);
    setActiveLifeModule(resolved.lifeModule ?? null);
  }, [switchSpace]);

  // Android back button stack: sheets/full-screen modules pop via their own useBackHandler;
  // when at space root, return to Home first, then exit on Home.
  useBackHandler(activeSpace !== 'home', () => {
    setActiveSpace('home');
    setDockHiddenByScroll(false);
    return true;
  });

  useBackHandler(isSmsScanOpen, () => {
    setIsSmsScanOpen(false);
    return true;
  });

  useGlobalBackListener(() => {
    if (Capacitor.isNativePlatform()) {
      CapApp.exitApp().catch(() => {});
    }
  });

  useEffect(() => {
    audio.unlock();

    const handleSettingsUpdate = () => {
      setSettings(settingsService.get());
    };
    const handleExpensesUpdate = () => {
      setExpenses(storageService.getExpenses());
    };
    const handleDeepLink = (e: Event) => {
      const url = (e as CustomEvent).detail?.url || '';
      if (url.includes('add-expense')) {
        setAutoOpenExpenseForm(true);
        haptics.medium();
      }
    };
    const handleAppNavigate = (e: Event) => {
      const targetTab = (e as CustomEvent).detail;
      if (targetTab && typeof targetTab === 'string') {
        navigateToLegacyTab(targetTab as Tab);
      }
    };
    const handleTriggerSmsScan = () => {
      setIsSmsScanOpen(true);
      haptics.medium();
    };
    const handleOpenAskBux = (e: Event) => {
      const detail = (e as CustomEvent<AskBuxContextualLaunch | undefined>).detail;
      setAskBuxContext(detail || null);
      setIsAskBuxOpen(true);
      haptics.selection();
    };
    const warnIfShareDuplicate = (amount: number, sharedText = '', vendor = '') => {
      if (amount <= 0) return false;
      const parsedReference = sharedText.match(/\b(?:utr|upi\s*ref(?:erence)?|ref(?:erence)?(?:\s*(?:no|#))?|transaction\s*(?:id|ref))\s*[:.#-]?\s*([A-Z0-9-]{6,})/i)?.[1]?.toLowerCase();
      const now = Date.now();
      const normalizedVendor = vendor.trim().toLowerCase();
      const duplicateInExpenses = storageService.getExpenses().some((expense) => {
        const referenceMatch = parsedReference && `${expense.description} ${expense.vendor}`.toLowerCase().includes(parsedReference);
        const createdAt = expense.createdAt ? new Date(expense.createdAt).getTime() : NaN;
        const sameVendor = normalizedVendor && expense.vendor.trim().toLowerCase() === normalizedVendor;
        const withinWindow = Number.isFinite(createdAt) && Math.abs(createdAt - now) <= 5 * 60_000;
        return (Boolean(referenceMatch) && withinWindow) || (
          sameVendor && Math.abs(expense.amount - amount) <= 1 &&
          withinWindow
        );
      });
      const duplicateInQueue = useTransactionStore.getState().transactions.some((transaction) => {
        const referenceMatch = parsedReference && (
          transaction.reference?.toLowerCase() === parsedReference ||
          transaction.rawText.toLowerCase().includes(parsedReference)
        );
        const sameVendor = normalizedVendor && transaction.merchant.trim().toLowerCase() === normalizedVendor;
        const withinWindow = Math.abs(transaction.timestamp - now) <= 5 * 60_000;
        return (Boolean(referenceMatch) && withinWindow) || (
          sameVendor && Math.abs(transaction.amount - amount) <= 1 &&
          withinWindow
        );
      });
      const duplicate = Boolean(duplicateInExpenses || duplicateInQueue);
      if (duplicate) {
        toast.warning('Possible duplicate transaction', {
          description: 'A matching amount, merchant and time or payment reference is already recorded or queued.',
        });
      }
      return duplicate;
    };
    const handleShareIntent = async (e: Event) => {
      const detail = (e as CustomEvent).detail as { shareId?: string; type?: 'text' | 'image'; text?: string; dataUrl?: string } | undefined;
      if (!detail) return;
      if (detail.shareId && handledShareIds.current.has(detail.shareId)) return;
      if (detail.shareId) {
        handledShareIds.current.add(detail.shareId);
        (window as Window & { NativeBridge?: { acknowledgePendingShareIntent?: (id: string) => void } })
          .NativeBridge?.acknowledgePendingShareIntent?.(detail.shareId);
      }
      haptics.medium();
      const today = new Date().toISOString().split('T')[0];

      const sharedText = detail.type === 'text' ? detail.text || '' : '';
      const parsedSms = sharedText ? smsParser.parse(sharedText) : null;
      const parsedNlp = sharedText && !parsedSms ? nlpEngine.parse(sharedText) : null;
      const parsedAmount = parsedSms?.amount || parsedNlp?.amount || 0;
      const parsedVendor = parsedSms?.vendor || parsedNlp?.vendor || '';
      const shareDuplicate = warnIfShareDuplicate(parsedAmount, sharedText, parsedVendor);

      if (detail.type === 'text' && detail.text) {
        const sms = parsedSms;
        const nlp = parsedNlp;
        const amount = sms?.amount || nlp?.amount || 0;
        const vendor = sms?.vendor || nlp?.vendor || '';
        const date = sms?.date || nlp?.date || today;
        const category = localIntelligence.predictCategory(`${vendor} ${detail.text}`, amount);
        const clearCapture = amount > 0 && Boolean(vendor.trim()) && !/^(unknown|unknown merchant)$/i.test(vendor.trim());
        if (clearCapture && !shareDuplicate) {
          const now = new Date().toISOString();
          const expense: Expense = {
            id: `SHARE_${Math.random().toString(36).slice(2, 11)}`,
            amount,
            vendor: vendor.trim(),
            date,
            category,
            description: detail.text,
            status: 'approved',
            isReimbursement: false,
            currency: 'INR',
            type: 'debit',
            source: 'share_text',
            createdAt: now,
            updatedAt: now,
          };
          const updated = storageService.addExpense(expense);
          setExpenses(updated);
          toast.success(`Added ₹${amount} · ${vendor}`, {
            duration: 7000,
            action: {
              label: 'Edit',
              onClick: () => window.dispatchEvent(new CustomEvent('edit-captured-expense', { detail: expense })),
            },
            cancel: {
              label: 'Undo',
              onClick: () => {
                setExpenses(storageService.deleteExpense(expense.id));
                toast.info('Capture undone');
              },
            },
          });
          haptics.success();
          return;
        }
        setIsCapturedExpenseEdit(false);
        setSharedDraftExpense({
          id: 'SHARE_' + Math.random().toString(36).substring(2, 10),
          amount,
          vendor,
          date,
          category,
          description: detail.text,
          status: 'pending',
          isReimbursement: false,
          currency: 'INR',
          source: 'share_text',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        setAutoOpenExpenseForm(true);
      } else if (detail.type === 'image' && detail.dataUrl) {
        setIsCapturedExpenseEdit(false);
        const toastId = toast.loading('Scanning shared receipt...');
        try {
          const ocr = await ocrService.scanReceipt(detail.dataUrl);
          warnIfShareDuplicate(ocr.amount || 0, '', ocr.vendor || '');
          const storedRef = await mediaStorage.saveImage('receipt_' + Date.now(), detail.dataUrl);
          toast.dismiss(toastId);
          setSharedDraftExpense({
            id: 'SHARE_' + Math.random().toString(36).substring(2, 10),
            amount: ocr.amount || 0,
            vendor: ocr.vendor || '',
            date: ocr.date || today,
            category: ocr.category || 'meals',
            description: 'Shared receipt',
            receiptImage: storedRef,
            status: 'pending',
            isReimbursement: false,
            currency: 'INR',
            source: 'share_image',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
          setAutoOpenExpenseForm(true);
        } catch {
          toast.dismiss(toastId);
          toast.error('Could not read shared receipt, opening manual form');
          setSharedDraftExpense({
            id: 'SHARE_' + Math.random().toString(36).substring(2, 10),
            amount: 0,
            vendor: '',
            date: today,
            category: 'other',
            description: 'Shared receipt',
            receiptImage: detail.dataUrl,
            status: 'pending',
            isReimbursement: false,
            currency: 'INR',
            source: 'share_image',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
          setAutoOpenExpenseForm(true);
        }
      }
    };

    const handleSettlementMatch = (e: Event) => {
      const match = (e as CustomEvent).detail as SettlementMatch | undefined;
      if (match) {
        setSettlementMatch(match);
        haptics.medium();
      }
    };
    const handleEditCapturedExpense = (e: Event) => {
      const expense = (e as CustomEvent<Expense>).detail;
      if (!expense) return;
      setIsCapturedExpenseEdit(true);
      setSharedDraftExpense(expense);
      setAutoOpenExpenseForm(true);
    };

    window.addEventListener('settings-updated', handleSettingsUpdate);
    window.addEventListener('expenses-updated', handleExpensesUpdate);
    window.addEventListener('app-deep-link', handleDeepLink);
    window.addEventListener('app-navigate', handleAppNavigate);
    window.addEventListener('trigger-sms-scan', handleTriggerSmsScan);
    window.addEventListener('open-ask-bux', handleOpenAskBux);
    window.addEventListener('app-share-intent', handleShareIntent);
    window.addEventListener('upi-settlement-match', handleSettlementMatch);
    window.addEventListener('edit-captured-expense', handleEditCapturedExpense);

    // Recover ACTION_SEND payloads saved before React mounted on a cold start.
    const nativeBridge = (window as Window & {
      NativeBridge?: { getPendingShareIntents?: () => string | null };
    }).NativeBridge;
    try {
      const pendingShares = nativeBridge?.getPendingShareIntents?.();
      if (pendingShares) {
        const queued = JSON.parse(pendingShares) as Array<Record<string, unknown>>;
        queued.forEach((detail) => {
          window.dispatchEvent(new CustomEvent('app-share-intent', { detail }));
        });
      }
    } catch (error) {
      console.error('Could not restore shared content', error);
    }

    return () => {
      window.removeEventListener('settings-updated', handleSettingsUpdate);
      window.removeEventListener('expenses-updated', handleExpensesUpdate);
      window.removeEventListener('app-deep-link', handleDeepLink);
      window.removeEventListener('app-navigate', handleAppNavigate);
      window.removeEventListener('trigger-sms-scan', handleTriggerSmsScan);
      window.removeEventListener('open-ask-bux', handleOpenAskBux);
      window.removeEventListener('app-share-intent', handleShareIntent);
      window.removeEventListener('upi-settlement-match', handleSettlementMatch);
      window.removeEventListener('edit-captured-expense', handleEditCapturedExpense);
    };
  }, [navigateToLegacyTab]);

  const handleAddExpense = (expense: Expense) => {
    // Duplicate SMS + Receipt guard: merge receipt into matching recent transaction without receipt
    if (expense.receiptImage) {
      const dup = findDuplicateExpense(expense, expenses);
      if (dup && !dup.receiptImage) {
        const merged = storageService.updateExpense({
          ...dup,
          receiptImage: expense.receiptImage,
          vendor: dup.vendor === 'Unknown Merchant' && expense.vendor ? expense.vendor : dup.vendor,
        });
        setExpenses(merged);
        toast.success(`Merged receipt into existing ${formatCurrency(dup.amount)} expense`);
        haptics.success();
        return;
      }
    }

    const isFirstExpense = expenses.length === 0;
    const updated = storageService.addExpense(expense);
    setExpenses(updated);
    toast.success('Expense added');
    haptics.success();
    if (isFirstExpense) {
      triggerBuxMilestone({
        type: 'first-expense',
        title: 'First expense logged!',
        subtitle: 'Bux is officially keeping count.',
      });
    }
  };

  const handleUpdateExpense = (expense: Expense) => {
    const updated = storageService.updateExpense(expense);
    setExpenses(updated);
    toast.success('Updated');
    haptics.success();
  };

  const handleDeleteExpense = (id: string) => {
    const exp = expenses.find((e) => e.id === id);
    if (exp) setExpenseToDelete(exp);
  };

  const confirmDeleteExpense = () => {
    if (!expenseToDelete) return;
    const updated = storageService.deleteExpense(expenseToDelete.id);
    setExpenses(updated);
    setExpenseToDelete(null);
    toast.success('Deleted');
    haptics.medium();
  };

  const handleDeleteAll = () => {
    storageService.saveExpenses([]);
    setExpenses([]);
    toast.success('All cleared');
    haptics.medium();
  };

  const handleBatchDelete = (ids: string[]) => {
    const updated = storageService.batchDeleteExpenses(ids);
    setExpenses(updated);
    toast.success(`${ids.length} deleted`);
    haptics.medium();
  };

  const handleBatchStatus = (ids: string[], status: ExpenseStatus) => {
    const updated = storageService.batchUpdateStatus(ids, status);
    setExpenses(updated);
    toast.success(`Marked ${status}`);
    haptics.success();
  };

  const handleScrollDirection = useCallback((dir: 'up' | 'down') => {
    setDockHiddenByScroll(dir === 'down');
  }, []);

  const hideDock = dockHiddenByScroll || !!activeLifeModule || autoOpenExpenseForm;

  return (
    <BiometricLock enabled={!!settings.biometricLock} deferPrompt={splashActive}>
      <PermissionGuard>
        {FEATURES.gym && <GlobalLiveWorkoutBar
          dockHidden={hideDock}
          suppressed={activeLifeModule === 'gym'}
        />}

        <div className="min-h-[100dvh] bg-background text-foreground max-w-[480px] mx-auto relative overflow-x-hidden">
          <AnimatePresence mode="wait" custom={navDirection}>
            <motion.div
              key={activeSpace}
              custom={navDirection}
              variants={pageVariants}
              initial={reduceMotion ? false : 'initial'}
              animate="animate"
              exit={reduceMotion ? undefined : 'exit'}
              transition={
                reduceMotion
                  ? { duration: 0.01 }
                  : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
              }
              className="will-change-transform origin-center"
            >
              {activeSpace === 'home' && (
                <Screen onScrollDirection={handleScrollDirection}>
                  <SMSExpenseNudge onAdd={handleAddExpense} />
                  <DashboardModule
                    expenses={expenses}
                    onNavigate={navigateToLegacyTab}
                    onUpdateExpense={handleUpdateExpense}
                    onDeleteExpense={handleDeleteExpense}
                    onDeleteAll={handleDeleteAll}
                    onBatchDelete={handleBatchDelete}
                    onBatchStatus={handleBatchStatus}
                    settings={settings}
                  />
                </Screen>
              )}

              {activeSpace === 'money' && (
                <MoneySpace
                  activeSubTab={moneySubTab}
                  onSubTabChange={setMoneySubTab}
                  expenses={expenses}
                  onAddExpense={handleAddExpense}
                  onUpdateExpense={handleUpdateExpense}
                  onDeleteExpense={handleDeleteExpense}
                  onDeleteAll={handleDeleteAll}
                  onBatchDelete={handleBatchDelete}
                  onBatchStatus={handleBatchStatus}
                  onNavigate={navigateToLegacyTab}
                  onScrollDirection={handleScrollDirection}
                />
              )}

              {activeSpace === 'life' && (
                <LifeSpace
                  activeModule={activeLifeModule}
                  onSelectModule={setActiveLifeModule}
                  vehicles={vehicles}
                  logs={logs}
                  onAddExpense={handleAddExpense}
                  onRefreshGarage={() => {
                    setLogs(fuelService.getLogs());
                    setVehicles(mileageService.getVehicles());
                  }}
                  onScrollDirection={handleScrollDirection}
                />
              )}

              {activeSpace === 'you' && (
                <Screen title="You" onScrollDirection={handleScrollDirection}>
                  <Suspense
                    fallback={
                      <div className="py-20 flex justify-center">
                        <div className="h-6 w-6 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                      </div>
                    }
                  >
                    <SettingsPageModule theme={theme} onThemeToggle={toggleTheme} />
                  </Suspense>
                </Screen>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Floating Ask Bux Copilot Button */}
          {!hideDock && !isFabOpen && !splashActive && !autoOpenExpenseForm && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                haptics.selection();
                setAskBuxContext(null);
                setIsAskBuxOpen(true);
              }}
              aria-label="Open Ask Bux Copilot"
              className="fixed right-4 bottom-[calc(92px+env(safe-area-inset-bottom,0px))] z-40 h-12 pl-2.5 pr-4 rounded-full bg-surface-1/95 border border-primary/30 shadow-md flex items-center gap-2 text-foreground active:scale-95 transition-transform"
            >
              <Bux pose="idle" size={28} surface="surface" decorative />
              <span className="type-label font-semibold">Ask Bux</span>
            </motion.button>
          )}

          <AskBuxSheet
            open={isAskBuxOpen}
            onOpenChange={(o) => {
              setIsAskBuxOpen(o);
              if (!o) setAskBuxContext(null);
            }}
            contextualLaunch={askBuxContext}
            onSelectExpense={(exp) => setAskBuxSelectedExpense(exp)}
          />

          <ExpenseDetailView
            expense={askBuxSelectedExpense}
            onClose={() => setAskBuxSelectedExpense(null)}
            onEdit={(exp) => {
              setSharedDraftExpense(exp);
              setAskBuxSelectedExpense(null);
              setAutoOpenExpenseForm(true);
            }}
            onDelete={(id) => {
              setAskBuxSelectedExpense(null);
              const target = expenses.find((e) => e.id === id);
              if (target) setExpenseToDelete(target);
            }}
            onUpdateExpense={(updated) => {
              storageService.updateExpense(updated);
              setExpenses(storageService.getExpenses());
              setAskBuxSelectedExpense(updated);
            }}
          />

          <MobileDock
            activeSpace={activeSpace}
            onSelectSpace={(space) => {
              setDockHiddenByScroll(false);
              setActiveLifeModule(null);
              switchSpace(space);
            }}
            hidden={hideDock}
            dimmed={isFabOpen}
            fabSlot={
              <FloatingAddMenu
                onAddExpense={handleAddExpense}
                onFuelSuccess={() => setLogs(fuelService.getLogs())}
                onOpenChange={setIsFabOpen}
                onNavigate={navigateToLegacyTab}
              />
            }
          />

          {/* Delete Confirmation Dialog */}
          <AlertDialog
            open={!!expenseToDelete}
            onOpenChange={(open) => !open && setExpenseToDelete(null)}
          >
            <AlertDialogContent className="rounded-card border-border bg-surface-1 max-w-[90vw]">
              <AlertDialogHeader>
                <AlertDialogTitle className="type-title-m">
                  Delete &ldquo;{expenseToDelete?.vendor || 'Expense'}&rdquo;?
                </AlertDialogTitle>
                <AlertDialogDescription className="type-body text-muted-foreground">
                  Are you sure you want to remove this{' '}
                  {formatCurrency(expenseToDelete?.amount || 0)} expense? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="gap-2">
                <AlertDialogCancel className="rounded-tile min-h-[48px]">Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={confirmDeleteExpense}
                  className="rounded-tile min-h-[48px] bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          {/* Real-time Native Engine Pending Capture Modal */}
          <Suspense fallback={null}>
            <PendingTransactionsModal onAddExpense={handleAddExpense} />
          </Suspense>

          {/* Historical SMS Inbox Scanner Modal */}
          {isSmsScanOpen && (
            <Suspense fallback={null}>
              <SmsInboxScannerModal
                isOpen={isSmsScanOpen}
                onClose={() => setIsSmsScanOpen(false)}
              />
            </Suspense>
          )}

          {/* Widget / Deep-Link / Share Intent: Auto-open Expense Form */}
          {autoOpenExpenseForm && (
            <Suspense fallback={null}>
              <ExpenseForm
                onSubmit={(exp) => {
                  if (isCapturedExpenseEdit) handleUpdateExpense(exp);
                  else handleAddExpense(exp);
                  setSharedDraftExpense(undefined);
                  setIsCapturedExpenseEdit(false);
                }}
                initialData={sharedDraftExpense}
                isEdit={isCapturedExpenseEdit}
                open={autoOpenExpenseForm}
                onOpenChange={(open) => {
                  setAutoOpenExpenseForm(open);
                  if (!open) {
                    setSharedDraftExpense(undefined);
                    setIsCapturedExpenseEdit(false);
                  }
                }}
                trigger={null}
              />
            </Suspense>
          )}

          {/* UPI Notification Auto-Settlement Match Sheet */}
          <Sheet
            open={!!settlementMatch}
            onOpenChange={(open) => !open && setSettlementMatch(null)}
            title={
              settlementMatch?.kind === 'split'
                ? `Mark ${settlementMatch.participantName}'s split paid?`
                : 'Mark claim reimbursed?'
            }
            subtitle={
              settlementMatch
                ? `Detected ${formatCurrency(settlementMatch.expense.amount)} matching "${settlementMatch.expense.vendor}".`
                : undefined
            }
            footer={
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSettlementMatch(null)}
                  className="flex-1 min-h-[48px] rounded-tile bg-surface-2 type-label font-semibold text-foreground"
                >
                  Ignore
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!settlementMatch) return;
                    const updated = applySettlementMatch(settlementMatch);
                    setExpenses(updated);
                    setSettlementMatch(null);
                    haptics.success();
                    toast.success('Marked as settled');
                  }}
                  className="flex-1 min-h-[48px] rounded-tile bg-primary text-primary-foreground type-label font-semibold"
                >
                  Mark Settled
                </button>
              </div>
            }
          >
            <div className="py-2 type-body text-muted-foreground">
              {settlementMatch?.kind === 'split'
                ? 'This will mark their share of the split bill as paid.'
                : 'This will update the reimbursement claim status to reimbursed.'}
            </div>
          </Sheet>
        </div>
      </PermissionGuard>
    </BiometricLock>
  );
};

export default Index;
