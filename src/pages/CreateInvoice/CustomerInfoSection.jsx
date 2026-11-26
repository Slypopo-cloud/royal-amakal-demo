import React from 'react';
import { Card } from '../../components/common/Card';
import { FormInput, FormTextarea } from '../../components/forms/FormElements';
import { User } from 'lucide-react';

export const CustomerInfoSection = ({ customer, onChange, errors }) => {
  return (
    <Card title="Buyer / Customer Information" icon={User}>
      <div className="space-y-4">
        <FormInput
          label="Buyer / Customer Name"
          name="buyerName"
          value={customer.buyerName}
          onChange={(e) => onChange('buyerName', e.target.value)}
          placeholder="e.g. KKG Consultants"
          required
          error={errors['customer.buyerName']}
        />
        <FormTextarea
          label="Customer Address"
          name="address"
          value={customer.address}
          onChange={(e) => onChange('address', e.target.value)}
          placeholder="e.g. Plot 12, Harper Road, Adum, Kumasi"
          rows={2}
          required
          error={errors['customer.address']}
        />
        <FormInput
          label="Tax Identification Number (Optional)"
          name="taxId"
          value={customer.taxId}
          onChange={(e) => onChange('taxId', e.target.value)}
          placeholder="Optional Customer TIN / Tax Reference"
          helpText="Subject to company confirmation. Keep blank if not applicable."
          error={errors['customer.taxId']}
        />
      </div>
    </Card>
  );
};
