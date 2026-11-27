import React from 'react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { FormInput } from '../../components/forms/FormElements';
import { Plus, Trash2, UserCheck } from 'lucide-react';

export const PassengerSection = ({
  passengers,
  onChangePassenger,
  onAddPassenger,
  onRemovePassenger,
  errors,
}) => (
  <Card title="Passengers & Travel Details" icon={UserCheck}>
    <div className="space-y-5">
      {errors.passengers && (
        <p className="text-sm text-red-600" role="alert">{errors.passengers}</p>
      )}

      <div className="space-y-4">
        {passengers.map((passenger, index) => (
          <div key={passenger.id} className="rounded-lg border border-slate-200 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">Passenger {index + 1}</h3>
              <button
                type="button"
                onClick={() => onRemovePassenger(index)}
                aria-label={`Remove passenger ${index + 1}`}
                title={`Remove passenger ${index + 1}`}
                className="rounded p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FormInput
                label="Passenger Name"
                name={`passenger-${passenger.id}-name`}
                value={passenger.passengerName}
                onChange={(e) => onChangePassenger(index, 'passengerName', e.target.value)}
                placeholder="e.g. Kwame Mensah"
                required
                error={errors[`passengers.${index}.passengerName`]}
              />
              <FormInput
                label="Travel Destination"
                name={`passenger-${passenger.id}-destination`}
                value={passenger.destination}
                onChange={(e) => onChangePassenger(index, 'destination', e.target.value)}
                placeholder="e.g. Bali, Indonesia"
                required
                error={errors[`passengers.${index}.destination`]}
              />
              <FormInput
                label="Airline"
                name={`passenger-${passenger.id}-airline`}
                value={passenger.airline || ''}
                onChange={(e) => onChangePassenger(index, 'airline', e.target.value)}
                placeholder="e.g. Emirates"
                required
                error={errors[`passengers.${index}.airline`]}
              />
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput
                label="From Date"
                name={`passenger-${passenger.id}-from`}
                type="date"
                value={passenger.fromDate}
                onChange={(e) => onChangePassenger(index, 'fromDate', e.target.value)}
                required
                error={errors[`passengers.${index}.fromDate`]}
              />
              <FormInput
                label="To Date"
                name={`passenger-${passenger.id}-to`}
                type="date"
                value={passenger.toDate}
                onChange={(e) => onChangePassenger(index, 'toDate', e.target.value)}
                required
                error={errors[`passengers.${index}.toDate`]}
              />
            </div>
            <div className="mt-4 max-w-sm">
              <FormInput
                label="Amount (GHS)"
                name={`passenger-${passenger.id}-amount`}
                type="number"
                min="0"
                step="0.01"
                value={passenger.amount}
                onChange={(e) => onChangePassenger(index, 'amount', e.target.value)}
                placeholder="0.00"
                required
                error={errors[`passengers.${index}.amount`]}
              />
            </div>
          </div>
        ))}
      </div>

      <Button type="button" variant="outline" icon={Plus} onClick={onAddPassenger}>
        Add Passenger
      </Button>
    </div>
  </Card>
);
