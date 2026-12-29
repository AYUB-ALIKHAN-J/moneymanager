import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePaymentText } from '../payment-text-parser.ts';
import { paymentScreenshotFixtures } from './fixtures/payment-screenshot-fixtures.ts';

test('payment parser extracts GPay and PhonePe OCR fixture fields', () => {
  for (const fixture of paymentScreenshotFixtures) {
    const parsed = parsePaymentText(fixture.text, { source: 'ocr' });

    assert.equal(parsed.amount, fixture.amount, `${fixture.name} amount`);
    assert.equal(parsed.merchant, fixture.merchant, `${fixture.name} merchant`);
    assert.equal(parsed.reference, fixture.reference, `${fixture.name} reference`);
    assert.equal(parsed.refId, fixture.reference, `${fixture.name} refId alias`);
    assert.equal(parsed.notes, fixture.notes, `${fixture.name} message`);
  }
});
