import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateSubtotal,
  calculateDiscount,
  calculateShipping,
  calculateGrandTotal,
  formatBDT,
  validatePhoneNumber,
  buildOrderPayload,
  calculateDiscountPercent,
  toBanglaDigits,
  DEFAULT_SEO_SETTINGS,
  parseKeywordsList,
  normalizeSeoSettings,
  evaluateSeoHealth,
} from './shopCalculations.ts';

test('calculateSubtotal sums up item prices times quantity', () => {
  const items = [
    { id: '1', title: 'Sapphire Chronograph', price: 12500, quantity: 2 },
    { id: '2', title: 'Apex Automatic', price: 18000, quantity: 1 },
  ];
  const subtotal = calculateSubtotal(items);
  assert.equal(subtotal, 43000);
});

test('calculateDiscount applies 10% on AURA10 correctly', () => {
  const result = calculateDiscount(20000, 'AURA10');
  assert.equal(result.isValid, true);
  assert.equal(result.percentage, 10);
  assert.equal(result.discountAmount, 2000);
});

test('calculateDiscount handles case-insensitivity and invalid coupon', () => {
  const resultValid = calculateDiscount(10000, ' aura10 ');
  assert.equal(resultValid.isValid, true);
  assert.equal(resultValid.discountAmount, 1000);

  const resultVip = calculateDiscount(10000, 'vip20');
  assert.equal(resultVip.isValid, true);
  assert.equal(resultVip.percentage, 20);
  assert.equal(resultVip.discountAmount, 2000);

  const resultBdWatch = calculateDiscount(15000, 'BDWATCH');
  assert.equal(resultBdWatch.isValid, true);
  assert.equal(resultBdWatch.percentage, 10);
  assert.equal(resultBdWatch.discountAmount, 1500);

  const resultInvalid = calculateDiscount(10000, 'FAKECODE');
  assert.equal(resultInvalid.isValid, false);
  assert.equal(resultInvalid.discountAmount, 0);
});

test('calculateShipping gives 60 inside city and 120 outside city', () => {
  assert.equal(calculateShipping('inside'), 60);
  assert.equal(calculateShipping('outside'), 120);
});

test('calculateGrandTotal factors subtotal, discount and shipping', () => {
  const total = calculateGrandTotal(25000, 2500, 120);
  assert.equal(total, 22620);
});

test('formatBDT formats properly with Bengali Taka symbol', () => {
  assert.equal(formatBDT(18500), '৳18,500');
  assert.equal(formatBDT(0), '৳0');
});

test('validatePhoneNumber validates 11-digit Bangladeshi mobile numbers', () => {
  assert.equal(validatePhoneNumber('01861321806'), true);
  assert.equal(validatePhoneNumber('01712345678'), true);
  assert.equal(validatePhoneNumber('01987654321'), true);
  assert.equal(validatePhoneNumber('01212345678'), false); // invalid operator prefix
  assert.equal(validatePhoneNumber('1861321806'), false);  // only 10 digits
  assert.equal(validatePhoneNumber('018613218061'), false); // 12 digits
});

test('buildOrderPayload creates clean JSON payload for Google Apps Script', () => {
  const payload = buildOrderPayload({
    orderNumber: 'ATS-5120',
    customerName: '  Tanvir Chowdhury  ',
    phone: ' 01861321806 ',
    address: ' House 12, Dhanmondi, Dhaka ',
    watchTitle: 'Aura Sapphire Chronograph',
    quantity: 2,
    subtotal: 37000,
    discountAmount: 3700,
    couponCode: 'AURA10',
    location: 'inside',
    shippingFee: 60,
    grandTotal: 33360,
    notes: ' Deliver after 3pm ',
    warrantySerial: 'ATS-2026-5120-901',
    orderDate: '2026-11-13 10:00',
  });

  assert.equal(payload.name, 'Tanvir Chowdhury');
  assert.equal(payload.phone, '01861321806');
  assert.equal(payload.address, 'House 12, Dhanmondi, Dhaka');
  assert.equal(payload.selectedWatch, 'Aura Sapphire Chronograph (2 pcs)');
  assert.equal(payload.shippingFee, 60);
  assert.equal(payload.grandTotal, 33360);
  assert.equal(payload.deliveryArea, 'Inside City (৳60)');
  assert.equal(payload.notes, 'Deliver after 3pm');
});

test('calculateDiscountPercent computes rounded discount percentage and handles edge cases', () => {
  assert.equal(calculateDiscountPercent(22000, 18500), 16);
  assert.equal(calculateDiscountPercent(24000, 19800), 18);
  assert.equal(calculateDiscountPercent(20000, 20000), 0);
  assert.equal(calculateDiscountPercent(15000, 18000), 0);
  assert.equal(calculateDiscountPercent(0, 10000), 0);
});

test('toBanglaDigits converts ASCII digits to Bangla numerals cleanly', () => {
  assert.equal(toBanglaDigits(18), '১৮');
  assert.equal(toBanglaDigits('16% OFF'), '১৬% OFF');
  assert.equal(toBanglaDigits(0), '০');
});

test('parseKeywordsList trims, splits, and deduplicates case-insensitively', () => {
  assert.deepEqual(parseKeywordsList(' luxury watch , Aura Timepiece, luxury watch, , automatic '), [
    'luxury watch',
    'Aura Timepiece',
    'automatic',
  ]);
});

test('normalizeSeoSettings falls back to defaults for empty or invalid values', () => {
  const normalized = normalizeSeoSettings({ title: '  Custom Title  ', description: '', keywords: 'watch, chrono, watch' });
  assert.equal(normalized.title, 'Custom Title');
  assert.equal(normalized.description, DEFAULT_SEO_SETTINGS.description);
  assert.equal(normalized.keywords, 'watch, chrono');
});

test('evaluateSeoHealth reports lengths and optimal status ranges', () => {
  const defaultHealth = evaluateSeoHealth(DEFAULT_SEO_SETTINGS);
  assert.equal(defaultHealth.titleStatus, 'optimal');
  assert.equal(defaultHealth.descriptionStatus, 'optimal');
  assert.equal(defaultHealth.keywordCount, 7);

  const shortHealth = evaluateSeoHealth({ title: 'Short', description: 'Too brief', keywords: 'a, b' });
  assert.equal(shortHealth.titleStatus, 'short');
  assert.equal(shortHealth.descriptionStatus, 'short');
  assert.equal(shortHealth.keywordCount, 2);
});

