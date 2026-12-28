import { Capacitor } from '@capacitor/core';
import { AppSettings, Expense } from '@/types/expense';
import FinancialNotification from '@/lib/financial-notifications';

export interface NativeWidgetSummary {
  month: string;
  monthlySpend: number;
  monthlyBudget: number;
  currency: string;
}

export function buildNativeWidgetSummary(
  expenses: Expense[],
  settings: AppSettings,
  now = new Date()
): NativeWidgetSummary {
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthlySpend = expenses.reduce((total, expense) => {
    if (expense.date.slice(0, 7) !== month || (expense.type ?? 'debit') !== 'debit' || expense.status === 'rejected') {
      return total;
    }
    return total + (Number.isFinite(expense.amount) ? expense.amount : 0);
  }, 0);

  return {
    month,
    monthlySpend,
    monthlyBudget: (settings.budgets || []).reduce((total, budget) => total + (Number(budget.limit) || 0), 0),
    currency: settings.currency || 'INR',
  };
}

export async function syncNativeWidgetSummary(expenses: Expense[], settings: AppSettings): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  await FinancialNotification.updateWidgets({ summary: JSON.stringify(buildNativeWidgetSummary(expenses, settings)) });
}
