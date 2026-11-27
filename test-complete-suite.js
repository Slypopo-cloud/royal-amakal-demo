import { validateInvoiceData, getInitialInvoiceData } from './src/utils/invoiceValidation.js';
import { calculateInvoiceFinancials, calculatePassengerTotal, formatCurrency } from './src/utils/financialCalculator.js';
import { amountToWords } from './src/utils/amountInWords.js';
import { OFFICIAL_COMPANY_INFO } from './src/config/companyDefaults.js';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  [PASS] ${message}`);
    passed++;
  } else {
    console.error(`  [FAIL] ${message}`);
    failed++;
  }
}

console.log('================================================================');
console.log('PHASE 7 QA: COMPLETE COMPREHENSIVE FUNCTIONAL & FINANCIAL SUITE');
console.log('================================================================\n');

// -------------------------------------------------------------
// SECTION 1: INVOICE FORM & VALIDATION RULES
// -------------------------------------------------------------
console.log('SECTION 1: INVOICE FORM & INPUT VALIDATION TESTS');

// Test 1.1: Initial state defaults
const initial = getInitialInvoiceData('RA/INV-0001');
assert(initial.invoice.invoiceNumber === 'RA/INV-0001', 'Initial invoice number matches RA/INV-0001');
assert(Boolean(initial.invoice.invoiceDate), 'Initial invoiceDate defaults to today');
assert(initial.passengers.length === 1, 'Initial state has one passenger');
assert(initial.passengers[0].airline === '', 'Passenger airline starts blank and requires entry');
assert(!('sharedTravel' in initial), 'Initial invoice state has no shared travel details');
assert(!('bookingDate' in initial.invoice) && !('remarks' in initial.invoice), 'Booking Date and Remarks are absent from invoice data');
assert(!('particulars' in initial) && !('discount' in initial), 'Removed financial controls are not part of invoice state');

// Test 1.2: Required customer and passenger data
const resEmpty = validateInvoiceData(initial);
assert(!resEmpty.isValid, 'Empty initial state is correctly invalid');
assert(Boolean(resEmpty.errors['customer.buyerName']), 'Errors on missing buyerName');
assert(Boolean(resEmpty.errors['customer.address']), 'Errors on missing address');
assert(Boolean(resEmpty.errors['customer.email']), 'Errors on missing customer email');
assert(Boolean(resEmpty.errors['passengers.0.passengerName']), 'Errors on missing passengerName');
assert(Boolean(resEmpty.errors['passengers.0.destination']), 'Errors on missing passenger destination');
assert(Boolean(resEmpty.errors['passengers.0.airline']), 'Errors on missing passenger airline');

// Test 1.3: One passenger and email validation
const validData = getInitialInvoiceData('RA/INV-0001');
validData.customer = {
  buyerName: 'John Mensah',
  address: 'Adum, Kumasi',
  email: 'john@example.com',
};
validData.passengers = [{
  id: 'one',
  passengerName: 'John Mensah',
  destination: 'Bali, Indonesia',
  airline: 'Emirates',
  fromDate: '2026-12-01',
  toDate: '2026-12-10',
  amount: '1250.00',
}];
assert(validateInvoiceData(validData).isValid, 'One complete passenger passes validation');
assert(calculatePassengerTotal(validData.passengers) === 1250, 'Single passenger total matches its amount');
assert(
  !validateInvoiceData({ ...validData, passengers: [{ ...validData.passengers[0], airline: '' }] }).isValid,
  'Airline is required for every passenger'
);

const invalidEmailData = {
  ...validData,
  customer: { ...validData.customer, email: 'invalid-email' },
};
assert(
  !validateInvoiceData(invalidEmailData).isValid && Boolean(validateInvoiceData(invalidEmailData).errors['customer.email']),
  'Rejects invalid customer email'
);

// Test 1.4: Multiple passengers retain individual travel details
const threePassengerData = {
  ...validData,
  passengers: [
    { id: 'one', passengerName: 'Passenger One', destination: 'Bali', airline: 'Emirates', fromDate: '2026-12-01', toDate: '2026-12-10' },
    { id: 'two', passengerName: 'Passenger Two', destination: 'Paris', airline: 'Air France', fromDate: '2026-12-12', toDate: '2026-12-19', amount: '249.95' },
    { id: 'three', passengerName: 'Passenger Three', destination: 'Tokyo', airline: 'Japan Airlines', fromDate: '2027-01-02', toDate: '2027-01-08', amount: '500.05' },
  ],
};
threePassengerData.passengers[0].amount = '1000.10';
assert(validateInvoiceData(threePassengerData).isValid, 'Three passengers with individual travel details pass');
assert(calculatePassengerTotal(threePassengerData.passengers) === 1750.1, 'Multiple passenger amounts total correctly to two decimal places');
const missingSecondAirline = {
  ...threePassengerData,
  passengers: threePassengerData.passengers.map((passenger, index) => (
    index === 1 ? { ...passenger, airline: '  ' } : passenger
  )),
};
const missingSecondAirlineValidation = validateInvoiceData(missingSecondAirline);
assert(
  !missingSecondAirlineValidation.isValid
    && missingSecondAirlineValidation.errors['passengers.1.airline'] === 'Passenger 2 Airline is required.',
  'Identifies missing airline on the correct passenger'
);

const invalidAmountData = {
  ...validData,
  passengers: [{ ...validData.passengers[0], amount: '-5' }],
};
assert(
  !validateInvoiceData(invalidAmountData).isValid && Boolean(validateInvoiceData(invalidAmountData).errors['passengers.0.amount']),
  'Rejects negative passenger amount'
);
assert(
  !validateInvoiceData({ ...validData, passengers: [{ ...validData.passengers[0], amount: '12.345' }] }).isValid,
  'Rejects passenger amounts with more than two decimal places'
);
assert(
  !validateInvoiceData({ ...validData, passengers: [{ ...validData.passengers[0], amount: '' }] }).isValid,
  'Requires passenger amount'
);

const invalidDateData = {
  ...validData,
  passengers: [{
    ...validData.passengers[0],
    fromDate: '2026-12-15',
    toDate: '2026-12-05',
  }],
};
assert(
  !validateInvoiceData(invalidDateData).isValid && Boolean(validateInvoiceData(invalidDateData).errors['passengers.0.toDate']),
  'Rejects passenger date ranges where To Date precedes From Date'
);
assert(
  !validateInvoiceData({ ...validData, passengers: [] }).isValid,
  'Requires at least one passenger'
);


// -------------------------------------------------------------
// SECTION 2: FINANCIAL CALCULATIONS & CURRENCY ENGINE
// -------------------------------------------------------------
console.log('\nSECTION 2: FINANCIAL CALCULATIONS & CURRENCY ENGINE');

// Test 2.1: Single service item
const finSingle = calculateInvoiceFinancials({
  particulars: [{ description: 'Flight', amount: '2500' }],
  discount: { type: 'fixed', value: '' }
});
assert(finSingle.subtotal === 2500, 'Single item subtotal = 2500.00');
assert(finSingle.grandTotal === 2500, 'Single item grand total = 2500.00');
assert(formatCurrency(finSingle.grandTotal) === '2,500.00', 'Formatted: 2,500.00');

// Test 2.2: Multiple service items
const finMulti = calculateInvoiceFinancials({
  particulars: [
    { description: 'Flight', amount: '3500.50' },
    { description: 'Hotel', amount: '1200.25' },
    { description: 'Transfer', amount: '299.25' }
  ],
  discount: { type: 'fixed', value: '' }
});
assert(finMulti.subtotal === 5000.00, 'Multiple items subtotal = 5000.00');
assert(finMulti.grandTotal === 5000.00, 'Multiple items grand total = 5000.00');

// Test 2.3: Fixed discount
const finFixedDisc = calculateInvoiceFinancials({
  particulars: [{ description: 'Safari Package', amount: '4000.00' }],
  discount: { type: 'fixed', value: '350.00' }
});
assert(finFixedDisc.discount.amount === 350.00, 'Fixed discount amount = 350.00');
assert(finFixedDisc.grandTotal === 3650.00, 'Grand total after fixed discount = 3650.00');

// Test 2.4: Percentage discount
const finPctDisc = calculateInvoiceFinancials({
  particulars: [{ description: 'Corporate Delegation Package', amount: '10000.00' }],
  discount: { type: 'percentage', value: '15' }
});
assert(finPctDisc.discount.amount === 1500.00, '15% of 10000 = 1500.00');
assert(finPctDisc.grandTotal === 8500.00, 'Grand total after 15% discount = 8500.00');

// Test 2.5: Zero discount
const finZeroDisc = calculateInvoiceFinancials({
  particulars: [{ description: 'Ticket', amount: '800.00' }],
  discount: { type: 'fixed', value: '0' }
});
assert(finZeroDisc.discount.amount === 0, 'Zero discount handles cleanly');
assert(finZeroDisc.grandTotal === 800.00, 'Grand total matches subtotal when discount is zero');

// Test 2.6: Discount capped at subtotal
const finCapDisc = calculateInvoiceFinancials({
  particulars: [{ description: 'Ticket', amount: '500.00' }],
  discount: { type: 'fixed', value: '600.00' }
});
assert(finCapDisc.grandTotal === 0, 'Grand total never goes below zero when discount exceeds subtotal');

// Test 2.7: Pesewa rounding
const finPesewa = calculateInvoiceFinancials({
  particulars: [
    { description: 'Item 1', amount: '10.333' },
    { description: 'Item 2', amount: '20.667' }
  ],
  discount: { type: 'fixed', value: '' }
});
assert(finPesewa.grandTotal === 31.00, 'Sub-cent / fractional pesewas correctly round to 2 decimal places');


// -------------------------------------------------------------
// SECTION 3: AMOUNT IN WORDS CONVERSION
// -------------------------------------------------------------
console.log('\nSECTION 3: AMOUNT IN WORDS ENGINE');

const words1 = amountToWords(1500);
assert(words1 === 'Ghana Cedis One Thousand Five Hundred Only.', `1500 -> ${words1}`);

const words2 = amountToWords(2200.50);
assert(words2 === 'Ghana Cedis Two Thousand Two Hundred and Fifty Pesewas Only.', `2200.50 -> ${words2}`);

const words3 = amountToWords(75810.00);
assert(words3 === 'Ghana Cedis Seventy Five Thousand Eight Hundred and Ten Only.', `75810 -> ${words3}`);

const words4 = amountToWords(0.75);
assert(words4 === 'Ghana Cedis Seventy Five Pesewas Only.', `0.75 -> ${words4}`);

const words5 = amountToWords(0);
assert(words5 === 'Ghana Cedis Zero Only.', `0 -> ${words5}`);

// -------------------------------------------------------------
// SECTION 4: OFFICIAL CORPORATE IDENTITY & BANKING DETAILS
// -------------------------------------------------------------
console.log('\nSECTION 4: OFFICIAL CORPORATE IDENTITY & BANKING DETAILS');

assert(OFFICIAL_COMPANY_INFO.name === 'Royal Amakal Travel and Tour', 'Company Name: Royal Amakal Travel and Tour');
assert(OFFICIAL_COMPANY_INFO.address === 'Adum, Best Point Building, Off the Harper Road, Kumasi, Ghana.', 'Company Address matches confirmed location');
assert(OFFICIAL_COMPANY_INFO.phones[0] === '0200437820', 'Phone 1: 0200437820');
assert(OFFICIAL_COMPANY_INFO.phones[1] === '0540165862', 'Phone 2: 0540165862');
assert(OFFICIAL_COMPANY_INFO.email === 'Royalamakaltravels@gmail.com', 'Email: Royalamakaltravels@gmail.com');
assert(OFFICIAL_COMPANY_INFO.tagline === 'Experience travel beyond your expectation.', 'Tagline: Experience travel beyond your expectation.');
assert(OFFICIAL_COMPANY_INFO.bankDetails.bankName === 'Absa Bank (DEMO)', 'Bank: Absa Bank (DEMO)');
assert(OFFICIAL_COMPANY_INFO.bankDetails.accountName === 'Royal Amakal Travel and Tour', 'Account Name: Royal Amakal Travel and Tour');
assert(OFFICIAL_COMPANY_INFO.bankDetails.accountNumber === 'DEMO-ACCOUNT-0000', 'Account Number: DEMO-ACCOUNT-0000');
assert(OFFICIAL_COMPANY_INFO.bankDetails.branch === 'KPST Branch (DEMO)', 'Branch: KPST Branch (DEMO)');

console.log('\n================================================================');
console.log(`TOTAL TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
console.log('================================================================');

if (failed > 0) {
  process.exit(1);
} else {
  console.log('ALL FUNCTIONAL & FINANCIAL TESTS PASSED CLEANLY!\n');
}
