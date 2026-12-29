import { Capacitor } from '@capacitor/core';
import FinancialNotification from './financial-notifications';
import { localIntelligence } from './intelligence';
import { mediaStorage } from './media-storage';
import { format } from 'date-fns';
import { parsePaymentText, type PaymentDirection } from './payment-text-parser';

export interface ParsedOCRData {
  vendor?: string;
  amount?: number;
  date?: string;
  direction?: PaymentDirection;
  refId?: string;
  reference?: string;
  notes?: string;
  confidence?: number;
  category?: string;
  taxAmount?: number;
  rawText: string;
}

export interface ParsedRestaurantDish {
  name: string;
  qty: number;
  price: number;
  unitPrice: number;
}

export interface ParsedRestaurantReceipt {
  restaurantName: string;
  visitDate: string;
  cuisine?: string;
  priceRange: 'budget' | 'mid' | 'premium' | 'luxury';
  address?: string;
  dishes: ParsedRestaurantDish[];
  totalAmount?: number;
  taxAmount?: number;
  rawText: string;
}

function parseCurrencyNumber(raw: string): number {
  const cleaned = raw.trim().replace(/[₹$]/g, '');
  // If both comma and dot exist (e.g. 1,331.00), commas are thousands separators
  if (cleaned.includes(',') && cleaned.includes('.')) {
    return parseFloat(cleaned.replace(/,/g, ''));
  }
  // If comma is followed by exactly 2 digits at the end (European decimal e.g. 12,50)
  if (/^\d+,\d{2}$/.test(cleaned)) {
    return parseFloat(cleaned.replace(',', '.'));
  }
  // Otherwise strip commas as thousands separators (e.g. 1,200)
  return parseFloat(cleaned.replace(/,/g, ''));
}

