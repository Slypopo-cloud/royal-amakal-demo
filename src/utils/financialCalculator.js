/**
 * Financial Calculation Engine for Royal Amakal Travel and Tour.
 *
 * Handles strictly:
 * - Gross subtotal (Sum of all service particulars)
 * - Discount (Fixed GHS amount or percentage)
 * - Grand Total = Subtotal - Discount
 *
 * Tax calculations have been completely removed as per client requirements.
 * Currency: Ghana Cedis (GHS).
 */

/**
 * Rounds a number to exactly two decimal places safely.
 */
export const roundToTwo = (num) => {
  return Math.round((Number(num) + Number.EPSILON) * 100) / 100;
};

/**
 * Formats a numeric value to Ghana Cedis currency string
 */
export const formatCurrency = (val) => {
  const num = Number(val);
  if (isNaN(num)) return '0.00';
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

export const calculatePassengerTotal = (passengers = []) => {
  const totalCents = passengers.reduce((sum, passenger) => {
    const amount = Number(passenger.amount);
    return sum + (Number.isFinite(amount) && amount >= 0 ? Math.round(amount * 100) : 0);
  }, 0);

  return totalCents / 100;
};

/**
 * Calculates invoice financials (Subtotal, Discount, Grand Total).
 *
 * @param {Object} params
 * @param {Array} params.particulars - Line items: [{ id, description, amount }]
 * @param {Object} params.discount - { type: 'fixed' | 'percentage', value: number|string }
 *
 * @returns {Object} Complete financial breakdown
 */
export const calculateInvoiceFinancials = ({
  particulars = [],
  discount = { type: 'fixed', value: 0 },
}) => {
  // 1. Calculate Gross Subtotal
  let grossSubtotal = 0;

  particulars.forEach((item) => {
    const rawAmount = parseFloat(item.amount);
    const amount = isNaN(rawAmount) || rawAmount < 0 ? 0 : rawAmount;
    grossSubtotal += amount;
  });

  grossSubtotal = roundToTwo(grossSubtotal);

  // 2. Evaluate Discount
  let discountAmount = 0;
  const rawDiscountVal = parseFloat(discount?.value);
  const discountVal = isNaN(rawDiscountVal) || rawDiscountVal < 0 ? 0 : rawDiscountVal;

  if (discount?.type === 'percentage') {
    const boundedPercent = Math.min(discountVal, 100);
    discountAmount = roundToTwo((grossSubtotal * boundedPercent) / 100);
  } else {
    discountAmount = roundToTwo(Math.min(discountVal, grossSubtotal));
  }

  // 3. Grand Total = Subtotal - Discount
  const grandTotal = roundToTwo(Math.max(0, grossSubtotal - discountAmount));

  return {
    subtotal: grossSubtotal,
    discount: {
      type: discount?.type || 'fixed',
      value: discountVal,
      amount: discountAmount,
    },
    grandTotal,
  };
};
