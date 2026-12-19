import { calculateStorage, defaultCalculation, formatGel, type CalculationInput } from "./pricing";
import type { Locale } from "./locales";
import { content } from "../content/site";
import { ticketCopy } from "../content/ticket";

/** How a storage page counts what the visitor stores. One unit takes `palletsPerUnit` pallet spaces. */
export interface CalculatorMode {
  palletsPerUnit: number;
  defaultUnits: number;
  /** Receiving, dispatch, wrapping and picking options; only for goods counted in pallets. */
  handling: boolean;
  unitLabel?: Record<Locale, string>;
}

export const palletMode = (defaultUnits = defaultCalculation.pallets): CalculatorMode => ({
  palletsPerUnit: 1, defaultUnits, handling: true,
});

export function initialCalculation(mode: CalculatorMode): CalculationInput {
  const pallets = mode.defaultUnits * mode.palletsPerUnit;
  return mode.handling
    ? { ...defaultCalculation, pallets }
    : { pallets, months: 1, inbound: false, outbound: false, stretchPallets: 0, boxes: 0 };
}

export function unitLabel(mode: CalculatorMode, locale: Locale): string {
  return mode.unitLabel?.[locale] ?? content[locale].calculator.pallets;
}

/** Initial quote handed to the lead form; the calculator script keeps it in sync. */
export function initialQuote(locale: Locale, mode: CalculatorMode) {
  const site = content[locale];
  const copy = ticketCopy[locale];
  const input = initialCalculation(mode);
  const total = calculateStorage(input);
  return {
    estimate: total,
    pallets: input.pallets,
    payload: JSON.stringify(input),
    label: copy.quoteSummary,
    summary: `${unitLabel(mode, locale)}: ${mode.defaultUnits} · ${site.calculator.months}: ${input.months} · ${formatGel(total, locale)} GEL`,
    edit: copy.edit,
    more: copy.more,
    invalid: copy.invalid,
  };
}
