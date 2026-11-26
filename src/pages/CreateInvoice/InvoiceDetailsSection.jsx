import React from 'react';
import { Card } from '../../components/common/Card';
import { FormInput } from '../../components/forms/FormElements';
import { Calendar } from 'lucide-react';

export const InvoiceDetailsSection = ({ invoice, onChange, errors }) => {
  return (
    <Card title="Invoice & Booking Details" icon={Calendar}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            label="Invoice Number"
            name="invoiceNumber"
            value={invoice.invoiceNumber}
            onChange={(e) => onChange('invoiceNumber', e.target.value)}
            placeholder="e.g. RA/INV-0001"
            required
            error={errors['invoice.invoiceNumber']}
          />
          <FormInput
            label="Invoice Date"
            name="invoiceDate"
            type="date"
            value={invoice.invoiceDate}
            onChange={(e) => onChange('invoiceDate', e.target.value)}
            required
            error={errors['invoice.invoiceDate']}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            label="Booked By"
            name="bookedBy"
            value={invoice.bookedBy}
            onChange={(e) => onChange('bookedBy', e.target.value)}
            placeholder="e.g. Staff Name / Agent"
            error={errors['invoice.bookedBy']}
          />
          <FormInput
            label="Booking Date"
            name="bookingDate"
            type="date"
            value={invoice.bookingDate}
            onChange={(e) => onChange('bookingDate', e.target.value)}
            error={errors['invoice.bookingDate']}
          />
        </div>
        <FormInput
          label="Remarks"
          name="remarks"
          value={invoice.remarks}
          onChange={(e) => onChange('remarks', e.target.value)}
          placeholder="e.g. BALI PACKAGE / DUBAI EXPERIENCE"
          error={errors['invoice.remarks']}
        />
      </div>
    </Card>
  );
};
