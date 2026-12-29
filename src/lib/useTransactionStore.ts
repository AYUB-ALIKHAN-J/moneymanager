import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TransactionSource } from '@/types/expense';
import { findDuplicatePayment, type PaymentDirection } from './payment-text-parser';

export interface Transaction {
  id: string;
  amount: number;
  merchant: string;
  type: 'debit' | 'credit';
  appName: string;
  timestamp: number;
  rawText: string;
  reference?: string;
  txnDate?: string;
  confidence?: number;
  receiptImage?: string;
  source: TransactionSource;
  category?: string;
  notes?: string;
  status: 'pending' | 'overlay' | 'completed' | 'ignored';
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
    transaction: Omit<Transaction, 'id' | 'status' | 'source'> & { source?: TransactionSource; status?: Transaction['status'] }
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
        // Apply the shared refId/amount/direction match and its merchant/date/time fallback.
        try {
          const rawExpenses = typeof localStorage !== 'undefined' ? localStorage.getItem('reimburse_expenses_v2') : null;
          if (rawExpenses) {
            const saved = JSON.parse(rawExpenses) as Array<{ amount?: number; vendor?: string; createdAt?: string; type?: string; referenceId?: string; txnDate?: string; description?: string }>;
            const candidate = {
              amount: tx.amount,
              merchant: tx.merchant,
              direction: tx.type as PaymentDirection,
              refId: tx.reference || null,
              txnDate: tx.txnDate || null,
              confidence: tx.confidence ?? 0,
              timestamp: tx.timestamp,
              rawText: tx.rawText,
            };
            if (findDuplicatePayment(candidate, saved, state.transactions)) return state;
          }
        } catch {
          // Ignore storage read errors
        }

        if (findDuplicatePayment({
          amount: tx.amount,
          merchant: tx.merchant,
          direction: tx.type as PaymentDirection,
          refId: tx.reference || null,
          txnDate: tx.txnDate || null,
          confidence: tx.confidence ?? 0,
          timestamp: tx.timestamp,
          rawText: tx.rawText,
        }, [], state.transactions)) return state;

        const newTx: Transaction = {
          ...tx,
          source: normalizeSource(tx.source),
          id: Math.random().toString(36).substring(2, 11),
          status: tx.status || 'pending'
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
