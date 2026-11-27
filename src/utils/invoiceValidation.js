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
      email: '',
    },
    invoice: {
      invoiceNumber: invoiceNumber,
      invoiceDate: today,
      bookedBy: '',
    },
    passengers: [
      {
        id: createPassengerId(),
        passengerName: '',
        destination: '',
        airline: '',
        fromDate: '',
        toDate: '',
        amount: '',
      },
    ],
  };
};

export const createPassengerId = () =>
  globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`;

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
  if (!data.customer?.email || !data.customer.email.trim()) {
    errors['customer.email'] = 'Customer Email Address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.customer.email.trim())) {
    errors['customer.email'] = 'Enter a valid Customer Email Address.';
  }

  // Invoice & Booking validation
  if (!data.invoice?.invoiceNumber || !data.invoice.invoiceNumber.trim()) {
    errors['invoice.invoiceNumber'] = 'Invoice Number is required.';
  }
  if (!data.invoice?.invoiceDate) {
    errors['invoice.invoiceDate'] = 'Invoice Date is required.';
  }

  // Passenger validation
  if (!Array.isArray(data.passengers) || data.passengers.length === 0) {
    errors.passengers = 'At least one passenger is required.';
  } else {
    data.passengers.forEach((passenger, index) => {
      if (!passenger.passengerName?.trim()) {
        errors[`passengers.${index}.passengerName`] = `Passenger ${index + 1} Name is required.`;
      }
      if (!passenger.destination?.trim()) {
        errors[`passengers.${index}.destination`] = `Passenger ${index + 1} Destination is required.`;
      }
      if (!passenger.airline?.trim()) {
        errors[`passengers.${index}.airline`] = `Passenger ${index + 1} Airline is required.`;
      }
      if (!passenger.fromDate) {
        errors[`passengers.${index}.fromDate`] = `Passenger ${index + 1} From Date is required.`;
      }
      if (!passenger.toDate) {
        errors[`passengers.${index}.toDate`] = `Passenger ${index + 1} To Date is required.`;
      } else if (passenger.fromDate && passenger.fromDate > passenger.toDate) {
        errors[`passengers.${index}.toDate`] = `Passenger ${index + 1} To Date cannot be earlier than From Date.`;
      }
      const amountValue = String(passenger.amount ?? '').trim();
      const numericAmount = Number(amountValue);
      if (!amountValue) {
        errors[`passengers.${index}.amount`] = `Passenger ${index + 1} Amount is required.`;
      } else if (Number.isFinite(numericAmount) && numericAmount < 0) {
        errors[`passengers.${index}.amount`] = `Passenger ${index + 1} Amount must be a non-negative monetary value.`;
      } else if (!/^\d+(?:\.\d{1,2})?$/.test(amountValue)) {
        errors[`passengers.${index}.amount`] = `Passenger ${index + 1} Amount must be a valid monetary value with up to 2 decimal places.`;
      } else if (!Number.isFinite(numericAmount)) {
        errors[`passengers.${index}.amount`] = `Passenger ${index + 1} Amount must be a finite monetary value.`;
      }
    });
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export { formatCurrency } from './financialCalculator.js';
