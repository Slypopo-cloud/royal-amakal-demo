import React from 'react';
import { Card } from '../../components/common/Card';
import { FormInput } from '../../components/forms/FormElements';
import { UserCheck } from 'lucide-react';

export const PassengerSection = ({ passenger, onChange, errors }) => {
  return (
    <Card title="Passenger & Travel Details (One Passenger per Invoice)" icon={UserCheck}>
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            label="Passenger Name"
            name="passengerName"
            value={passenger.passengerName}
            onChange={(e) => onChange('passengerName', e.target.value)}
            placeholder="e.g. Kwame Mensah"
            required
            error={errors['passenger.passengerName']}
          />
          <FormInput
            label="Travel Remarks"
            name="travelRemarks"
            value={passenger.travelRemarks}
            onChange={(e) => onChange('travelRemarks', e.target.value)}
            placeholder="e.g. ALL INCLUSIVE TOUR PACKAGE"
            error={errors['passenger.travelRemarks']}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            label="From Date"
            name="fromDate"
            type="date"
            value={passenger.fromDate}
            onChange={(e) => onChange('fromDate', e.target.value)}
            error={errors['passenger.fromDate']}
          />
          <FormInput
            label="To Date"
            name="toDate"
            type="date"
            value={passenger.toDate}
            onChange={(e) => onChange('toDate', e.target.value)}
            error={errors['passenger.toDate']}
          />
        </div>
      </div>
    </Card>
  );
};
