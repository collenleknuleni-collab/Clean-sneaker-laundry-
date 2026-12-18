import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEnquirySummaryText,
  buildSelectedQuoteItems,
  calculateEstimatedTotal,
  clampComparisonPercent,
  formatRand,
  isValidPhoneFormat,
  toggleSelectionId,
  validateBookingSubmission,
} from './booking';

test('buildSelectedQuoteItems and calculateEstimatedTotal compute exact ZAR pricing', () => {
  const items = buildSelectedQuoteItems({
    packageId: 'premium-clean',
    restorationIds: ['sole-whitening', 'glue-repair'],
    addOnIds: ['waterproof-protection', 'express-24hr'],
    otherItemIds: ['standard-cap-clean'],
  });

  // 150 + 180 + 80 + 50 + 80 + 70 = 610
  assert.equal(items.length, 6);
  assert.equal(calculateEstimatedTotal(items), 610);
  assert.equal(formatRand(610), 'R610');
});

test('toggleSelectionId adds and removes IDs cleanly', () => {
  const added = toggleSelectionId(['lace-refresh'], 'odour-removal');
  assert.deepEqual(added, ['lace-refresh', 'odour-removal']);
  const removed = toggleSelectionId(added, 'lace-refresh');
  assert.deepEqual(removed, ['odour-removal']);
});

test('validateBookingSubmission enforces selection on cleaning enquiry but allows inspection without pre-selected prices', () => {
  const missingSelection = validateBookingSubmission(
    {
      enquiryType: 'cleaning-enquiry',
      customerName: 'Thabo Mokoena',
      contactNumber: '0825550123',
      sneakerDetails: 'White Air Force 1 Low',
      notes: '',
    },
    []
  );
  assert.equal(missingSelection.isValid, false);
  assert.ok(missingSelection.errors.selection);

  const validInspection = validateBookingSubmission(
    {
      enquiryType: 'restoration-inspection',
      customerName: 'Thabo Mokoena',
      contactNumber: '0825550123',
      sneakerDetails: 'Suede runner with sole separation',
      notes: 'Needs glue and suede check',
    },
    []
  );
  assert.equal(validInspection.isValid, true);
});

test('isValidPhoneFormat accepts local and international phone numbers', () => {
  assert.equal(isValidPhoneFormat('+27 82 555 0199'), true);
  assert.equal(isValidPhoneFormat('0825550199'), true);
  assert.equal(isValidPhoneFormat('123'), false);
  assert.equal(isValidPhoneFormat('invalid'), false);
});

test('buildEnquirySummaryText includes itemized services and inspection disclaimer', () => {
  const items = buildSelectedQuoteItems({
    packageId: 'white-sneaker-package',
    restorationIds: [],
    addOnIds: ['waterproof-protection'],
    otherItemIds: [],
  });
  const text = buildEnquirySummaryText(
    {
      enquiryType: 'cleaning-enquiry',
      customerName: 'Naledi Khumalo',
      contactNumber: '0835550144',
      sneakerDetails: 'White Air Force 1',
      notes: 'Light toe creasing',
    },
    items
  );

  assert.match(text, /WHITE SNEAKER PACKAGE \(R180\)/);
  assert.match(text, /Waterproof Protection \(R50\)/);
  assert.match(text, /Estimated Guide Total: R230/);
  assert.match(text, /Prices may vary based on shoe condition\. All items quoted after inspection\./);
});

test('clampComparisonPercent keeps comparison slider within 5..95', () => {
  assert.equal(clampComparisonPercent(-10), 5);
  assert.equal(clampComparisonPercent(120), 95);
  assert.equal(clampComparisonPercent(42.4), 42);
});
