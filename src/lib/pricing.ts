export const prices = {
  storagePerMonth: 53,
  mechanicalHandling: 3.97,
  manualHandlingPerTonne: 26.49,
  stretchWrap: 2.32,
  boxPicking: 0.26,
} as const;

export const palletDimensionsCm = { width: 80, length: 120, height: 130 } as const;
export const maxEstimateMonths = 12;

export type CalculationInput = {
  pallets: number;
  months: number;
  inbound: boolean;
  outbound: boolean;
  stretchPallets: number;
  boxes: number;
};

export const defaultCalculation: CalculationInput = {
  pallets: 5, months: 1, inbound: true, outbound: true, stretchPallets: 0, boxes: 0,
};

export function calculateStorage(input: CalculationInput): number {
  const storage = input.pallets * input.months * prices.storagePerMonth;
  const handlingCount = Number(input.inbound) + Number(input.outbound);
  const handling = input.pallets * handlingCount * prices.mechanicalHandling;
  const stretch = input.stretchPallets * prices.stretchWrap;
  const picking = input.boxes * prices.boxPicking;
  return storage + handling + stretch + picking;
}

export function formatGel(value: number, locale: string): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