export const ocrService = {
  /**
   * Launches native Android ML Kit Document Scanner (auto-crop, perspective fix, OCR).
   * Returns `{ cancelled: true }` if user cancelled, or null on web/unavailable.
   */
  async scanDocumentNative(): Promise<{
    dataUrl: string;
    mediaRef?: string;
    text: string;
    cancelled?: boolean;
  } | null> {
    if (!Capacitor.isNativePlatform()) return null;
    try {
      const res = await FinancialNotification.scanDocument();
      if (res && (res.mediaRef || res.dataUrl)) {
        return res;
      }
      return null;
    } catch (err: unknown) {
      const msg = String((err as { message?: unknown })?.message || err || '').toLowerCase();
      if (msg.includes('cancel')) return { dataUrl: '', text: '', cancelled: true };
      return null;
    }
  },

  /**
   * Scans a receipt image (base64 dataUrl or media:// reference) completely offline.
   * Uses native Android ML Kit Text Recognition first, falling back to Tesseract.js Wasm.
   */
  async scanReceipt(
    imageOrRef: string,
    onStatus?: (status: string, progress: number) => void
  ): Promise<ParsedOCRData> {
    if (Capacitor.isNativePlatform()) {
      try {
        if (onStatus) onStatus('Reading receipt with ML Kit...', 0.45);
        const res = imageOrRef.startsWith('media://fs/')
          ? await FinancialNotification.recognizeText({ filePath: imageOrRef })
          : await FinancialNotification.recognizeText({
              imageBase64: (await mediaStorage.resolveImageAsDataUrl(imageOrRef)) || imageOrRef,
            });
        if (res?.text && res.text.trim().length > 0) {
          if (onStatus) onStatus('Categorizing details...', 0.95);
          return this.parseRawText(res.text);
        }
      } catch (err) {
        console.warn('[ocrService] Native ML Kit fallback to Tesseract:', err);
      }
    }

    const resolvedImage = await mediaStorage.resolveImageAsDataUrl(imageOrRef);
    if (!resolvedImage) throw new Error('Could not load receipt image for OCR');

    let worker: any = null;
    try {
      if (onStatus) onStatus('Initializing local Wasm worker...', 0.15);
      const { createWorker } = await import('tesseract.js');
      worker = await createWorker('eng', 1, {
        logger: (m) => {
          if (m?.status === 'recognizing' && onStatus) {
            onStatus(`Reading text... ${Math.floor(m.progress * 100)}%`, 0.3 + m.progress * 0.6);
          }
        },
      });
      if (onStatus) onStatus('Analyzing pixels...', 0.3);
      const { data: { text } } = await worker.recognize(resolvedImage);
      if (onStatus) onStatus('Categorizing details...', 0.95);
      const parsed = this.parseRawText(text);
      await worker.terminate();
      return parsed;
    } catch (error) {
      console.error('OCR Offline processing error:', error);
      if (worker) {
        try { await worker.terminate(); } catch {}
      }
      throw error;
    }
  },

  /** Applies canonical payment extraction and receipt-specific tax/category analysis. */
  parseRawText(text: string): ParsedOCRData {
    const rawText = text || '';
    const lines = rawText.split('\n').map((line) => line.trim()).filter(Boolean);
    const payment = parsePaymentText(rawText, { source: 'ocr' });
    const data: ParsedOCRData = {
      rawText,
      vendor: payment.merchant || 'Offline Merchant',
      amount: payment.amount || 0,
      date: payment.txnDate || format(new Date(), 'yyyy-MM-dd'),
      direction: payment.direction,
      refId: payment.refId || undefined,
      reference: payment.reference || undefined,
      notes: payment.notes || undefined,
      confidence: payment.confidence,
    };

    // 4. EXTRACT TAX / GST AMOUNT
    // Search for CGST, SGST, IGST, VAT, TAX (excluding GSTIN registration numbers)
    const taxLines = lines.filter(line => {
      const l = line.toLowerCase();
      if (l.includes('gstin') || l.includes('fssai')) return false;
      return /\b(gst|cgst|sgst|igst|ugst|vat|tax)\b/.test(l) || l.includes('service charge');
    });

    let maxTax = 0;
    for (const line of taxLines) {
      const matches = line.match(/\b\d[\d,]*[\.,]\d{2}\b/g) || line.match(/\b\d+\b/g);
      if (matches) {
        const vals = matches
          .map(parseCurrencyNumber)
          .filter(v => !isNaN(v) && v < (data.amount || 100000));
        if (vals.length > 0) {
          const mTax = Math.max(...vals);
          if (mTax > maxTax) maxTax = mTax;
        }
      }
    }
    if (maxTax > 0) {
      data.taxAmount = maxTax;
    }

    // 5. RUN AUTO-CATEGORIZATION PREDICTION
    data.category = localIntelligence.predictCategory(data.vendor || '', data.amount || 0);

    return data;
  },

  /**
   * Scans a restaurant receipt image offline via Tesseract.js and extracts
   * restaurant metadata + itemized dishes.
   */
  async scanRestaurantReceipt(
    imageOrRef: string,
    onStatus?: (status: string, progress: number) => void
  ): Promise<ParsedRestaurantReceipt> {
    if (Capacitor.isNativePlatform()) {
      try {
        if (onStatus) onStatus('Reading bill with ML Kit...', 0.45);
        const res = imageOrRef.startsWith('media://fs/')
          ? await FinancialNotification.recognizeText({ filePath: imageOrRef })
          : await FinancialNotification.recognizeText({
              imageBase64: (await mediaStorage.resolveImageAsDataUrl(imageOrRef)) || imageOrRef,
            });
        if (res?.text && res.text.trim().length > 0) {
          if (onStatus) onStatus('Detecting dishes & prices...', 0.95);
          return this.parseRestaurantReceipt(res.text);
        }
      } catch (err) {
        console.warn('[ocrService] Native ML Kit restaurant fallback to Tesseract:', err);
      }
    }

    const resolvedImage = await mediaStorage.resolveImageAsDataUrl(imageOrRef);
    if (!resolvedImage) {
      throw new Error('Could not load restaurant receipt image for OCR');
    }

    let worker: any = null;
    try {
      if (onStatus) onStatus('Initializing local Wasm worker...', 0.15);
      const { createWorker } = await import('tesseract.js');
      worker = await createWorker('eng', 1, {
        logger: (m) => {
          if (m && m.status === 'recognizing' && onStatus) {
            const pct = Math.floor(m.progress * 100);
            onStatus(`Reading bill... ${pct}%`, 0.3 + m.progress * 0.6);
          }
        }
      });

      if (onStatus) onStatus('Analyzing restaurant bill...', 0.3);
      const { data: { text } } = await worker.recognize(resolvedImage);

      if (onStatus) onStatus('Detecting dishes & prices...', 0.95);
      const parsed = this.parseRestaurantReceipt(text);

      await worker.terminate();
      return parsed;
    } catch (error) {
      console.error('Restaurant OCR error:', error);
      if (worker) {
        try { await worker.terminate(); } catch {}
      }
      throw error;
    }
  },

  /**
   * Parses raw OCR text from a restaurant bill into restaurant metadata and itemized dishes.
   */
  parseRestaurantReceipt(text: string): ParsedRestaurantReceipt {
    const rawText = text || '';
    const base = this.parseRawText(rawText);
    const lines = rawText
      .split('\n')
      .map(l => l.trim())
      .filter(l => l.length > 0);

    const restaurantName =
      base.vendor && base.vendor !== 'Offline Merchant' ? base.vendor : 'Restaurant Visit';
    const visitDate = base.date || format(new Date(), 'yyyy-MM-dd');

    // 1. Extract Address from top header lines
    const addressSkipRegex = /(gstin|fssai|tel|phone|mob|bill\s*no|invoice|order|date|time|table|pax|cashier|www\.|http)/i;
    const addressHintRegex = /(road|rd\b|street|st\b|ave|avenue|lane|ln\b|nagar|sector|block|floor|marg|layout|phase|cross|main|circle|plaza|mall|indiranagar|koramangala|bandra|connaught|bengaluru|bangalore|mumbai|delhi|pune|hyderabad|chennai|kolkata|\b\d{5,6}\b)/i;
    let address: string | undefined;
    for (let i = 1; i < Math.min(lines.length, 7); i++) {
      const line = lines[i];
      if (!addressSkipRegex.test(line) && addressHintRegex.test(line) && line.length >= 6) {
        address = line;
        break;
      }
    }

    // 2. Extract Itemized Dishes
    const nonDishRegex = /\b(sub\s*-?\s*total|subtotal|grand\s*total|net\s*total|net\s*amount|net\s*payable|amount\s*due|total\s*due|total\s*amount|total|cgst|sgst|igst|ugst|gst|vat|tax|service\s*charge|s\.?c\.?|round\s*off|rounding|discount|coupon|promo|tip|gratuity|cash|card|upi|gpay|phonepe|paytm|change|balance|paid|tendered|gstin|fssai|bill\s*no|invoice|order\s*no|table\s*no|pax|cashier|server|waiter|date|time|thank\s*you|visit\s*again|welcome|powered\s*by|item\s+qty|particulars|description)\b/i;
    const separatorRegex = /^[\s\-=_*.:]+$/;

    const dishes: ParsedRestaurantDish[] = [];

    for (const rawLine of lines) {
      if (separatorRegex.test(rawLine)) continue;
      if (nonDishRegex.test(rawLine)) continue;
      if (rawLine.length < 4) continue;

      let name = '';
      let qty = 1;
      let price = 0;
      let unitPrice = 0;

      // Pattern A: Prefix quantity like "2x Margherita Pizza 900.00" or "2 x Garlic Bread 180" or "1 Chicken Alfredo $18.99"
      const prefixQtyMatch = rawLine.match(
        /^(\d{1,2})\s*[xX×]?\s+([A-Za-z][A-Za-z0-9\s&'()\/\-.,]+?)\s+(?:₹|Rs\.?|INR|\$)?\s*(\d[\d,]*(?:\.\d{1,2})?)\s*$/
      );

      // Pattern B: Tabular columns at end: "<name> <qty> <rate> <amount>"
      const threeNumMatch = rawLine.match(
        /^([A-Za-z0-9][A-Za-z0-9\s&'()\/\-.,]+?)\s+(\d{1,2})\s+(?:₹|Rs\.?|INR|\$)?\s*(\d[\d,]*(?:\.\d{1,2})?)\s+(?:₹|Rs\.?|INR|\$)?\s*(\d[\d,]*(?:\.\d{1,2})?)\s*$/
      );

      // Pattern C: "<name> <qty> <amount>" (separated by whitespace)
      const twoNumMatch = rawLine.match(
        /^([A-Za-z][A-Za-z0-9\s&'()\/\-.,]+?)\s+(\d{1,2})\s+(?:₹|Rs\.?|INR|\$)?\s*(\d[\d,]*(?:\.\d{1,2})?)\s*$/
      );

      // Pattern D: "<name> <price>" (price has decimal OR >=2 spaces/currency symbol before it)
      const singleNumMatch = rawLine.match(
        /^([A-Za-z][A-Za-z0-9\s&'()\/\-.,]+?)(?:\s{2,}|\s+(?:₹|Rs\.?|INR|\$)\s*|\s+(?=\d[\d,]*\.\d{2}\s*$))(?:₹|Rs\.?|INR|\$)?\s*(\d[\d,]*(?:\.\d{1,2})?)\s*$/
      );

      if (threeNumMatch) {
        const candidateName = threeNumMatch[1].trim();
        const q = parseInt(threeNumMatch[2], 10);
        const rate = parseCurrencyNumber(threeNumMatch[3]);
        const amt = parseCurrencyNumber(threeNumMatch[4]);
        if (q >= 1 && q <= 50 && amt > 0 && Math.abs(q * rate - amt) <= Math.max(1, amt * 0.02)) {
          name = candidateName;
          qty = q;
          unitPrice = rate;
          price = amt;
        }
      }

      if (!name && prefixQtyMatch) {
        const q = parseInt(prefixQtyMatch[1], 10);
        const amt = parseCurrencyNumber(prefixQtyMatch[3]);
        if (q >= 1 && q <= 50 && amt > 0) {
          name = prefixQtyMatch[2].trim();
          qty = q;
          price = amt;
          unitPrice = Number((amt / q).toFixed(2));
        }
      }

      if (!name && twoNumMatch) {
        const q = parseInt(twoNumMatch[2], 10);
        const amt = parseCurrencyNumber(twoNumMatch[3]);
        if (q >= 1 && q <= 30 && amt >= 10) {
          name = twoNumMatch[1].trim();
          qty = q;
          price = amt;
          unitPrice = Number((amt / q).toFixed(2));
        }
      }

      if (!name && singleNumMatch) {
        const amt = parseCurrencyNumber(singleNumMatch[2]);
        if (amt > 0) {
          name = singleNumMatch[1].trim();
          qty = 1;
          price = amt;
          unitPrice = amt;
        }
      }

      if (name && price > 0 && price < 50000) {
        // Clean serial prefixes like "1." or "2)" and trailing separators
        const cleanedName = name
          .replace(/^\d+[\.\)]\s*/, '')
          .replace(/[\s\-:]+$/, '')
          .replace(/\s+/g, ' ')
          .trim();

        if (cleanedName.length >= 2 && /[a-zA-Z]{2,}/.test(cleanedName)) {
          dishes.push({
            name: cleanedName,
            qty,
            price,
            unitPrice,
          });
        }
      }
    }

    // 3. Infer Cuisine from restaurant name + detected dishes
    const corpus = `${restaurantName} ${dishes.map(d => d.name).join(' ')}`.toLowerCase();
    let cuisine: string | undefined;
    const cuisineRules: Array<[string, string[]]> = [
      ['Indian', ['biryani', 'paneer', 'masala', 'naan', 'roti', 'dosa', 'idli', 'tikka', 'tandoori', 'dal', 'curry', 'thali', 'butter chicken']],
      ['Italian', ['pizza', 'pasta', 'risotto', 'tiramisu', 'alfredo', 'margherita', 'lasagna', 'bruschetta', 'garlic bread', 'pizzeria']],
      ['Japanese', ['sushi', 'ramen', 'tempura', 'sashimi', 'udon', 'teriyaki', 'miso', 'bento']],
      ['Mexican', ['taco', 'burrito', 'quesadilla', 'nachos', 'enchilada', 'guacamole', 'salsa']],
      ['Chinese', ['noodles', 'manchurian', 'fried rice', 'dim sum', 'dumpling', 'schezwan', 'hakka', 'wonton']],
      ['Cafe', ['coffee', 'latte', 'espresso', 'cappuccino', 'croissant', 'muffin', 'cold coffee', 'mocha', 'cafe']],
      ['American', ['burger', 'fries', 'steak', 'wings', 'hot dog', 'sandwich', 'milkshake', 'bbq']],
    ];
    for (const [label, keywords] of cuisineRules) {
      if (keywords.some(kw => corpus.includes(kw))) {
        cuisine = label;
        break;
      }
    }

    // 4. Infer Price Range
    const isUSD = rawText.includes('$') && !rawText.includes('₹') && !/\b(rs|inr)\b/i.test(rawText);
    const avgUnitPrice =
      dishes.length > 0
        ? dishes.reduce((sum, d) => sum + d.unitPrice, 0) / dishes.length
        : base.amount || 0;

    let priceRange: 'budget' | 'mid' | 'premium' | 'luxury' = 'mid';
    if (avgUnitPrice > 0) {
      if (isUSD) {
        if (avgUnitPrice < 15) priceRange = 'budget';
        else if (avgUnitPrice < 35) priceRange = 'mid';
        else if (avgUnitPrice < 75) priceRange = 'premium';
        else priceRange = 'luxury';
      } else {
        if (avgUnitPrice < 250) priceRange = 'budget';
        else if (avgUnitPrice < 700) priceRange = 'mid';
        else if (avgUnitPrice < 1500) priceRange = 'premium';
        else priceRange = 'luxury';
      }
    }

    return {
      restaurantName,
      visitDate,
      cuisine,
      priceRange,
      address,
      dishes,
      totalAmount: base.amount && base.amount > 0 ? base.amount : undefined,
      taxAmount: base.taxAmount,
      rawText,
    };
  }
};
