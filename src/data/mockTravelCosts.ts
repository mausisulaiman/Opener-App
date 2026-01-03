export interface GasPrices {
  state: string;
  pricePerGallon: number;
  lastUpdated: string;
}
export interface HotelRates {
  city: string;
  state: string;
  averageRate: number; // per night
  budgetRate: number;
  midRate: number;
  luxuryRate: number;
}
export interface TravelCostEstimate {
  // Distance & fuel
  distance: number; // miles
  fuelEfficiency: number; // mpg
  gasPrice: number; // per gallon
  gasCost: number;

  // Lodging
  nights: number;
  hotelRate: number; // per night
  hotelCost: number;

  // Meals
  days: number;
  mealsPerDay: number;
  mealRate: number;
  mealsCost: number;

  // Other
  tollsCost: number;
  parkingCost: number;
  miscCost: number;

  // Total
  totalCost: number;
}
export const mockGasPrices: GasPrices[] = [{
  state: 'TX',
  pricePerGallon: 3.15,
  lastUpdated: '2024-01-20T10:00:00Z'
}, {
  state: 'CA',
  pricePerGallon: 4.85,
  lastUpdated: '2024-01-20T10:00:00Z'
}, {
  state: 'NY',
  pricePerGallon: 3.65,
  lastUpdated: '2024-01-20T10:00:00Z'
}, {
  state: 'TN',
  pricePerGallon: 3.05,
  lastUpdated: '2024-01-20T10:00:00Z'
}, {
  state: 'CO',
  pricePerGallon: 3.45,
  lastUpdated: '2024-01-20T10:00:00Z'
}];
export const mockHotelRates: HotelRates[] = [{
  city: 'Austin',
  state: 'TX',
  averageRate: 120,
  budgetRate: 75,
  midRate: 120,
  luxuryRate: 250
}, {
  city: 'Dallas',
  state: 'TX',
  averageRate: 110,
  budgetRate: 70,
  midRate: 110,
  luxuryRate: 220
}, {
  city: 'Houston',
  state: 'TX',
  averageRate: 115,
  budgetRate: 72,
  midRate: 115,
  luxuryRate: 240
}, {
  city: 'San Antonio',
  state: 'TX',
  averageRate: 95,
  budgetRate: 60,
  midRate: 95,
  luxuryRate: 180
}, {
  city: 'Nashville',
  state: 'TN',
  averageRate: 135,
  budgetRate: 85,
  midRate: 135,
  luxuryRate: 280
}, {
  city: 'Los Angeles',
  state: 'CA',
  averageRate: 180,
  budgetRate: 110,
  midRate: 180,
  luxuryRate: 400
}];
export function getGasPrice(state: string): number {
  const statePrice = mockGasPrices.find(gp => gp.state === state);
  return statePrice?.pricePerGallon || 3.5; // Default national average
}
export function getHotelRate(city: string, tier: 'budget' | 'mid' | 'luxury' = 'mid'): number {
  const cityRate = mockHotelRates.find(hr => hr.city === city);
  if (!cityRate) return tier === 'budget' ? 70 : tier === 'mid' ? 110 : 200;
  return tier === 'budget' ? cityRate.budgetRate : tier === 'mid' ? cityRate.midRate : cityRate.luxuryRate;
}
export function calculateTravelCosts(distance: number, states: string[], cities: string[], days: number, options: {
  fuelEfficiency?: number;
  hotelTier?: 'budget' | 'mid' | 'luxury';
  mealsPerDay?: number;
  mealRate?: number;
  includeTolls?: boolean;
} = {}): TravelCostEstimate {
  const {
    fuelEfficiency = 25,
    // mpg
    hotelTier = 'mid',
    mealsPerDay = 3,
    mealRate = 15,
    includeTolls = true
  } = options;

  // Gas calculation
  const avgGasPrice = states.length > 0 ? states.reduce((sum, state) => sum + getGasPrice(state), 0) / states.length : 3.5;
  const gallonsNeeded = distance / fuelEfficiency;
  const gasCost = gallonsNeeded * avgGasPrice;

  // Hotel calculation
  const nights = Math.max(0, days - 1); // Don't need hotel on last day
  const avgHotelRate = cities.length > 0 ? cities.reduce((sum, city) => sum + getHotelRate(city, hotelTier), 0) / cities.length : getHotelRate('', hotelTier);
  const hotelCost = nights * avgHotelRate;

  // Meals calculation
  const mealsCost = days * mealsPerDay * mealRate;

  // Tolls (rough estimate based on distance and region)
  const tollsCost = includeTolls ? Math.floor(distance / 200) * 15 : 0;

  // Parking (estimate $20 per show)
  const parkingCost = days * 20;

  // Misc (10% buffer)
  const subtotal = gasCost + hotelCost + mealsCost + tollsCost + parkingCost;
  const miscCost = subtotal * 0.1;
  return {
    distance,
    fuelEfficiency,
    gasPrice: avgGasPrice,
    gasCost: Math.round(gasCost),
    nights,
    hotelRate: avgHotelRate,
    hotelCost: Math.round(hotelCost),
    days,
    mealsPerDay,
    mealRate,
    mealsCost: Math.round(mealsCost),
    tollsCost: Math.round(tollsCost),
    parkingCost: Math.round(parkingCost),
    miscCost: Math.round(miscCost),
    totalCost: Math.round(subtotal + miscCost)
  };
}
export function calculateDistanceCost(distance: number, state: string, fuelEfficiency: number = 25): number {
  const gasPrice = getGasPrice(state);
  const gallonsNeeded = distance / fuelEfficiency;
  return Math.round(gallonsNeeded * gasPrice);
}