import { stripSmsNoiseFromVendor } from './vendor-utils.ts';

export type PaymentDirection = 'debit' | 'credit' | 'unknown';
export type PaymentTextSource = 'sms' | 'notification' | 'overlay' | 'share_text' | 'ocr';

export interface ParsedPaymentText {
  amount: number | null;
  direction: PaymentDirection;
  merchant: string;
  refId: string | null;
  reference: string | null;
  notes: string | null;
  txnDate: string | null;
  confidence: number;
}

export interface PaymentRecordLike {
  amount?: number | null;
  type?: string | null;
  direction?: PaymentDirection | null;
  vendor?: string | null;
  merchant?: string | null;
  referenceId?: string | null;
  reference?: string | null;
  refId?: string | null;
  description?: string | null;
  rawText?: string | null;
  timestamp?: number | string | null;
  createdAt?: string | null;
  date?: string | null;
  txnDate?: string | null;
  transactionDate?: string | null;
  status?: string | null;
}

export interface PaymentCandidate extends ParsedPaymentText {
  timestamp?: number | string | null;
  rawText?: string | null;
  description?: string | null;
}

export interface DuplicatePaymentMatch {
  kind: 'saved' | 'pending';
  record: PaymentRecordLike;
}

const BALANCE_PATTERN = /\(?\s*(?:avl|avail|available|net|total|clear|updated)?\s*bal(?:ance)?\s*:?\s*(?:₹|rs\.?|inr|re\.?|rupees?)?\s*[\d,]+(?:\.\d{1,2})?\s*\)?/gi;
const CURRENCY_AMOUNT_PATTERN = /(?:[$€£₹]|\b(?:rs|inr|re|rupees?|usd|eur|gbp)\b\.?)\s*([\d][\d,]*(?:\.\d{1,2})?)|([\d][\d,]*(?:\.\d{1,2})?)\s*(?:[$€£₹]|\b(?:rs|inr|re|rupees?|usd|eur|gbp)\b\.?)/gi;
const REFERENCE_PATTERN = /\b(?:utr|upi\s*ref(?:erence)?|ref(?:erence)?(?:\s*(?:no\.?|id|number|#))?|txn(?:\s*(?:id|ref|no\.?))?|transaction\s*(?:id|ref|no\.?))\s*[:.#-]?\s*([a-z0-9-]{6,32})\b/i;
const DATE_PATTERNS = [
  /\b(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})\b/,
  /\b(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})\b/,
  /\b(\d{1,2})[- ]([a-z]{3,9})[- ,](\d{2,4})\b/i,
  /\b([a-z]{3,9})\s+(\d{1,2}),?\s+(\d{4})\b/i,
];
const MONTHS: Record<string, number> = {
  jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4,
  may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8, sep: 9, sept: 9,
  september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12,
};
const OCR_HEADER_EXCLUSIONS = /\b(?:tax|invoice|receipt|bill|tel|phone|date|gst|order|welcome|cashier|store|terminal|card|payment|cash|original|copy|duplicate|customer|retail|pos|pax|subtotal|total|grand)\b/i;
const OCR_REFERENCE_LINE = /\b(?:utr|upi\s*ref(?:erence)?|reference(?:\s+(?:no\.?|number|id))?|transaction\s*(?:id|ref|no\.?|number)|txn\s*(?:id|ref|no\.?))\b/i;
const OCR_PAYMENT_CUE = /\b(?:paid|debited|debit|payment|transferred|sent|charged)\b/i;
const OCR_TOTAL_CUE = /\b(?:grand\s+total|total\s+due|amount\s+due|amount\s+paid|bill\s+total|net\s+total|total|payable)\b/i;

function parseAmount(value: string): number | null {
  const cleaned = value.trim().replace(/,/g, '');
  const amount = Number.parseFloat(cleaned);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

function parseTxnDate(text: string): string | null {
  for (const [index, pattern] of DATE_PATTERNS.entries()) {
    const match = text.match(pattern);
    if (!match) continue;

    let year: number;
    let month: number;
    let day: number;
    if (index === 0) {
      [, year, month, day] = match.map(Number) as [number, number, number, number];
    } else if (index === 1) {
      day = Number(match[1]);
      month = Number(match[2]);
      year = Number(match[3]);
    } else if (index === 2) {
      day = Number(match[1]);
      month = MONTHS[match[2].toLowerCase()];
      year = Number(match[3]);
    } else {
      month = MONTHS[match[1].toLowerCase()];
      day = Number(match[2]);
      year = Number(match[3]);
    }

    if (year < 100) year += year >= 70 ? 1900 : 2000;
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day) {
      return date.toISOString().slice(0, 10);
    }
  }
  return null;
}

function extractMerchant(text: string, source: PaymentTextSource): string {
  const patterns = [
    /\bpayee\s*[:=-]?\s*(.+)/i,
    /\bfor\s*:\s*(.+)/i,
    /\bpaid\s+to[ \t]*\r?\n[ \t]*([^\r\n]+)/i,
    /\bto\s+(?:vpa|upi(?:\s+id)?)\s+(.+)/i,
    /\binfo\s*:\s*(?:pos|upi\s*\/\s*dr|upi)?\s*\d*\s*(.+)/i,
    /\b(?:spent|purchased|paid|debited|sent|transferred|withdrawn|deducted)\s+(?:at|to|towards)\s+(.+)/i,
    /\b(?:towards|merchant)\s*[:=-]?\s*(.+)/i,
    /\breceived\s+from\s+(.+)/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match?.[1]) {
      const candidate = trimMerchantTail(match[1]);
      if (candidate) {
        const merchant = cleanMerchant(candidate);
        if (merchant) return merchant;
      }
    }
  }

  if (source === 'ocr') {
    const recipientLine = text.match(/^\s*to[ \t]*(?:\r?\n[ \t]*|[ \t]+)([^\r\n]+)$/im)?.[1];
    if (recipientLine) {
      const merchant = cleanMerchant(trimMerchantTail(recipientLine));
      if (merchant) return merchant;
    }

    for (const line of text.split(/\r?\n/)) {
      const candidate = line.trim();
      if (candidate.length < 3 || candidate.length > 40 || OCR_HEADER_EXCLUSIONS.test(candidate)) continue;
      if (/^\+?[\d\s()-]+$/.test(candidate) || DATE_PATTERNS.some((pattern) => pattern.test(candidate))) continue;
      const merchant = cleanMerchant(candidate);
      if (merchant) return merchant;
    }
  }

  return '';
}

