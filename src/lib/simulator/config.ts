// Pre-Construction Simulator — tunable configuration.
// Every editable value lives here; no other file in this feature should hard-code these.
// Replace each default with JCL's confirmed 2026 figures when available.

export type FinishLevelId = 'basic' | 'standard' | 'luxury';
export type BuildingTypeId =
  | 'house-2bed'
  | 'house-3bed'
  | 'house-4bed'
  | 'villa-luxury'
  | 'two-storey'
  | 'warehouse'
  | 'custom';
export type CurrencyCode = 'GHS' | 'USD' | 'GBP' | 'EUR';

export interface FinishLevel {
  id: FinishLevelId;
  label: string;
  description: string;
  rateLowGhsPerSqm: number;
  rateHighGhsPerSqm: number;
}

export interface BuildingType {
  id: BuildingTypeId;
  label: string;
  description: string;
  defaultAreaSqm: number;
  isCustom?: boolean;
}

export interface Currency {
  code: CurrencyCode;
  label: string;
  symbol: string;
  ghsPerUnit: number;
}

export interface BoqStage {
  id: string;
  label: string;
  percentOfConstruction: number;
}

export interface Prelim {
  lowRatio: number;
  highRatio: number;
}

// Construction-only rates in GHS per square metre, 2026 Greater Accra benchmarks.
export const FINISH_LEVELS: FinishLevel[] = [
  { id: 'basic', label: 'Basic shell', description: 'Structural completion with standard local finishes.', rateLowGhsPerSqm: 3000, rateHighGhsPerSqm: 4200 }, // editable default
  { id: 'standard', label: 'Standard', description: 'Mid-market finishes typical of modern Accra residential builds.', rateLowGhsPerSqm: 4200, rateHighGhsPerSqm: 5500 }, // editable default
  { id: 'luxury', label: 'Luxury', description: 'Premium finishes, imported fittings, bespoke joinery.', rateLowGhsPerSqm: 7500, rateHighGhsPerSqm: 11000 }, // editable default
];

// Preliminaries uplift on top of construction: drawings, permits, professional fees, site security, utilities.
export const PRELIMS: Prelim = {
  lowRatio: 0.15, // 15% low — editable default
  highRatio: 0.20, // 20% high — editable default
};

// Building types, each with a default floor area preset in square metres.
export const BUILDING_TYPES: BuildingType[] = [
  { id: 'house-2bed', label: '2-bedroom house', description: 'Compact single-level dwelling.', defaultAreaSqm: 90 }, // editable default
  { id: 'house-3bed', label: '3-bedroom house', description: 'Typical family residence.', defaultAreaSqm: 130 }, // editable default
  { id: 'house-4bed', label: '4-bedroom house', description: 'Larger family residence.', defaultAreaSqm: 180 }, // editable default
  { id: 'villa-luxury', label: 'Luxury villa', description: 'High-end standalone residence.', defaultAreaSqm: 320 }, // editable default
  { id: 'two-storey', label: '2-storey building', description: 'Two-level residential or small commercial.', defaultAreaSqm: 280 }, // editable default
  { id: 'warehouse', label: 'Warehouse / commercial', description: 'Single-storey commercial or light-industrial shell.', defaultAreaSqm: 500 }, // editable default
  { id: 'custom', label: 'Custom', description: 'Enter your own floor area.', defaultAreaSqm: 150, isCustom: true }, // editable default starting value
];

// Mini-BOQ stages as a percentage of construction-only cost. Must sum to 100.
export const BOQ_STAGES: BoqStage[] = [
  { id: 'surveying', label: 'Land Surveying & Drawings', percentOfConstruction: 6 }, // editable default
  { id: 'foundation', label: 'Foundation', percentOfConstruction: 24 }, // editable default
  { id: 'blockwork-roofing', label: 'Blockwork & Roofing', percentOfConstruction: 30 }, // editable default
  { id: 'plumbing-electrical', label: 'Plumbing & Electrical', percentOfConstruction: 15 }, // editable default
  { id: 'finishing', label: 'Finishing', percentOfConstruction: 25 }, // editable default
];

// Currency defaults as GHS per 1 unit of the currency. Editable in the UI.
export const CURRENCIES: Currency[] = [
  { code: 'GHS', label: 'Ghana Cedi', symbol: 'GH₵', ghsPerUnit: 1 }, // base rate
  { code: 'USD', label: 'US Dollar', symbol: '$', ghsPerUnit: 11 }, // editable default — swap for the live rate
  { code: 'GBP', label: 'Pound Sterling', symbol: '£', ghsPerUnit: 14 }, // editable default
  { code: 'EUR', label: 'Euro', symbol: '€', ghsPerUnit: 12 }, // editable default
];

// Greater Accra areas offered for context only; selection must NOT change the estimate.
export const ACCRA_AREAS: readonly string[] = [
  'Bortianor / Weija-Gbawe',
  'East Legon',
  'Spintex',
  'Tema',
  'Kasoa',
  'Oyarifa',
  'Other',
];

export const DEFAULTS = {
  buildingTypeId: 'house-3bed' as BuildingTypeId,
  finishLevelId: 'standard' as FinishLevelId,
  currencyCode: 'GHS' as CurrencyCode,
  accraArea: 'Bortianor / Weija-Gbawe',
};
