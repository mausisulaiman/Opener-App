import React, { useCallback, useState } from 'react';
import { mockMerchInventory, MerchInventory, MerchItem, calculateTotalRevenue } from '../data/mockMerchInventory';
export function useMerchInventory() {
  const [inventories, setInventories] = useState<MerchInventory[]>(mockMerchInventory);
  const getInventory = useCallback((showId: string) => {
    return inventories.find(inv => inv.showId === showId);
  }, [inventories]);
  const recordSale = useCallback((showId: string, itemId: string, quantity: number) => {
    setInventories(prev => prev.map(inv => {
      if (inv.showId !== showId) return inv;
      return {
        ...inv,
        items: inv.items.map(item => item.id === itemId ? {
          ...item,
          quantitySold: Math.min(item.quantitySold + quantity, item.quantityBrought)
        } : item),
        lastUpdated: new Date().toISOString()
      };
    }));
  }, []);
  const addMerchItem = useCallback((showId: string, item: Omit<MerchItem, 'id' | 'quantitySold'>) => {
    setInventories(prev => {
      const existingInv = prev.find(inv => inv.showId === showId);
      if (existingInv) {
        return prev.map(inv => inv.showId === showId ? {
          ...inv,
          items: [...inv.items, {
            ...item,
            id: `m${Date.now()}`,
            quantitySold: 0
          }],
          lastUpdated: new Date().toISOString()
        } : inv);
      } else {
        return [...prev, {
          id: `inv${Date.now()}`,
          showId,
          items: [{
            ...item,
            id: `m${Date.now()}`,
            quantitySold: 0
          }],
          lastUpdated: new Date().toISOString()
        }];
      }
    });
  }, []);
  return {
    getInventory,
    recordSale,
    addMerchItem,
    calculateTotalRevenue
  };
}