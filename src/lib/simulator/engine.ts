// Pre-Construction Simulator — pure cost engine.
// No React, no DOM, no side effects. Safe to unit-test and call from any environment.
// All calculations derived from values in ./config.ts.

import {
  BOQ_STAGES,
  CURRENCIES,
  FINISH_LEVELS,
  PRELIMS,
  BoqStage,
  CurrencyCode,
  FinishLevelId,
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
  const rate = typeof overrideRate === 'number' && overrideRate > 0 ? overrideRate : currency.ghsPerUnit;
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
