/**
 * Converts numbers into English words for Ghana Cedis and Pesewas.
 * Handles zero, hundreds, thousands, millions, and decimal pesewas.
 * Format examples:
 * 1000.00 -> "Ghana Cedis One Thousand Only."
 * 1250.50 -> "Ghana Cedis One Thousand Two Hundred and Fifty and Fifty Pesewas Only."
 * 0.00 -> "Ghana Cedis Zero Only."
 */

const ONES = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
  'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
  'Seventeen', 'Eighteen', 'Nineteen'
];

const TENS = [
  '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'
];

/**
 * Converts a positive integer up to 999 into words.
 */
function convertThreeDigit(num) {
  let str = '';
  const hundreds = Math.floor(num / 100);
  const remainder = num % 100;

  if (hundreds > 0) {
    str += ONES[hundreds] + ' Hundred';
    if (remainder > 0) {
      str += ' and ';
    }
  }

  if (remainder > 0) {
    if (remainder < 20) {
      str += ONES[remainder];
    } else {
      const ten = Math.floor(remainder / 10);
      const one = remainder % 10;
      str += TENS[ten];
      if (one > 0) {
        str += ' ' + ONES[one];
      }
    }
  }

  return str;
}

/**
 * Converts an integer number (up to billions) into words.
 */
export function integerToWords(num) {
  if (num === 0) return 'Zero';

  const parts = [];

  const billions = Math.floor(num / 1000000000);
  num %= 1000000000;

  const millions = Math.floor(num / 1000000);
  num %= 1000000;

  const thousands = Math.floor(num / 1000);
  const remainder = num % 100;
  const hundredsOnly = num - remainder; // e.g. 100, 200, ...

  if (billions > 0) {
    parts.push(convertThreeDigit(billions) + ' Billion');
  }

  if (millions > 0) {
    parts.push(convertThreeDigit(millions) + ' Million');
  }

  if (thousands > 0) {
    parts.push(convertThreeDigit(thousands) + ' Thousand');
  }

  const hundredsPart = num % 1000;
  if (hundredsPart > 0) {
    parts.push(convertThreeDigit(hundredsPart));
  }

  return parts.join(' ');
}

/**
 * Converts a monetary amount to Ghana Cedis and Pesewas in words.
 *
 * @param {number|string} amount
 * @returns {string} e.g. "Ghana Cedis One Thousand Only." or "Ghana Cedis One Thousand Two Hundred and Fifty and Fifty Pesewas Only."
 */
export function amountToWords(amount) {
  const numericAmount = parseFloat(amount);
  if (isNaN(numericAmount) || numericAmount < 0) {
    return 'Ghana Cedis Zero Only.';
  }

  // Round accurately to 2 decimal places to avoid floating point anomalies
  const rounded = Math.round(numericAmount * 100) / 100;
  const cedis = Math.floor(rounded);
  const pesewas = Math.round((rounded - cedis) * 100);

  const cedisWords = integerToWords(cedis);

  if (pesewas === 0) {
    return `Ghana Cedis ${cedisWords} Only.`;
  }

  const pesewasWords = integerToWords(pesewas);
  if (cedis === 0) {
    return `Ghana Cedis ${pesewasWords} Pesewas Only.`;
  }

  return `Ghana Cedis ${cedisWords} and ${pesewasWords} Pesewas Only.`;
}

/**
 * Converts a tax amount to words.
 *
 * @param {number|string} taxAmount
 * @returns {string} e.g. "Ghana Cedis One Hundred and Fifty Only."
 */
export function taxAmountToWords(taxAmount) {
  return amountToWords(taxAmount);
}