function trimMerchantTail(raw: string): string {
  const stopPatterns = [
    /\bfor\s+(?:₹|rs\.?|inr|re\.?|rupees?)\b/i,
    /(?:₹|\b(?:rs|inr|re)\b\.?)\s*\d/i,
    /\bon\s+\d{4}[-/.]\d{1,2}[-/.]\d{1,2}\b/i,
    /\bon\s+\d{1,2}[-/.](?:\d{1,2}|[a-z]{3,9})[-/. ,]\d{2,4}\b/i,
    /\b(?:utr|upi\s*ref(?:erence)?|ref(?:erence)?|txn(?:\s*(?:id|ref|no))?|transaction\s*(?:id|ref))\b/i,
    /\b(?:avl|available|closing)\s+bal(?:ance)?\b/i,
    /\b(?:call|if\s+not|report\s+to)\b/i,
    /\bmessage\b/i,
  ];
  let end = raw.length;
  for (const pattern of stopPatterns) {
    const index = raw.search(pattern);
    if (index >= 0 && index < end) end = index;
  }
  return raw.slice(0, end).replace(/[\s,;:.|]+$/g, '').trim();
}

function cleanMerchant(raw: string): string {
  let merchant = stripSmsNoiseFromVendor(raw)
    .replace(/^(?:vpa|upi\s+id)\s+/i, '')
    .replace(/^\d{4,}\s+/, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (merchant.includes('@')) merchant = merchant.split(/\s+/)[0];
  if (/^[a-z]{1,2}$/i.test(merchant)) return '';
  if (merchant.length > 48 || /\b(?:debited|credited|account|balance|report|helpline)\b/i.test(merchant)) return '';
  if (/^(?:unknown(?:\s+merchant)?|payment|account|bank|for)$/i.test(merchant)) return '';
  return merchant;
}

function extractAmount(text: string, source: PaymentTextSource): { amount: number | null; strong: boolean } {
  const balanceStripped = text.replace(BALANCE_PATTERN, ' ');
  if (source === 'ocr') {
    const lines = balanceStripped.split(/\r?\n/);
    const actionLines = lines.flatMap((line, index) => OCR_PAYMENT_CUE.test(line) ? [index] : []);
    const currencyCandidates = lines.flatMap((line, index) => {
      if (OCR_REFERENCE_LINE.test(line)) return [];
      const values = [...line.matchAll(CURRENCY_AMOUNT_PATTERN)]
        .map((match) => parseAmount(match[1] || match[2] || ''))
        .filter((value): value is number => value !== null && value < 500_000);
      return values.map((amount) => {
        const actionDistance = actionLines.length
          ? Math.min(...actionLines.map((actionIndex) => Math.abs(index - actionIndex)))
          : Number.POSITIVE_INFINITY;
        const score = OCR_TOTAL_CUE.test(line)
          ? Math.max(70, actionDistance <= 2 ? 100 - actionDistance * 10 : 0)
          : actionDistance <= 2 ? 100 - actionDistance * 10 : 0;
        return { amount, score, index };
      });
    });
    if (currencyCandidates.length) {
      currencyCandidates.sort((left, right) => right.score - left.score || left.index - right.index);
      return { amount: currencyCandidates[0].amount, strong: true };
    }

    // Keep support for currency-less decimal totals, but never read bare long
    // identifiers, phone fragments, or masked account rows as money.
    for (const line of lines) {
      if (!OCR_TOTAL_CUE.test(line) || OCR_REFERENCE_LINE.test(line) || /\b(?:phone|mobile|account|a\/c)\b|x{2,}|\*{2,}/i.test(line)) continue;
      const values = line.match(/\b\d[\d,]*\.\d{1,2}\b/g)
        ?.map(parseAmount)
        .filter((value): value is number => value !== null && value < 500_000) || [];
      if (values.length) return { amount: Math.max(...values), strong: true };
    }
  }

  const currencySearchText = source === 'ocr'
    ? balanceStripped.split(/\r?\n/).filter((line) => !OCR_REFERENCE_LINE.test(line)).join('\n')
    : balanceStripped;
  const currencyMatches = [...currencySearchText.matchAll(CURRENCY_AMOUNT_PATTERN)]
    .map((match) => parseAmount(match[1] || match[2] || ''))
    .filter((value): value is number => value !== null && value < 500_000);
  if (currencyMatches.length) return { amount: currencyMatches[0], strong: true };

  if (source === 'ocr') {
    const explicitPaymentAmount = balanceStripped.match(/\b(?:paid|debited)\s+(?:amount\s*)?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?)\b/i);
    if (explicitPaymentAmount) return { amount: parseAmount(explicitPaymentAmount[1]), strong: false };
  }

  if (source !== 'ocr') {
    const verbAmount = balanceStripped.match(/\b(?:debited|credited|spent|paid|sent|withdrawn|deducted|received|amount|total)\b[^\d]{0,18}([\d][\d,]*(?:\.\d{1,2})?)/i);
    if (verbAmount) return { amount: parseAmount(verbAmount[1]), strong: false };
  }

  return { amount: null, strong: false };
}

