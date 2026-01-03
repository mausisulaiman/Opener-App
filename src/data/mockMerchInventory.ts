export interface MerchItem {
  id: string;
  showId: string;
  artistId: string;
  name: string;
  itemType: 't-shirt' | 'vinyl' | 'cd' | 'poster' | 'sticker' | 'other';
  quantityBrought: number;
  quantitySold: number;
  pricePerUnit: number;
  lowStockThreshold: number;
}
export interface MerchInventory {
  id: string;
  showId: string;
  items: MerchItem[];
  lastUpdated: string;
}
export const mockMerchInventory: MerchInventory[] = [{
  id: 'inv1',
  showId: 's1',
  lastUpdated: '2023-11-15T20:00:00Z',
  items: [{
    id: 'm1',
    showId: 's1',
    artistId: 'u1',
    name: 'Tour T-Shirt (Black)',
    itemType: 't-shirt',
    quantityBrought: 50,
    quantitySold: 12,
    pricePerUnit: 25,
    lowStockThreshold: 10
  }, {
    id: 'm2',
    showId: 's1',
    artistId: 'u1',
    name: 'Debut Album Vinyl',
    itemType: 'vinyl',
    quantityBrought: 20,
    quantitySold: 3,
    pricePerUnit: 30,
    lowStockThreshold: 5
  }, {
    id: 'm3',
    showId: 's1',
    artistId: 'u1',
    name: 'Debut Album CD',
    itemType: 'cd',
    quantityBrought: 30,
    quantitySold: 2,
    pricePerUnit: 15,
    lowStockThreshold: 5
  }, {
    id: 'm4',
    showId: 's1',
    artistId: 'u1',
    name: 'Tour Poster',
    itemType: 'poster',
    quantityBrought: 40,
    quantitySold: 8,
    pricePerUnit: 10,
    lowStockThreshold: 10
  }, {
    id: 'm5',
    showId: 's1',
    artistId: 'u1',
    name: 'Logo Sticker',
    itemType: 'sticker',
    quantityBrought: 100,
    quantitySold: 25,
    pricePerUnit: 2,
    lowStockThreshold: 20
  }]
}];
export function getInventoryForShow(showId: string): MerchInventory | undefined {
  return mockMerchInventory.find(inv => inv.showId === showId);
}
export function calculateTotalRevenue(inventory: MerchInventory): number {
  return inventory.items.reduce((total, item) => total + item.quantitySold * item.pricePerUnit, 0);
}