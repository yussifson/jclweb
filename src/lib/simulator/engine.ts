// Pre-Construction Simulator — pure cost engine.
// No React, no DOM, no side effects. Safe to unit-test and call from any environment.
// All calculations derived from values in ./config.ts.

import {
  BOQ_STAGES,
  BUILDING_TYPES,
  CURRENCIES,
  FINISH_LEVELS,
  PAYMENT_PACKAGES,
  PRELIMS,
  BoqStage,
  BuildingTypeId,
  CurrencyCode,
  FinishLevelId,
  PaymentPackageId,
} from './config';

export interface CostInputs {
  areaSqm: number;
  finishLevelId: FinishLevelId;
  currencyCode: CurrencyCode;
  currencyRateGhsPerUnit?: number;
}

export interface Range {
  low: number;
  high: number;
}

export interface BoqLine {
  stage: BoqStage;
  amount: number;
  amountGhs: number;
}

export interface CostResult {
  constructionGhs: Range;
  totalGhs: Range;
  constructionDisplay: Range;
  totalDisplay: Range;
  midpointConstructionGhs: number;
  midpointConstructionDisplay: number;
  boq: BoqLine[];
  currencyCode: CurrencyCode;
  currencySymbol: string;
  currencyRateGhsPerUnit: number;
}

function resolveFinishLevel(id: FinishLevelId) {
  const level = FINISH_LEVELS.find(l => l.id === id);
  if (!level) throw new Error('Unknown finish level: ' + id);
  return level;
}

function resolveCurrency(code: CurrencyCode, overrideRate?: number) {
  const currency = CURRENCIES.find(c => c.code === code);
  if (!currency) throw new Error('Unknown currency: ' + code);
  const rate = code === 'GHS' ? 1 : overrideRate;
  if (!rate || !Number.isFinite(rate) || rate < 0.0001) throw new Error('Missing or invalid exchange rate');
  return { code: currency.code, symbol: currency.symbol, ghsPerUnit: rate };
}

export function computeConstructionGhs(areaSqm: number, finishLevelId: FinishLevelId): Range {
  const level = resolveFinishLevel(finishLevelId);
  const safeArea = Math.max(0, areaSqm);
  return {
    low: safeArea * level.rateLowGhsPerSqm,
    high: safeArea * level.rateHighGhsPerSqm,
  };
}

export function applyPrelims(construction: Range): Range {
  return {
    low: construction.low * (1 + PRELIMS.lowRatio),
    high: construction.high * (1 + PRELIMS.highRatio),
  };
}

export function convertFromGhs(amountGhs: number, ghsPerUnit: number): number {
  if (ghsPerUnit <= 0) return 0;
  return amountGhs / ghsPerUnit;
}

export function computeCost(inputs: CostInputs): CostResult {
  const currency = resolveCurrency(inputs.currencyCode, inputs.currencyRateGhsPerUnit);
  const constructionGhs = computeConstructionGhs(inputs.areaSqm, inputs.finishLevelId);
  const totalGhs = applyPrelims(constructionGhs);
  const midpointConstructionGhs = (constructionGhs.low + constructionGhs.high) / 2;
  const toDisplay = (ghs: number) => convertFromGhs(ghs, currency.ghsPerUnit);

  const constructionDisplay: Range = {
    low: toDisplay(constructionGhs.low),
    high: toDisplay(constructionGhs.high),
  };
  const totalDisplay: Range = {
    low: toDisplay(totalGhs.low),
    high: toDisplay(totalGhs.high),
  };

  const boq: BoqLine[] = BOQ_STAGES.map(stage => {
    const amountGhs = midpointConstructionGhs * (stage.percentOfConstruction / 100);
    return {
      stage,
      amountGhs,
      amount: toDisplay(amountGhs),
    };
  });

  return {
    constructionGhs,
    totalGhs,
    constructionDisplay,
    totalDisplay,
    midpointConstructionGhs,
    midpointConstructionDisplay: toDisplay(midpointConstructionGhs),
    boq,
    currencyCode: currency.code,
    currencySymbol: currency.symbol,
    currencyRateGhsPerUnit: currency.ghsPerUnit,
  };
}

export function formatMoney(value: number, symbol: string): string {
  const rounded = Math.round(value);
  return symbol + ' ' + rounded.toLocaleString('en-GH');
}

// Duration: for a custom building type, return the duration of whichever non-custom
// type has its defaultAreaSqm closest to the requested area.
export function getDurationMonths(buildingTypeId: BuildingTypeId, areaSqm: number): Range {
  const requested = BUILDING_TYPES.find(b => b.id === buildingTypeId);
  if (!requested) throw new Error('Unknown building type: ' + buildingTypeId);
  if (!requested.isCustom) {
    return { low: requested.durationMonthsLow, high: requested.durationMonthsHigh };
  }
  const candidates = BUILDING_TYPES.filter(b => !b.isCustom);
  if (candidates.length === 0) {
    return { low: requested.durationMonthsLow, high: requested.durationMonthsHigh };
  }
  let nearest = candidates[0];
  let nearestDelta = Math.abs(nearest.defaultAreaSqm - areaSqm);
  for (const b of candidates) {
    const delta = Math.abs(b.defaultAreaSqm - areaSqm);
    if (delta < nearestDelta) {
      nearest = b;
      nearestDelta = delta;
    }
  }
  return { low: nearest.durationMonthsLow, high: nearest.durationMonthsHigh };
}

