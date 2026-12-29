import { storageEngine } from './storage-engine';
import { parsePaymentText } from './payment-text-parser';

const CUSTOM_RULES_KEY = 'reimburse_custom_sms_rules_v1';

export interface CustomSmsRule {
  id: string;
  keyword: string;
  defaultVendor?: string;
  createdAt: string;
}

export const customSmsRulesService = {
  getRules(): CustomSmsRule[] {
    try {
      const raw = localStorage.getItem(CUSTOM_RULES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },
  addRule(keyword: string, defaultVendor?: string): CustomSmsRule[] {
    const trimmed = keyword.trim();
    if (!trimmed) return this.getRules();
    const existing = this.getRules();
    if (existing.some((r) => r.keyword.toLowerCase() === trimmed.toLowerCase())) {
      return existing;
    }
    const next: CustomSmsRule[] = [
      { id: crypto.randomUUID(), keyword: trimmed, defaultVendor: defaultVendor?.trim() || undefined, createdAt: new Date().toISOString() },
      ...existing,
    ];
    storageEngine.set(CUSTOM_RULES_KEY, JSON.stringify(next));
    return next;
  },
  removeRule(id: string): CustomSmsRule[] {
    const next = this.getRules().filter((r) => r.id !== id);
    storageEngine.set(CUSTOM_RULES_KEY, JSON.stringify(next));
    return next;
  },
};

interface ParsedSMS {
  amount: number;
  vendor: string;
  date: string;
  type: 'debit' | 'credit' | 'unknown';
  reference?: string;
  confidence: number;
}

export const smsParser = {
  /**
   * Parses common bank/transaction SMS and notification patterns
   * Examples:
   * "Rs.500.00 debited from A/c **1234 on 16-Aug-26 via UPI ref no 6228xxxxxxxx to VPA merchant@paytm (Avl Bal: Rs.14,500.00). Call 18002586161 if not done. -HDFC Bank"
   * "Sent Rs. 500.00 to merchant@paytm via UPI"
   * "HDFC Bank: Rs. 500.00 spent at AMAZON on 01-MAY-26. Info: POS"
   * "You have spent Rs 1,200.00 on your SBI Card at STARBUCKS"
   */
  parse(text: string): ParsedSMS | null {
    if (!text) return null;
    const lowerText = text.toLowerCase();

    // 1. Promotional / Marketing / Telecom / URL Exclusion Filter
    const promoKeywords = [
      'introducing', 'pack!', 'pack', 'recharge', 'ott', 'otts', '30gb', 'gb/day',
      'per day', 'unlimited', 'validity', 'talktime', 'data pack', 'booster', 'plan',
      'subscription', 'recharge now', 'buy now', 'upgrade to', 'free trial', 'bundle',
      'offer', 'discount', 'coupon', 'deal', 'limited time', 'save big', 'all for just',
      'just rs', 'for just', 'cashback offer', 'special price', 'exclusive offer',
      'http://', 'https://', 'www.', 'i.airtel', 'bit.ly', 'tinyurl', 't.co', 'claim',
      'gift voucher', 'congratulations', 'win'
    ];
    if (promoKeywords.some(kw => lowerText.includes(kw))) {
      return null;
    }
    
    // 2. Mandatory Financial Action Verbs Check (or user-whitelisted custom rule)
    const customRules = customSmsRulesService.getRules();
    const matchedCustomRule = customRules.find((r) => lowerText.includes(r.keyword.toLowerCase()));

    const actionVerbs = [
      'debited', 'debit', 'deducted', 'deduction', 'charged', 'spent', 'paid', 'sent', 
      'withdrawn', 'withdrawal', 'transferred', 'credited', 'credit', 'refunded', 'received',
      'auto-debited', 'auto debited', 'purchase', 'payment made'
    ];
    const hasActionVerb = actionVerbs.some(kw => lowerText.includes(kw));
    if (!hasActionVerb && !matchedCustomRule) return null;
    const parsed = parsePaymentText(text, { source: 'sms' });
    if (!parsed.amount) return null;

    return {
      amount: parsed.amount,
      vendor: (parsed.merchant || matchedCustomRule?.defaultVendor || 'Unknown Merchant').toUpperCase(),
      date: parsed.txnDate || new Date().toISOString().split('T')[0],
      type: parsed.direction,
      reference: parsed.refId || undefined,
      confidence: parsed.confidence,
    };
  }
};

