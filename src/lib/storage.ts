import { Expense } from '@/types/expense';
import { storageEngine } from '@/lib/storage-engine';
import { syncService } from '@/lib/sync';

const STORAGE_KEY = 'reimburse_expenses_v2';

export const storageService = {
  getExpenses(): Expense[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const expenses = stored ? JSON.parse(stored) as Expense[] : [];
      return Array.isArray(expenses)
        ? expenses.map((expense) => ({ ...expense, source: expense.source ?? 'manual' }))
        : [];
    } catch {
      return [];
    }
  },

  saveExpenses(expenses: Expense[]): Expense[] {
    const withSources = expenses.map((expense) => ({
      ...expense,
      source: expense.source ?? 'manual',
    }));
    try {
      storageEngine.set(STORAGE_KEY, JSON.stringify(withSources));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('expenses-updated'));
        
        // Trigger native OS widgets redraw
        import('@capacitor/core').then(({ Capacitor }) => {
          if (Capacitor.isNativePlatform()) {
            import('@/lib/financial-notifications').then(({ default: fn }) => {
              fn.updateWidgets().catch(err => console.error('Failed updating widgets:', err));
            });
          }
        });
      }
    } catch (error) {
      console.error('Error saving expenses:', error);
    }
    return withSources;
  },

  addExpense(expense: Expense): Expense[] {
    const expenses = this.getExpenses();
    const sourcedExpense = { ...expense, source: expense.source ?? 'manual' };
    expenses.unshift(sourcedExpense);
    syncService.enqueue('add', sourcedExpense.id, sourcedExpense);
    return this.saveExpenses(expenses);
  },

  batchAddExpenses(newExpenses: Expense[]): Expense[] {
    if (newExpenses.length === 0) return this.getExpenses();
    const expenses = this.getExpenses();
    const existingIds = new Set(expenses.map((e) => e.id));
    const uniqueNew = newExpenses
      .filter((e) => !existingIds.has(e.id))
      .map((expense) => ({ ...expense, source: expense.source ?? 'manual' }));
    if (uniqueNew.length === 0) return expenses;
    uniqueNew.forEach((exp) => syncService.enqueue('add', exp.id, exp));
    return this.saveExpenses([...uniqueNew, ...expenses]);
  },

  updateExpense(expense: Expense): Expense[] {
    const expenses = this.getExpenses();
    const index = expenses.findIndex(e => e.id === expense.id);
    if (index !== -1) {
      expenses[index] = {
        ...expense,
        source: expense.source ?? expenses[index].source ?? 'manual',
        updatedAt: new Date().toISOString(),
      };
      syncService.enqueue('update', expense.id, expenses[index]);
      return this.saveExpenses(expenses);
    }
    return expenses;
  },

  batchUpdateStatus(ids: string[], status: Expense['status']): Expense[] {
    const expenses = this.getExpenses();
    const updatedAt = new Date().toISOString();
    ids.forEach(id => {
      const index = expenses.findIndex(e => e.id === id);
      if (index !== -1) {
        expenses[index] = { ...expenses[index], status, updatedAt };
        syncService.enqueue('update', id, expenses[index]);
      }
    });
    return this.saveExpenses(expenses);
  },

  deleteExpense(id: string): Expense[] {
    const expenses = this.getExpenses();
    const updated = expenses.filter(e => e.id !== id);
    syncService.enqueue('delete', id, null);
    return this.saveExpenses(updated);
  },

  batchDeleteExpenses(ids: string[]): Expense[] {
    const expenses = this.getExpenses();
    const updated = expenses.filter(e => !ids.includes(e.id));
    ids.forEach(id => syncService.enqueue('delete', id, null));
    return this.saveExpenses(updated);
  },

  clearAll(): void {
    storageEngine.remove(STORAGE_KEY);
  },

  exportJSON(): string {
    return JSON.stringify(this.getExpenses(), null, 2);
  },

  importJSON(json: string): void {
    const data = JSON.parse(json) as Expense[];
    const existing = this.getExpenses();
    const existingIds = new Set(existing.map(e => e.id));
    const newOnes = data.filter(e => !existingIds.has(e.id));
    this.saveExpenses([...newOnes, ...existing]);
  }
};