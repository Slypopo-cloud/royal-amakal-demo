import React from 'react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { FormInput } from '../../components/forms/FormElements';
import { Copy, Plus, Trash2, UserCheck } from 'lucide-react';

export const PassengerSection = ({
  passengers,
  sharedTravel,
  onChangePassenger,
  onChangeSharedTravel,
  onApplySharedTravel,
  onAddPassenger,
  onRemovePassenger,
  errors,
}) => (
  <Card title="Passengers & Travel Details" icon={UserCheck}>
    <div className="space-y-5">
      {errors.passengers && (
        <p className="text-sm text-red-600" role="alert">{errors.passengers}</p>
      )}

      <div className="rounded-lg border border-forest/20 bg-emerald-50/50 p-4 space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Shared travel details (optional)</h3>
          <p className="mt-1 text-xs text-slate-500">
            Enter common destination and dates, then apply them to all passengers. You can edit any passenger individually afterward.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FormInput
            label="Shared Destination"
            name="sharedDestination"
            value={sharedTravel.destination}
            onChange={(e) => onChangeSharedTravel('destination', e.target.value)}
            placeholder="e.g. Bali, Indonesia"
          />
          <FormInput
            label="Shared From Date"
            name="sharedFromDate"
            type="date"
            value={sharedTravel.fromDate}
            onChange={(e) => onChangeSharedTravel('fromDate', e.target.value)}
          />
          <FormInput
            label="Shared To Date"
            name="sharedToDate"
            type="date"
            value={sharedTravel.toDate}
            onChange={(e) => onChangeSharedTravel('toDate', e.target.value)}
          />
        </div>
        <Button type="button" variant="outline" size="sm" icon={Copy} onClick={onApplySharedTravel}>
          Apply to All Passengers
        </Button>
      </div>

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
                label="Airline (Optional)"
                name={`passenger-${passenger.id}-airline`}
                value={passenger.airline || ''}
                onChange={(e) => onChangePassenger(index, 'airline', e.target.value)}
                placeholder="e.g. Emirates"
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
