import React, { useState } from 'react';
import { Plus, Minus, AlertTriangle, DollarSign, Package } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
import { useMerchInventory } from '../hooks/useMerchInventory';
import { MerchItem } from '../data/mockMerchInventory';
interface MerchInventoryManagerProps {
  showId: string;
  artistId: string;
}
export function MerchInventoryManager({
  showId,
  artistId
}: MerchInventoryManagerProps) {
  const {
    getInventory,
    recordSale,
    addMerchItem,
    calculateTotalRevenue
  } = useMerchInventory();
  const inventory = getInventory(showId);
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [newItem, setNewItem] = useState<Omit<MerchItem, 'id' | 'quantitySold' | 'showId' | 'artistId'>>({
    name: '',
    itemType: 't-shirt',
    quantityBrought: 0,
    pricePerUnit: 0,
    lowStockThreshold: 5
  });
  const handleAddItem = () => {
    if (!newItem.name || newItem.quantityBrought <= 0) return;
    addMerchItem(showId, {
      ...newItem,
      showId,
      artistId
    });
    setIsAddingItem(false);
    setNewItem({
      name: '',
      itemType: 't-shirt',
      quantityBrought: 0,
      pricePerUnit: 0,
      lowStockThreshold: 5
    });
  };
  const totalRevenue = inventory ? calculateTotalRevenue(inventory) : 0;
  return <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center">
            <Package className="w-5 h-5 mr-2 text-indigo-600 dark:text-indigo-400" />
            Merch Inventory
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Track sales and stock levels in real-time
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Total Revenue
          </div>
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            ${totalRevenue.toFixed(2)}
          </div>
        </div>
      </div>

      {!inventory || inventory.items.length === 0 ? <div className="text-center py-8 bg-gray-50 dark:bg-gray-800/50 rounded-lg mb-4">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            No merch items tracked for this show yet.
          </p>
          <Button onClick={() => setIsAddingItem(true)}>Add First Item</Button>
        </div> : <div className="space-y-4 mb-6">
          {inventory.items.map(item => {
        const remaining = item.quantityBrought - item.quantitySold;
        const percentage = remaining / item.quantityBrought * 100;
        const isLowStock = remaining <= item.lowStockThreshold;
        return <div key={item.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {item.name}
                      </h3>
                      {isLowStock && remaining > 0 && <Badge variant="default" className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                          Low Stock
                        </Badge>}
                      {remaining === 0 && <Badge variant="default" className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                          Sold Out
                        </Badge>}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      ${item.pricePerUnit} • {remaining} remaining
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      ${(item.quantitySold * item.pricePerUnit).toFixed(2)}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {item.quantitySold} sold
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-4">
                  <div className={`h-full rounded-full transition-all duration-500 ${isLowStock ? 'bg-yellow-500' : remaining === 0 ? 'bg-red-500' : 'bg-green-500'}`} style={{
              width: `${percentage}%`
            }} />
                </div>

                {/* Quick Actions */}
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" disabled={remaining === 0} onClick={() => recordSale(showId, item.id, 1)} className="flex-1">
                    <Plus className="w-4 h-4 mr-1" /> 1 Sale
                  </Button>
                  <Button size="sm" variant="outline" disabled={remaining < 5} onClick={() => recordSale(showId, item.id, 5)} className="flex-1">
                    <Plus className="w-4 h-4 mr-1" /> 5 Sales
                  </Button>
                </div>
              </div>;
      })}
        </div>}

      {isAddingItem ? <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg space-y-3">
          <h3 className="font-bold text-gray-900 dark:text-white">
            Add New Item
          </h3>
          <Input placeholder="Item Name (e.g. Tour T-Shirt)" value={newItem.name} onChange={e => setNewItem({
        ...newItem,
        name: e.target.value
      })} />
          <div className="grid grid-cols-2 gap-3">
            <Input type="number" placeholder="Quantity Brought" value={newItem.quantityBrought || ''} onChange={e => setNewItem({
          ...newItem,
          quantityBrought: parseInt(e.target.value) || 0
        })} />
            <Input type="number" placeholder="Price ($)" value={newItem.pricePerUnit || ''} onChange={e => setNewItem({
          ...newItem,
          pricePerUnit: parseFloat(e.target.value) || 0
        })} />
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAddItem} fullWidth>
              Save Item
            </Button>
            <Button variant="ghost" onClick={() => setIsAddingItem(false)} fullWidth>
              Cancel
            </Button>
          </div>
        </div> : <Button variant="outline" fullWidth onClick={() => setIsAddingItem(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Merch Item
        </Button>}
    </Card>;
}