function extractMessage(text: string): string | null {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  for (let index = 0; index < lines.length; index += 1) {
    const match = lines[index].match(/^message\s*:?\s*(.*)$/i);
    if (!match) continue;
    if (match[1]) return match[1].trim() || null;
    const nextLine = lines[index + 1];
    if (!nextLine || /^(?:utr|upi\s*ref|reference|transaction\s*id|txn\s*id|paid\s+to|to\s+|date\b|time\b|status\b)/i.test(nextLine)) return null;
    if (/^(?:₹|rs\.?|inr)\s*\d/i.test(nextLine)) return null;
    return nextLine;
  }
  return null;
}

/** Canonical payment parser shared by native capture events, SMS, share text, and OCR text. */
export function parsePaymentText(
  rawText: string,
  options: { source?: PaymentTextSource } = {},
): ParsedPaymentText {
  const source = options.source ?? 'share_text';
  const text = String(rawText || '').trim();
  if (!text) {
    return { amount: null, direction: 'unknown', merchant: '', refId: null, reference: null, notes: null, txnDate: null, confidence: 0 };
  }

  const searchableText = text.replace(BALANCE_PATTERN, ' ');
  const lower = searchableText.toLowerCase();
  const debit = /\b(?:debited|debit(?:ed)?|deducted|deduction|charged|spent|paid|sent|withdrawn|purchase|payment made|auto[- ]?debit(?:ed)?)\b/i.test(lower);
  const credit = /\b(?:credited|credit(?:ed)? to|received|deposited|refund(?:ed)?|salary credited|cashback received)\b/i.test(lower);
  const direction: PaymentDirection = debit ? 'debit' : credit ? 'credit' : 'unknown';
  const { amount, strong } = extractAmount(text, source);
  const merchant = extractMerchant(text, source);
  const refId = text.match(REFERENCE_PATTERN)?.[1]?.trim() || null;
  const notes = extractMessage(text);
  const txnDate = parseTxnDate(text);

  // A currency/total-anchored amount is sufficiently reliable to prefill. Other
  // financial context raises overall confidence, but cannot mask a weak amount.
  const confidence = Math.min(100,
    (amount === null ? 0 : strong ? 60 : 35) +
    (direction === 'unknown' ? 0 : 15) +
    (merchant ? 15 : 0) +
    (refId ? 5 : 0) +
    (txnDate ? 5 : 0),
  );

  return { amount, direction, merchant, refId, reference: refId, notes, txnDate, confidence };
}

