import React, { useState } from 'react';
import { Header } from '../../components/layout/Header';
import { DemonstrationNotice } from '../../components/layout/DemonstrationNotice';
import { Button } from '../../components/common/Button';
import { CustomerInfoSection } from './CustomerInfoSection';
import { InvoiceDetailsSection } from './InvoiceDetailsSection';
import { PassengerSection } from './PassengerSection';
import { ParticularsSection } from './ParticularsSection';
import { validateInvoiceData } from '../../utils/invoiceValidation';
import { FileSpreadsheet, RotateCcw, Eye, AlertCircle } from 'lucide-react';

export const CreateInvoicePage = ({
  invoiceData,
  onChangeCustomer,
  onChangeInvoice,
  onChangePassenger,
  onAddParticular,
  onRemoveParticular,
  onChangeParticular,
  onChangeDiscount,
  onClearForm,
  onPreview,
}) => {
  const [errors, setErrors] = useState({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  const handlePreviewClick = () => {
    setHasAttemptedSubmit(true);
    const { isValid, errors: validationErrors } = validateInvoiceData(invoiceData);
    setErrors(validationErrors);

    if (isValid) {
      onPreview();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleClearClick = () => {
    const confirmed = window.confirm(
      'Are you sure you want to clear the current invoice form? All entered customer, booking, passenger, particulars, and discount details will be reset.'
    );
    if (confirmed) {
      setErrors({});
      setHasAttemptedSubmit(false);
      onClearForm();
    }
  };

  const handleCustomerChange = (field, value) => {
    onChangeCustomer(field, value);
    if (hasAttemptedSubmit && errors[`customer.${field}`]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[`customer.${field}`];
        return next;
      });
    }
  };

  const handleInvoiceChange = (field, value) => {
    onChangeInvoice(field, value);
    if (hasAttemptedSubmit && errors[`invoice.${field}`]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[`invoice.${field}`];
        return next;
      });
    }
  };

  const handlePassengerChange = (field, value) => {
    onChangePassenger(field, value);
    if (hasAttemptedSubmit && errors[`passenger.${field}`]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[`passenger.${field}`];
        return next;
      });
    }
  };

  const handleParticularChange = (index, field, value) => {
    onChangeParticular(index, field, value);
    if (hasAttemptedSubmit && errors[`particulars.${index}.${field}`]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[`particulars.${index}.${field}`];
        return next;
      });
    }
  };

  const handleDiscountChange = (field, value) => {
    onChangeDiscount(field, value);
    if (hasAttemptedSubmit && errors['discount']) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next['discount'];
        return next;
      });
    }
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div>
      <Header
        title="Create Invoice"
        subtitle="Enter customer, booking, passenger, service particulars, and optional discounts."
        icon={FileSpreadsheet}
      />
      <DemonstrationNotice />

      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        {/* Top Validation Banner if there are errors */}
        {hasAttemptedSubmit && hasErrors && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3 text-red-800 text-sm">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Please correct the highlighted fields before previewing:</p>
              <ul className="list-disc list-inside mt-1 space-y-0.5 text-xs text-red-700">
                {Object.values(errors).slice(0, 4).map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
                {Object.values(errors).length > 4 && (
                  <li>...and {Object.values(errors).length - 4} more validation issues</li>
                )}
              </ul>
            </div>
          </div>
        )}

        {/* Top Grid: Customer Info & Invoice Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CustomerInfoSection
            customer={invoiceData.customer}
            onChange={handleCustomerChange}
            errors={errors}
          />
          <InvoiceDetailsSection
            invoice={invoiceData.invoice}
            onChange={handleInvoiceChange}
            errors={errors}
          />
        </div>

        {/* Passenger & Travel Details */}
        <PassengerSection
          passenger={invoiceData.passenger}
          onChange={handlePassengerChange}
          errors={errors}
        />

        {/* Service & Charge Particulars with Discount */}
        <ParticularsSection
          particulars={invoiceData.particulars}
          onAddParticular={onAddParticular}
          onRemoveParticular={onRemoveParticular}
          onChangeParticular={handleParticularChange}
          discount={invoiceData.discount}
          onChangeDiscount={handleDiscountChange}
          errors={errors}
        />

        {/* Actions Bar */}
        <div className="flex items-center justify-end space-x-3 pt-2 pb-8">
          <Button
            type="button"
            variant="outline"
            icon={RotateCcw}
            onClick={handleClearClick}
          >
            Clear Form
          </Button>

          <Button
            type="button"
            variant="primary"
            icon={Eye}
            iconPosition="right"
            onClick={handlePreviewClick}
          >
            Preview Invoice
          </Button>
        </div>
      </div>
    </div>
  );
};
