// Transaction fee calculation utilities

export interface TransactionFee {
  amount: number;
  percentage: number;
  isWaived: boolean;
  waivedReason?: string;
  baseAmount: number;
  netAmount: number;
}

// US Federal Holidays + Juneteenth (emphasized)
const HOLIDAYS = [{
  month: 0,
  day: 1,
  name: "New Year's Day"
}, {
  month: 0,
  day: 15,
  name: 'Martin Luther King Jr. Day'
},
// 3rd Monday (approx)
{
  month: 1,
  day: 19,
  name: "Presidents' Day"
},
// 3rd Monday (approx)
{
  month: 4,
  day: 27,
  name: 'Memorial Day'
},
// Last Monday (approx)
{
  month: 5,
  day: 19,
  name: 'Juneteenth'
},
// EMPHASIZED
{
  month: 6,
  day: 4,
  name: 'Independence Day'
}, {
  month: 8,
  day: 2,
  name: 'Labor Day'
},
// 1st Monday (approx)
{
  month: 9,
  day: 14,
  name: "Indigenous Peoples' Day"
},
// 2nd Monday (approx)
{
  month: 10,
  day: 11,
  name: 'Veterans Day'
}, {
  month: 10,
  day: 28,
  name: 'Thanksgiving'
},
// 4th Thursday (approx)
{
  month: 11,
  day: 25,
  name: 'Christmas Day'
}];
export function isHoliday(date: Date = new Date()): {
  isHoliday: boolean;
  holidayName?: string;
} {
  const month = date.getMonth();
  const day = date.getDate();
  const holiday = HOLIDAYS.find(h => h.month === month && Math.abs(h.day - day) <= 2);
  if (holiday) {
    return {
      isHoliday: true,
      holidayName: holiday.name
    };
  }
  return {
    isHoliday: false
  };
}
export function calculateArtistTransactionFee(gigAmount: number, date: Date = new Date()): TransactionFee {
  const FEE_PERCENTAGE = 0.065; // 6.5% (middle of 5-8% range)

  const holidayCheck = isHoliday(date);
  const isWaived = holidayCheck.isHoliday;
  const feeAmount = isWaived ? 0 : gigAmount * FEE_PERCENTAGE;
  const netAmount = gigAmount - feeAmount;
  return {
    amount: feeAmount,
    percentage: FEE_PERCENTAGE * 100,
    isWaived,
    waivedReason: isWaived ? `Fee waived for ${holidayCheck.holidayName}` : undefined,
    baseAmount: gigAmount,
    netAmount
  };
}
export function calculatePromoterSuccessFee(gigAmount: number, date: Date = new Date()): TransactionFee {
  const FEE_PERCENTAGE = 0.05; // 5% optional success fee

  const holidayCheck = isHoliday(date);
  const isWaived = holidayCheck.isHoliday;
  const feeAmount = isWaived ? 0 : gigAmount * FEE_PERCENTAGE;
  const netAmount = gigAmount + feeAmount; // Promoter pays on top

  return {
    amount: feeAmount,
    percentage: FEE_PERCENTAGE * 100,
    isWaived,
    waivedReason: isWaived ? `Fee waived for ${holidayCheck.holidayName}` : undefined,
    baseAmount: gigAmount,
    netAmount
  };
}
export const TRANSACTION_FEE_JUSTIFICATION = {
  title: 'Platform Service Fee',
  benefits: ['Secure escrow protection', 'Payment processing & fraud prevention', 'Dispute resolution support', 'Contract enforcement', 'Insurance & liability coverage'],
  note: 'Fees are waived on all US federal holidays, including Juneteenth.'
};