export function normalizePaymentMerchant(value: string | null | undefined): string {
  return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

function numericTime(value: number | string | null | undefined): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim()) {
    const numeric = Number(value);
    if (Number.isFinite(numeric)) return numeric;
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function recordInfo(record: PaymentRecordLike) {
  const parsed = parsePaymentText(record.rawText || record.description || '', { source: 'notification' });
  const reference = record.referenceId || record.reference || record.refId || parsed.refId;
  const timestamp = numericTime(record.timestamp) ?? numericTime(record.createdAt) ?? numericTime(record.date);
  const txnDate = record.txnDate || record.transactionDate || parsed.txnDate || record.date || null;
  return {
    amount: typeof record.amount === 'number' ? record.amount : parsed.amount,
    direction: (record.direction || record.type || parsed.direction || 'unknown') as PaymentDirection,
    merchant: record.merchant || record.vendor || parsed.merchant,
    reference: reference?.trim().toLowerCase() || null,
    timestamp,
    txnDate,
  };
}

function sameDate(left: string | null | undefined, right: string | null | undefined): boolean {
  if (!left || !right) return true;
  const leftTime = Date.parse(left);
  const rightTime = Date.parse(right);
  if (!Number.isFinite(leftTime) || !Number.isFinite(rightTime)) return left.slice(0, 10) === right.slice(0, 10);
  const leftDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(left);
  const rightDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(right);
  return leftDateOnly || rightDateOnly
    ? new Date(leftTime).toISOString().slice(0, 10) === new Date(rightTime).toISOString().slice(0, 10)
    : Math.abs(leftTime - rightTime) <= 5 * 60_000;
}

/** Return the matching saved expense or pending queue entry, if any. */
export function findDuplicatePayment(
  candidate: PaymentCandidate,
  savedExpenses: PaymentRecordLike[],
  pendingTransactions: PaymentRecordLike[],
): DuplicatePaymentMatch | null {
  const current = recordInfo(candidate);
  const referenceMatch = (record: PaymentRecordLike): boolean => {
    const existing = recordInfo(record);
    return Boolean(current.reference && existing.reference === current.reference) &&
      current.amount !== null && existing.amount !== null && Math.abs(current.amount - existing.amount) < 0.01 &&
      current.direction !== 'unknown' && current.direction === existing.direction;
  };
  const fallbackMatch = (record: PaymentRecordLike): boolean => {
    const existing = recordInfo(record);
    return current.amount !== null && existing.amount !== null && Math.abs(current.amount - existing.amount) < 0.01 &&
      (current.direction === 'unknown' || existing.direction === 'unknown' || current.direction === existing.direction) &&
      Boolean(normalizePaymentMerchant(current.merchant)) &&
      normalizePaymentMerchant(current.merchant) === normalizePaymentMerchant(existing.merchant) &&
      sameDate(current.txnDate, existing.txnDate) &&
      current.timestamp !== null && existing.timestamp !== null &&
      Math.abs(current.timestamp - existing.timestamp) <= 5 * 60_000;
  };

  const saved = savedExpenses.find((record) => referenceMatch(record) || fallbackMatch(record));
  if (saved) return { kind: 'saved', record: saved };
  const pending = pendingTransactions.find((record) =>
    (record.status === undefined || record.status === null || record.status === 'pending' || record.status === 'overlay') &&
    (referenceMatch(record) || fallbackMatch(record))
  );
  return pending ? { kind: 'pending', record: pending } : null;
}
