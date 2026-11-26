import React from 'react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Plus, Trash2, Layers, Tag } from 'lucide-react';
import { SERVICE_SUGGESTIONS } from '../../utils/invoiceValidation';
import { formatCurrency, calculateInvoiceFinancials } from '../../utils/financialCalculator';

export const ParticularsSection = ({
  particulars,
  onAddParticular,
  onRemoveParticular,
  onChangeParticular,
  discount,
  onChangeDiscount,
  errors,
}) => {
  // Calculate live financials
  const financials = calculateInvoiceFinancials({
    particulars,
    discount,
  });

  return (
    <div className="space-y-6">
      {/* 1. Line Items Card */}
      <Card title="Service & Charge Particulars" icon={Layers}>
        <div className="space-y-4">
          <p className="text-xs text-slate-500">
            Add services, flights, accommodation, or tour packages for this invoice.
          </p>

          {errors['particulars'] && (
            <div className="p-3 bg-red-50 border border-red-200 rounded text-red-700 text-xs">
              {errors['particulars']}
            </div>
          )}

          <div className="overflow-x-auto border border-slate-200 rounded-md">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-slate-700 font-semibold text-xs">
                <tr>
                  <th className="px-3 py-3 text-left w-10">#</th>
                  <th className="px-4 py-3 text-left">Particular / Service Description *</th>
                  <th className="px-4 py-3 text-right w-52">Amount (GHS) *</th>
                  <th className="px-3 py-3 text-center w-16">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {particulars.map((item, index) => {
                  const descError = errors[`particulars.${index}.description`];
                  const amountError = errors[`particulars.${index}.amount`];

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="px-3 py-3 text-slate-400 font-medium text-xs align-top pt-4">
                        {index + 1}
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            value={item.description}
                            onChange={(e) => onChangeParticular(index, 'description', e.target.value)}
                            placeholder="Enter service or charge description"
                            list={`service-suggestions-${index}`}
                            className={`w-full px-3 py-2 text-sm border rounded-md transition-colors ${
                              descError
                                ? 'border-red-400 text-red-900 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                                : 'border-slate-300 text-slate-800 focus:border-forest focus:ring-1 focus:ring-forest'
                            }`}
                          />
                          <datalist id={`service-suggestions-${index}`}>
                            {SERVICE_SUGGESTIONS.map((suggestion) => (
                              <option key={suggestion} value={suggestion} />
                            ))}
                          </datalist>
                          {descError && (
                            <p className="text-xs text-red-600">{descError}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 align-top">
                        <div className="space-y-1.5">
                          <div className="relative rounded-md shadow-sm">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-xs font-semibold">
                              GHS
                            </div>
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              value={item.amount}
                              onChange={(e) => onChangeParticular(index, 'amount', e.target.value)}
                              placeholder="0.00"
                              className={`w-full pl-12 pr-3 py-2 text-sm text-right font-mono border rounded-md transition-colors ${
                                amountError
                                  ? 'border-red-400 text-red-900 focus:border-red-500 focus:ring-1 focus:ring-red-500'
                                  : 'border-slate-300 text-slate-800 focus:border-forest focus:ring-1 focus:ring-forest'
                              }`}
                            />
                          </div>
                          {amountError && (
                            <p className="text-xs text-red-600 text-right">{amountError}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-center align-top pt-3">
                        <button
                          type="button"
                          onClick={() => onRemoveParticular(index)}
                          disabled={particulars.length === 1}
                          title={particulars.length === 1 ? "Cannot remove the only item" : "Remove item"}
                          className="text-slate-400 hover:text-red-600 disabled:opacity-30 disabled:hover:text-slate-400 p-1.5 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4 mx-auto" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 font-semibold text-slate-800 border-t border-slate-200">
                  <td colSpan="2" className="px-4 py-3 text-right text-xs uppercase tracking-wider text-slate-600">
                    Gross Subtotal:
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-forest font-bold text-base">
                    GHS {formatCurrency(financials.subtotal)}
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              icon={Plus}
              onClick={onAddParticular}
            >
              Add Particular / Service
            </Button>
            <div className="text-xs text-slate-500">
              {particulars.length} {particulars.length === 1 ? 'item' : 'items'} added
            </div>
          </div>
        </div>
      </Card>

      {/* 2. Discounts & Live Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Discount Box */}
        <Card title="Discount" icon={Tag}>
          <div className="space-y-4">
            <p className="text-xs text-slate-500">
              Apply a fixed GHS amount or percentage discount to this invoice.
            </p>
            <div className="flex items-center space-x-3">
              <div className="inline-flex rounded-md shadow-sm border border-slate-300 overflow-hidden bg-slate-50">
                <button
                  type="button"
                  onClick={() => onChangeDiscount('type', 'fixed')}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                    discount.type === 'fixed'
                      ? 'bg-forest text-white'
                      : 'text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Fixed (GHS)
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDiscount('type', 'percentage')}
                  className={`px-3 py-1.5 text-xs font-semibold transition-colors ${
                    discount.type === 'percentage'
                      ? 'bg-forest text-white'
                      : 'text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Percentage (%)
                </button>
              </div>

              <div className="flex-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-xs font-semibold">
                  {discount.type === 'fixed' ? 'GHS' : '%'}
                </div>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max={discount.type === 'percentage' ? '100' : undefined}
                  value={discount.value}
                  onChange={(e) => onChangeDiscount('value', e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-12 pr-3 py-1.5 text-sm text-right font-mono border border-slate-300 rounded-md focus:border-forest focus:ring-1 focus:ring-forest"
                />
              </div>
            </div>

            {errors['discount'] && (
              <p className="text-xs text-red-600 font-medium">{errors['discount']}</p>
            )}

            {financials.discount.amount > 0 && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-800 flex justify-between">
                <span>Discount Applied:</span>
                <span className="font-bold font-mono">- GHS {formatCurrency(financials.discount.amount)}</span>
              </div>
            )}
          </div>
        </Card>

        {/* Live Calculation Summary */}
        <Card title="Live Calculation Summary" icon={Layers}>
          <div className="grid grid-cols-2 gap-4 text-center h-full flex items-center">
            <div className="p-3 bg-slate-50 rounded border border-slate-200">
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Gross Subtotal</p>
              <p className="text-base font-bold font-mono text-slate-800 mt-0.5">
                GHS {formatCurrency(financials.subtotal)}
              </p>
            </div>
            <div className="p-3 bg-emerald-50 rounded border border-emerald-200">
              <p className="text-[11px] font-semibold text-forest uppercase tracking-wider">Grand Total</p>
              <p className="text-lg font-bold font-mono text-forest mt-0.5">
                GHS {formatCurrency(financials.grandTotal)}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
