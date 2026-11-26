import { calculateInvoiceFinancials } from './src/utils/financialCalculator.js';
import { amountToWords } from './src/utils/amountInWords.js';

console.log("=== RUNNING REVISED FINANCIAL ENGINE TEST SUITE ===");

const runTest = (name, fn) => {
  try {
    fn();
    console.log(`[PASS] ${name}`);
  } catch (e) {
    console.error(`[FAIL] ${name}:`, e.message);
    process.exit(1);
  }
};

const assertEqual = (actual, expected, message) => {
  if (actual !== expected) {
    throw new Error(`${message} -> Expected: ${expected}, Got: ${actual}`);
  }
};

// Test 1: Single service item
runTest("1. Single service item", () => {
  const result = calculateInvoiceFinancials({
    particulars: [{ id: '1', description: 'Flight Ticket', amount: '1200.00' }],
    discount: { type: 'fixed', value: '0' }
  });
  assertEqual(result.subtotal, 1200.00, "Subtotal");
  assertEqual(result.discount.amount, 0, "Discount");
  assertEqual(result.grandTotal, 1200.00, "Grand Total");
});

// Test 2: Multiple service items
runTest("2. Multiple service items", () => {
  const result = calculateInvoiceFinancials({
    particulars: [
      { id: '1', description: 'Flight', amount: '1500.50' },
      { id: '2', description: 'Hotel', amount: '800.25' },
      { id: '3', description: 'Tour Package', amount: '200.00' }
    ],
    discount: { type: 'fixed', value: '0' }
  });
  assertEqual(result.subtotal, 2500.75, "Subtotal sum");
  assertEqual(result.grandTotal, 2500.75, "Grand total");
});

// Test 3: Fixed discount
runTest("3. Fixed discount", () => {
  const result = calculateInvoiceFinancials({
    particulars: [{ id: '1', description: 'Package', amount: '1000.00' }],
    discount: { type: 'fixed', value: '150.00' }
  });
  assertEqual(result.subtotal, 1000.00, "Subtotal");
  assertEqual(result.discount.amount, 150.00, "Discount amount");
  assertEqual(result.grandTotal, 850.00, "Grand total after fixed discount");
});

// Test 4: Percentage discount
runTest("4. Percentage discount", () => {
  const result = calculateInvoiceFinancials({
    particulars: [{ id: '1', description: 'Package', amount: '2000.00' }],
    discount: { type: 'percentage', value: '10' }
  });
  assertEqual(result.subtotal, 2000.00, "Subtotal");
  assertEqual(result.discount.amount, 200.00, "10% Discount");
  assertEqual(result.grandTotal, 1800.00, "Grand total after percentage discount");
});

// Test 5: Pesewa rounding and amount in words
runTest("5. Pesewa rounding and Amount in Words", () => {
  const result = calculateInvoiceFinancials({
    particulars: [
      { id: '1', description: 'Visa Assistance', amount: '1250.50' }
    ],
    discount: { type: 'fixed', value: '0' }
  });
  assertEqual(result.grandTotal, 1250.50, "Grand total with pesewas");
  assertEqual(amountToWords(result.grandTotal), "Ghana Cedis One Thousand Two Hundred and Fifty and Fifty Pesewas Only.", "Amount in words");
});

// Test 6: Zero-value invoice
runTest("6. Zero-value invoice", () => {
  const result = calculateInvoiceFinancials({
    particulars: [{ id: '1', description: 'Complimentary', amount: '0' }],
    discount: { type: 'fixed', value: '0' }
  });
  assertEqual(result.grandTotal, 0, "Zero grand total");
  assertEqual(amountToWords(result.grandTotal), "Ghana Cedis Zero Only.", "Amount in words for zero");
});

console.log("=== ALL FINANCIAL TESTS PASSED ===");
