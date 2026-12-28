import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TransactionSource } from '@/types/expense';

export interface Transaction {
  id: string;
  amount: number;
  merchant: string;
  type: 'debit' | 'credit';
  appName: string;
  timestamp: number;
  rawText: string;
  reference?: string;
  source: TransactionSource;
  category?: string;
  notes?: string;
  status: 'pending' | 'completed' | 'ignored';
}

const normalizeSource = (source: unknown): TransactionSource => {
  if (source === 'accessibility') return 'notification';
  if (source === 'sms' || source === 'notification' || source === 'share_text' ||
      source === 'share_image' || source === 'ocr_camera' || source === 'pdf_import' || source === 'manual') {
    return source;
  }
  return 'manual';
};

interface TransactionState {
  transactions: Transaction[];
  addTransaction: (
    transaction: Omit<Transaction, 'id' | 'status' | 'source'> & { source?: TransactionSource }
  ) => void;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  removeTransaction: (id: string) => void;
  clearTransactions: () => void;
}

export const useTransactionStore = create<TransactionState>()(
  persist(
    (set) => ({
      transactions: [],
      addTransaction: (tx) => set((state) => {
        // 1. Deduplicate queued transactions only when reference or merchant/amount/time agree.
        const isDuplicateInQueue = state.transactions.some(
          (t) => {
            const withinWindow = Math.abs(t.timestamp - tx.timestamp) <= 300_000;
            const sameMerchant = t.merchant.trim().toLowerCase() === tx.merchant.trim().toLowerCase();
            const reference = tx.reference?.trim().toLowerCase();
            const sameReference = Boolean(reference) && t.reference?.trim().toLowerCase() === reference;
            return withinWindow && (
              (t.rawText && tx.rawText && t.rawText === tx.rawText) ||
              sameReference ||
              (sameMerchant && Math.abs(t.amount - tx.amount) <= 1)
            );
          }
        );
        if (isDuplicateInQueue) return state;

        // 2. Deduplicate against already-saved expenses (e.g. persisted natively by Android Overlay)
        try {
          const rawExpenses = typeof localStorage !== 'undefined' ? localStorage.getItem('reimburse_expenses_v2') : null;
          if (rawExpenses) {
            const saved = JSON.parse(rawExpenses) as Array<{ amount?: number; vendor?: string; createdAt?: string }>;
            const alreadySavedNatively = saved.some((e) => {
              if (typeof e.amount !== 'number' || Math.abs(e.amount - tx.amount) > 1) return false;
              const createdMs = e.createdAt ? new Date(e.createdAt).getTime() : 0;
              const sameMerchant = e.vendor?.trim().toLowerCase() === tx.merchant.trim().toLowerCase();
              return Number.isFinite(createdMs) && createdMs > 0 && sameMerchant &&
                Math.abs(tx.timestamp - createdMs) <= 300_000;
            });
            if (alreadySavedNatively) {
              return state;
            }
          }
        } catch {
          // Ignore storage read errors
        }

        const newTx: Transaction = {
          ...tx,
          source: normalizeSource(tx.source),
          id: Math.random().toString(36).substring(2, 11),
          status: 'pending'
        };

        return {
          transactions: [newTx, ...state.transactions]
        };
      }),
      updateTransaction: (id, updates) => set((state) => ({
        transactions: state.transactions.map((t) => 
          t.id === id ? { ...t, ...updates } : t
        )
      })),
      removeTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id)
      })),
      clearTransactions: () => set({ transactions: [] }),
    }),
    {
      name: 'buxman-transactions',
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<TransactionState>;
        return {
          ...currentState,
          ...persisted,
          transactions: (persisted.transactions ?? []).map((transaction) => ({
            ...transaction,
            source: normalizeSource(transaction.source),
          })),
        };
      },
    }
  )
);
