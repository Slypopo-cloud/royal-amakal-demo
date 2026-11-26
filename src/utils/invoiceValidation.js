/**
 * Default empty invoice state helper.
 * Provides automatic invoice numbering starting at RA/INV-0001.
 * Defaults invoiceDate to today's date in YYYY-MM-DD.
 */
export const getInitialInvoiceData = (invoiceNumber = 'RA/INV-0001') => {
  const today = new Date().toISOString().split('T')[0];

  return {
    customer: {
      buyerName: '',
      address: '',
      taxId: '', // Optional customer TIN
    },
    invoice: {
      invoiceNumber: invoiceNumber,
      invoiceDate: today,
      bookedBy: '',
      bookingDate: '',
      remarks: '',
    },
    passenger: {
      passengerName: '',
      travelRemarks: '',
      fromDate: '',
      toDate: '',
    },
    particulars: [
      {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        description: 'Package',
        amount: '',
      },
    ],
    discount: {
      type: 'fixed', // 'fixed' | 'percentage'
      value: '',
    },
  };
};

/**
 * Standard suggested service descriptions for dropdown or quick-fill
 */
export const SERVICE_SUGGESTIONS = [
  'Package',
  'Service Charges',
  'Flight Ticket',
  'Hotel Accommodation',
  'Tour Package',
  'Visa Assistance',
  'Other Services',
];

/**
 * Validates the invoice state before allowing preview.
 * Returns { isValid: boolean, errors: Record<string, string> }
 */
export const validateInvoiceData = (data) => {
  const errors = {};

  // Customer validation
  if (!data.customer?.buyerName || !data.customer.buyerName.trim()) {
    errors['customer.buyerName'] = 'Buyer / Customer Name is required.';
  }
  if (!data.customer?.address || !data.customer.address.trim()) {
    errors['customer.address'] = 'Customer Address is required.';
  }

  // Invoice & Booking validation
  if (!data.invoice?.invoiceNumber || !data.invoice.invoiceNumber.trim()) {
    errors['invoice.invoiceNumber'] = 'Invoice Number is required.';
  }
  if (!data.invoice?.invoiceDate) {
    errors['invoice.invoiceDate'] = 'Invoice Date is required.';
  }

  // Passenger validation
  if (!data.passenger?.passengerName || !data.passenger.passengerName.trim()) {
    errors['passenger.passengerName'] = 'Passenger Name is required.';
  }

  // Date range validation if both are present
  if (data.passenger?.fromDate && data.passenger?.toDate) {
    if (new Date(data.passenger.fromDate) > new Date(data.passenger.toDate)) {
      errors['passenger.toDate'] = 'To Date cannot be earlier than From Date.';
    }
  }

  // Particulars validation
  if (!data.particulars || data.particulars.length === 0) {
    errors['particulars'] = 'At least one service particular is required.';
  } else {
    data.particulars.forEach((item, index) => {
      if (!item.description || !item.description.trim()) {
        errors[`particulars.${index}.description`] = 'Service description is required.';
      }
      if (item.amount === '' || item.amount === null || item.amount === undefined) {
        errors[`particulars.${index}.amount`] = 'Amount is required.';
      } else {
        const num = Number(item.amount);
        if (isNaN(num)) {
          errors[`particulars.${index}.amount`] = 'Amount must be a valid number.';
        } else if (num < 0) {
          errors[`particulars.${index}.amount`] = 'Amount cannot be negative.';
        }
      }
    });
  }

  // Discount validation
  if (data.discount && data.discount.value !== '' && data.discount.value !== null) {
    const discNum = parseFloat(data.discount.value);
    if (isNaN(discNum)) {
      errors['discount'] = 'Discount must be a valid number.';
    } else if (discNum < 0) {
      errors['discount'] = 'Discount cannot be negative.';
    } else if (data.discount.type === 'percentage' && discNum > 100) {
      errors['discount'] = 'Percentage discount cannot exceed 100%.';
    } else if (data.discount.type === 'fixed') {
      const grossSubtotal = data.particulars.reduce((sum, item) => {
        const amt = parseFloat(item.amount);
        return sum + (isNaN(amt) || amt < 0 ? 0 : amt);
      }, 0);
      if (discNum > grossSubtotal) {
        errors['discount'] = `Fixed discount (GHS ${discNum}) cannot exceed subtotal (GHS ${grossSubtotal.toFixed(2)}).`;
      }
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export { formatCurrency } from './financialCalculator.js';