// Payment schedule.
// Pay as you go: each BOQ stage's share (of construction) interpreted as its share
//   of the total, since the five stage percentages sum to 100.
// Split 40/60: an upfront line equal to upfrontRatio x total, then the remaining
//   (1 - upfrontRatio) spread across the stages in proportion to their percentages.
// Full payment: a single up-front line equal to the total.
export type PaymentLineKind = 'upfront' | 'stage' | 'full';

export interface PaymentLine {
  id: string;
  label: string;
  note?: string;
  kind: PaymentLineKind;
  shareOfTotal: number; // 0..1
  amountDisplay: Range;
  amountGhs: Range;
}

export interface PaymentScheduleInputs {
  packageId: PaymentPackageId;
  totalDisplay: Range;
  totalGhs: Range;
}

export function computePaymentSchedule(inputs: PaymentScheduleInputs): PaymentLine[] {
  const pkg = PAYMENT_PACKAGES.find(p => p.id === inputs.packageId);
  if (!pkg) throw new Error('Unknown payment package: ' + inputs.packageId);
  const lines: PaymentLine[] = [];
  const share = (ratio: number): Range => ({
    low: inputs.totalDisplay.low * ratio,
    high: inputs.totalDisplay.high * ratio,
  });
  const shareGhs = (ratio: number): Range => ({
    low: inputs.totalGhs.low * ratio,
    high: inputs.totalGhs.high * ratio,
  });

  if (pkg.id === 'full-payment') {
    lines.push({
      id: 'full',
      label: 'One payment up front',
      note: 'Paid against the agreed scope and quotation.',
      kind: 'full',
      shareOfTotal: 1,
      amountDisplay: share(1),
      amountGhs: shareGhs(1),
    });
    return lines;
  }

  if (pkg.upfrontRatio > 0) {
    lines.push({
      id: 'upfront',
      label: 'At commencement',
      note: Math.round(pkg.upfrontRatio * 100) + '% of the total.',
      kind: 'upfront',
      shareOfTotal: pkg.upfrontRatio,
      amountDisplay: share(pkg.upfrontRatio),
      amountGhs: shareGhs(pkg.upfrontRatio),
    });
  }

  const remaining = 1 - pkg.upfrontRatio;
  const stagePctSum = BOQ_STAGES.reduce((sum, s) => sum + s.percentOfConstruction, 0) || 100;
  for (const stage of BOQ_STAGES) {
    const stageShareOfRemaining = stage.percentOfConstruction / stagePctSum;
    const ratio = remaining * stageShareOfRemaining;
    lines.push({
      id: 'stage-' + stage.id,
      label: stage.label,
      note: 'Released on verification of this stage.',
      kind: 'stage',
      shareOfTotal: ratio,
      amountDisplay: share(ratio),
      amountGhs: shareGhs(ratio),
    });
  }
  return lines;
}

// Shared summary used by both the WhatsApp and email hand-offs.
export interface SendSummaryInputs {
  buildingTypeLabel: string;
  areaSqm: number;
  finishLevelLabel: string;
  accraArea: string;
  currencyCode: CurrencyCode;
  currencySymbol: string;
  totalDisplay: Range;
  totalGhs: Range;
  durationMonths: Range;
  paymentPackageLabel: string;
}

export function buildSendMessage(input: SendSummaryInputs): string {
  const ghsSymbol = CURRENCIES[0].symbol;
  const line = (k: string, v: string) => k + ': ' + v;
  const money = (r: Range, sym: string) => formatMoney(r.low, sym) + ' – ' + formatMoney(r.high, sym);
  const lines = [
    'Hello JCL team,',
    '',
    'I used the simulator on the JCL Royal Group website to estimate a project. Here is my plan:',
    '',
    line('Building type', input.buildingTypeLabel),
    line('Floor area', input.areaSqm + ' m²'),
    line('Finish level', input.finishLevelLabel),
    line('Area in Greater Accra', input.accraArea),
    line('Payment package', input.paymentPackageLabel),
    '',
    line('Estimated total cost (' + input.currencyCode + ')', money(input.totalDisplay, input.currencySymbol)),
  ];
  if (input.currencyCode !== 'GHS') {
    lines.push(line('Equivalent in GHS', money(input.totalGhs, ghsSymbol)));
  }
  lines.push(line('Estimated duration', input.durationMonths.low + '–' + input.durationMonths.high + ' months'));
  lines.push('');
  lines.push('I used the 2026 Greater Accra construction rates for early budgeting. I understand this is a planning estimate and actual costs may vary. Could we discuss a site assessment and a detailed Bill of Quantities?');
  lines.push('');
  lines.push('Thank you.');
  return lines.join('\n');
}
