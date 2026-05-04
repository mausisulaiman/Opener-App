import React, { useState } from 'react';
import { CreditCard, Building2, Plus, Check } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { PaymentMethod, PAYMENT_METHOD_INFO } from '../hooks/useFlexiblePayments';
interface PaymentMethodSelectorProps {
  paymentMethods: PaymentMethod[];
  selectedMethodId?: string;
  onSelect: (methodId: string) => void;
  onAddNew: () => void;
}
export function PaymentMethodSelector({
  paymentMethods,
  selectedMethodId,
  onSelect,
  onAddNew
}: PaymentMethodSelectorProps) {
  return <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900 dark:text-white">
          Payment Method
        </h3>
        <Button size="sm" variant="outline" onClick={onAddNew}>
          <Plus className="w-4 h-4 mr-1" />
          Add New
        </Button>
      </div>

      <div className="space-y-2">
        {paymentMethods.map(method => {
        const info = PAYMENT_METHOD_INFO[method.type];
        const isSelected = method.id === selectedMethodId;
        return <button key={method.id} onClick={() => onSelect(method.id)} className={`w-full p-4 border-2 rounded-xl text-left transition-all ${isSelected ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center text-xl">
                    {info.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900 dark:text-white">
                        {info.name}
                      </p>
                      {method.isDefault && <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-xs">
                          Default
                        </Badge>}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {method.last4 && `•••• ${method.last4}`}
                      {method.email && method.email}
                      {method.walletAddress && `${method.walletAddress.substring(0, 10)}...`}
                    </p>
                  </div>
                </div>
                {isSelected && <Check className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />}
              </div>
            </button>;
      })}
      </div>

      {paymentMethods.length === 0 && <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          <p className="mb-4">No payment methods added yet</p>
          <Button onClick={onAddNew}>
            <Plus className="w-4 h-4 mr-2" />
            Add Payment Method
          </Button>
        </div>}
    </div>;
}