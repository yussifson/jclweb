'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { clsx } from 'clsx';
import { Building2, SlidersHorizontal, MapPin, Coins, Info, Clock, Receipt, MessageCircle, Mail } from 'lucide-react';
import {
  ACCRA_AREAS,
  BUILDING_TYPES,
  CURRENCIES,
  DEFAULTS,
  FINISH_LEVELS,
  PAYMENT_PACKAGES,
  PRELIMS,
  BuildingTypeId,
  CurrencyCode,
  FinishLevelId,
  PaymentPackageId,
} from '@/lib/simulator/config';
import {
  buildSendMessage,
  computeCost,
  computePaymentSchedule,
  formatMoney,
  getDurationMonths,
} from '@/lib/simulator/engine';
import { COMPANY_INFO } from '@/data/mockData';

const GHS_SYMBOL = CURRENCIES[0].symbol;

function findBuildingType(id: BuildingTypeId) {
  const type = BUILDING_TYPES.find(b => b.id === id);
  if (!type) throw new Error('Unknown building type: ' + id);
  return type;
}

type DailyRates = {
  source: string;
  rates: Record<Exclude<CurrencyCode, 'GHS'>, {
    rate: number; date: string; change: number | null; previousDate?: string;
  }>;
};

function displayDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export default function Simulator() {
  const [buildingTypeId, setBuildingTypeId] = useState<BuildingTypeId>(DEFAULTS.buildingTypeId);
  const buildingType = findBuildingType(buildingTypeId);
  const [areaInput, setAreaInput] = useState(String(buildingType.defaultAreaSqm));
  const areaSqm = Number(areaInput);
  const areaValid = Number.isInteger(areaSqm) && areaSqm >= 10 && areaSqm <= 5000;
  const [finishLevelId, setFinishLevelId] = useState<FinishLevelId>(DEFAULTS.finishLevelId);
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>(DEFAULTS.currencyCode);
  const [daily, setDaily] = useState<DailyRates | null>(null);
  const [failed, setFailed] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [manual, setManual] = useState<Partial<Record<CurrencyCode, string>>>({});
  const foreign = currencyCode !== 'GHS';
  useEffect(() => {
    if (!foreign) return;
    const controller = new AbortController();
    async function update() {
      try {
        const response = await fetch('/api/exchange-rates', { signal: controller.signal });
        if (!response.ok) throw new Error('No conversion available');
        const data: DailyRates = await response.json();
        if (!controller.signal.aborted) {
          setDaily(data);
          setFailed(false);
        }
      } catch {
        if (!controller.signal.aborted) {
          setDaily(null);
          setFailed(true);
        }
      }
    }
    update();
    const timer = window.setInterval(update, 3600000);
    return () => { controller.abort(); window.clearInterval(timer); };
  }, [foreign, refresh]);
  const quote = currencyCode === 'GHS' ? undefined : daily?.rates[currencyCode];
  const custom = manual[currencyCode] !== undefined;
  const rateInput = currencyCode === 'GHS' ? '1' : manual[currencyCode] ?? (quote ? String(quote.rate) : '');
  const currencyRate = Number(rateInput);
  const rateValid = Number.isFinite(currencyRate) && currencyRate >= 0.0001;
  const [accraArea, setAccraArea] = useState<string>(DEFAULTS.accraArea);
  const [paymentPackageId, setPaymentPackageId] = useState<PaymentPackageId>(DEFAULTS.paymentPackageId);

  function pickBuildingType(id: BuildingTypeId) {
    setBuildingTypeId(id);
    setAreaInput(String(findBuildingType(id).defaultAreaSqm));
  }

  const result = useMemo(
    () => computeCost({ areaSqm, finishLevelId, currencyCode: rateValid ? currencyCode : 'GHS', currencyRateGhsPerUnit: currencyRate }),
    [areaSqm, finishLevelId, currencyCode, currencyRate, rateValid],
  );

  const duration = useMemo(
    () => getDurationMonths(buildingTypeId, areaSqm),
    [buildingTypeId, areaSqm],
  );

  const paymentPackage = PAYMENT_PACKAGES.find(p => p.id === paymentPackageId)!;
  const paymentSchedule = useMemo(
    () => computePaymentSchedule({
      packageId: paymentPackageId,
      totalDisplay: result.totalDisplay,
      totalGhs: result.totalGhs,
    }),
    [paymentPackageId, result.totalDisplay, result.totalGhs],
  );

  const finishLevel = FINISH_LEVELS.find(l => l.id === finishLevelId)!;
  const sendMessage = useMemo(
    () => buildSendMessage({
      buildingTypeLabel: buildingType.label,
      areaSqm,
      finishLevelLabel: finishLevel.label,
      accraArea,
      currencyCode: result.currencyCode,
      currencySymbol: result.currencySymbol,
      totalDisplay: result.totalDisplay,
      totalGhs: result.totalGhs,
      durationMonths: duration,
      paymentPackageLabel: paymentPackage.label,
    }),
    [buildingType.label, areaSqm, finishLevel.label, accraArea, result, duration, paymentPackage.label],
  );

  const whatsappHref = 'https://wa.me/' + COMPANY_INFO.phones[0].clean.replace('+', '') + '?text=' + encodeURIComponent(sendMessage);
  const mailHref = 'mailto:' + COMPANY_INFO.email + '?subject=' + encodeURIComponent('Project plan from the JCL simulator') + '&body=' + encodeURIComponent(sendMessage);

  const maxBoqAmount = Math.max(1, ...result.boq.map(line => line.amount));
  const prelimsLowDisplay = result.totalDisplay.low - result.constructionDisplay.low;
  const prelimsHighDisplay = result.totalDisplay.high - result.constructionDisplay.high;
  const prelimsLowPct = Math.round(PRELIMS.lowRatio * 100);
  const prelimsHighPct = Math.round(PRELIMS.highRatio * 100);

  const sectionHeading = 'flex items-center gap-2 text-brand-blueDeep text-sm font-semibold uppercase tracking-[0.12em] mb-4';
  const card = 'rounded-2xl border border-brand-blueLight bg-white p-6 sm:p-8 shadow-card';
  const chipBase = 'inline-flex items-center justify-center rounded-pill border border-brand-blueLight bg-white px-4 py-2 text-sm font-medium text-brand-blueDark transition hover:border-brand-blue hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2';
  const currencyChip = 'inline-flex min-h-[44px] items-center justify-center rounded-pill border text-sm font-semibold focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2';
  const tileBase = 'flex flex-col items-start rounded-xl border border-brand-blueLight bg-white px-4 py-3 text-left transition hover:border-brand-blue hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2';
  const tileActive = 'border-brand-blueDeep bg-brand-blueLight shadow-card';
  const input = 'w-full rounded-lg border border-brand-blueLight bg-white px-4 py-3 text-base text-brand-blueDeep placeholder:text-brand-muted focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/30';

  return (
    <div className="grid gap-10 pb-24 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <form className="space-y-8" onSubmit={e => e.preventDefault()} aria-label="Pre-construction cost inputs">
        <fieldset className={card}>
          <legend className={sectionHeading}>
            <Building2 size={16} aria-hidden="true" /> Building type
          </legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {BUILDING_TYPES.map(type => (
              <button
                key={type.id}
                type="button"
                aria-pressed={buildingTypeId === type.id}
                onClick={() => pickBuildingType(type.id)}
                className={clsx(tileBase, buildingTypeId === type.id && tileActive)}
              >
                <span className="text-sm font-semibold text-brand-blueDeep">{type.label}</span>
                {type.isCustom
                  ? <span className="mt-1 text-xs text-brand-muted">Enter your own area</span>
                  : <span className="mt-1 text-xs text-brand-muted">{type.defaultAreaSqm} m&sup2; preset</span>}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className={card}>
          <legend className={sectionHeading}>
            <SlidersHorizontal size={16} aria-hidden="true" /> Floor area
          </legend>
          <div className="flex flex-wrap items-center gap-3">
            {!buildingType.isCustom && (
              <button
                type="button"
                onClick={() => setAreaInput(String(buildingType.defaultAreaSqm))}
                className={chipBase}
                aria-label={'Reset area to preset of ' + buildingType.defaultAreaSqm + ' square metres'}
              >
                Use preset {buildingType.defaultAreaSqm} m&sup2;
              </button>
            )}
            <label className="flex-1 min-w-[180px]">
              <span className="sr-only">Floor area in square metres</span>
              <div className="relative">
                <input
                  type="number"
                  inputMode="numeric"
                  min={10}
                  max={5000}
                  value={areaInput}
                  required
                  aria-invalid={!areaValid}
                  onChange={e => setAreaInput(e.target.value)}
                  className={clsx(input, 'pr-16')}
                  aria-describedby={areaValid ? 'simulator-area-unit' : 'area-error'}
                />
                <span id="simulator-area-unit" className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-brand-muted">
                  m&sup2;
                </span>
              </div>
            </label>
          </div>
          {!areaValid && <p id="area-error" role="alert">Enter a whole number from 10 to 5,000 square metres.</p>}
        </fieldset>

        <fieldset className={card}>
          <legend className={sectionHeading}>
            <SlidersHorizontal size={16} aria-hidden="true" /> Finish level
          </legend>
          <div className="space-y-3">
            {FINISH_LEVELS.map(level => {
              const isActive = finishLevelId === level.id;
              return (
                <label
                  key={level.id}
                  className={clsx(
                    'block cursor-pointer rounded-xl border px-4 py-4 transition focus-within:ring-2 focus-within:ring-blue-700 focus-within:ring-offset-2',
                    isActive
                      ? 'border-brand-blueDeep bg-brand-blueLight'
                      : 'border-brand-blueLight bg-white hover:border-brand-blue',
                  )}
                >
                  <input
                    type="radio"
                    name="finish-level"
                    value={level.id}
                    checked={isActive}
                    onChange={() => setFinishLevelId(level.id)}
                    className="sr-only"
                  />
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="block text-base font-semibold text-brand-blueDeep">{level.label}</span>
                      <span className="mt-1 block text-sm text-brand-muted">{level.description}</span>
                    </div>
                    <span className="whitespace-nowrap text-sm font-medium text-brand-blueDark">
                      {GHS_SYMBOL} {level.rateLowGhsPerSqm.toLocaleString()}&ndash;{level.rateHighGhsPerSqm.toLocaleString()} / m&sup2;
                    </span>
                  </div>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className={card}>
          <legend className={sectionHeading}>
            <MapPin size={16} aria-hidden="true" /> Area in Greater Accra
          </legend>
          <p className="mb-3 text-xs text-brand-muted">For context only. The location does not change the estimate.</p>
          <label className="block">
            <span className="sr-only">Pick an area in Greater Accra</span>
            <select
              value={accraArea}
              onChange={e => setAccraArea(e.target.value)}
              className={input}
            >
              {ACCRA_AREAS.map(area => <option key={area} value={area}>{area}</option>)}
            </select>
          </label>
        </fieldset>

        <fieldset className={card}>
          <legend className={sectionHeading}>
            <Coins size={16} aria-hidden="true" /> Currency
          </legend>
          <div className="mb-4 grid grid-cols-4 gap-2">
            {CURRENCIES.map(currency => (
              <button
                key={currency.code}
                type="button"
                aria-pressed={currencyCode === currency.code}
                onClick={() => setCurrencyCode(currency.code)}
                className={clsx(currencyChip, currencyCode === currency.code
                  ? 'border-brand-blueDeep bg-brand-blueDeep text-white'
                  : 'border-brand-blueLight bg-white text-brand-blueDark hover:border-brand-blue')}
              >
                {currency.code}
              </button>
            ))}
          </div>
          {currencyCode !== 'GHS' && (
            <div>
              <label htmlFor="exchange-rate" className="block mb-2 text-sm font-semibold">
                GHS per 1 {currencyCode} {custom ? '(manual)' : ''}
              </label>
              <input
                id="exchange-rate"
                type="number"
                inputMode="decimal"
                min={0.0001}
                step="any"
                required
                aria-invalid={custom && !rateValid}
                aria-describedby="rate-note"
                value={rateInput}
                onChange={e => setManual({ ...manual, [currencyCode]: e.target.value })}
                className={clsx(input, 'max-w-[220px]')}
                aria-label={'Exchange rate: GHS per 1 ' + currencyCode}
              />
              <div id="rate-note" role="status" className="mt-2 text-sm leading-relaxed text-brand-slate">
                {custom && !rateValid && <div>Enter a rate of at least 0.0001.</div>}
                {quote ? (
                  <>
                    <div>{daily?.source} &middot; {displayDate(quote.date)} &middot; 1 {currencyCode} = GHS {quote.rate}</div>
                    {quote.change !== null && quote.previousDate && (
                      <div>{quote.change === 0 ? 'Unchanged' : (quote.change > 0 ? 'Up ' : 'Down ') + Math.abs(quote.change).toFixed(2) + '%'} since {displayDate(quote.previousDate)}</div>
                    )}
                    {custom ? (
                      <button type="button" className="underline text-brand-blueDark" onClick={() => setManual({ ...manual, [currencyCode]: undefined })}>Use daily rate</button>
                    ) : <div>Daily reference rate. You can enter your bank's rate instead.</div>}
                  </>
                ) : failed ? (
                  <>Daily rate unavailable. Enter your own rate or <button type="button" className="underline" onClick={() => { setFailed(false); setRefresh(n => n + 1); }}>try again</button>.</>
                ) : 'Checking the daily rate...'}
              </div>
            </div>
          )}
        </fieldset>

        <fieldset className={card}>
          <legend className={sectionHeading}>
            <Receipt size={16} aria-hidden="true" /> Payment package
          </legend>
          <div className="space-y-3">
            {PAYMENT_PACKAGES.map(pkg => {
              const isActive = paymentPackageId === pkg.id;
              return (
                <label
                  key={pkg.id}
                  className={clsx(
                    'block cursor-pointer rounded-xl border px-4 py-4 transition focus-within:ring-2 focus-within:ring-blue-700 focus-within:ring-offset-2',
                    isActive
                      ? 'border-brand-blueDeep bg-brand-blueLight'
                      : 'border-brand-blueLight bg-white hover:border-brand-blue',
                  )}
                >
                  <input
                    type="radio"
                    name="payment-package"
                    value={pkg.id}
                    checked={isActive}
                    onChange={() => setPaymentPackageId(pkg.id)}
                    className="sr-only"
                  />
                  <span className="block text-base font-semibold text-brand-blueDeep">{pkg.label}</span>
                  <span className="mt-1 block text-sm text-brand-muted">{pkg.summary}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </form>

      {!areaValid || !rateValid ? (
        <p role="status" className={card}>{!areaValid ? 'Check your floor area to see the estimate.' : !custom && !failed ? 'Checking the daily exchange rate...' : 'Enter a valid exchange rate or select GHS to see your estimate.'}</p>
      ) : (
      <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start" aria-label="Estimated cost output">
        <div className="rounded-2xl border border-brand-blueDeep/15 bg-brand-blueDeep p-7 text-white shadow-modal sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-blueLight/80">
            Estimated total cost range
          </p>
          <p role="status" aria-atomic="true" className="mt-3 break-words text-3xl font-semibold leading-tight sm:text-4xl md:text-[2.75rem]">
            {formatMoney(result.totalDisplay.low, result.currencySymbol)}
            <span className="mx-2 text-brand-blueLight/70">&ndash;</span>
            {formatMoney(result.totalDisplay.high, result.currencySymbol)}
          </p>
          <p className="mt-3 text-sm text-white">
            Based on 2026 construction rates in Greater Accra, Ghana. Use this range for planning only. It is not a formal quote.
          </p>
          {result.currencyCode !== 'GHS' && (
            <p className="mt-2 text-sm text-brand-blueLight/85">
              Equivalent: {formatMoney(result.totalGhs.low, GHS_SYMBOL)} &ndash; {formatMoney(result.totalGhs.high, GHS_SYMBOL)}
            </p>
          )}
          <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-brand-blueLight/70">Construction</dt>
              <dd className="font-medium">
                {formatMoney(result.constructionDisplay.low, result.currencySymbol)} &ndash; {formatMoney(result.constructionDisplay.high, result.currencySymbol)}
              </dd>
            </div>
            <div>
              <dt className="text-brand-blueLight/70">Preliminaries ({prelimsLowPct}&ndash;{prelimsHighPct}%)</dt>
              <dd className="font-medium">
                {formatMoney(prelimsLowDisplay, result.currencySymbol)} &ndash; {formatMoney(prelimsHighDisplay, result.currencySymbol)}
              </dd>
            </div>
          </dl>
        </div>

        <div className={card}>
          <p className={sectionHeading}>
            <Clock size={16} aria-hidden="true" /> Estimated duration
          </p>
          <p className="text-3xl font-semibold leading-tight text-brand-blueDeep sm:text-4xl">
            {duration.low}&ndash;{duration.high}
            <span className="ml-2 text-lg font-medium text-brand-blueDark">months</span>
          </p>
          <p className="mt-2 text-sm text-brand-muted">
            Typical on-site build window for a {buildingType.label.toLowerCase()} at this scale.
            {buildingType.isCustom && ' Based on the nearest preset by area.'}
          </p>
        </div>

        <div className={card}>
          <p className={sectionHeading}>Estimated construction breakdown</p>
          <p className="mb-5 text-sm text-brand-muted">These examples use the midpoint of your estimated construction range. Each stage may cost more or less.</p>
          <ul className="space-y-4">
            {result.boq.map(line => {
              const widthPct = Math.max(2, Math.round((line.amount / maxBoqAmount) * 100));
              return (
                <li key={line.stage.id}>
                  <div className="mb-1 flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-brand-blueDeep">{line.stage.label}</span>
                    <span className="text-sm font-semibold text-brand-blueDark">
                      {formatMoney(line.amount, result.currencySymbol)}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-brand-blueLight" role="presentation">
                    <div
                      className="h-full rounded-full bg-[var(--brand-accent,#0466c8)]"
                      style={{ width: widthPct + '%' }}
                    />
                  </div>
                  <span className="mt-1 block text-xs text-brand-muted">
                    {line.stage.percentOfConstruction}% of construction (midpoint)
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={card}>
          <p className={sectionHeading}>
            <Receipt size={16} aria-hidden="true" /> Illustrative payment schedule
          </p>
          <p className="mb-5 text-sm text-brand-muted">
            Based on <span className="font-medium text-brand-blueDeep">{paymentPackage.label}</span>. Confirm your deposit and payment milestones with JCL before committing.
          </p>
          <ol className="space-y-3">
            {paymentSchedule.map((line, index) => (
              <li
                key={line.id}
                className="rounded-xl border border-brand-blueLight bg-brand-surface px-4 py-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <span className="block text-sm font-semibold text-brand-blueDeep">
                      {String(index + 1).padStart(2, '0')} / {line.label}
                    </span>
                    {line.note && <span className="mt-1 block text-xs text-brand-muted">{line.note}</span>}
                  </div>
                  <span className="text-right text-sm font-semibold text-brand-blueDark">
                    {formatMoney(line.amountDisplay.low, result.currencySymbol)}
                    <span className="mx-1 text-brand-muted">&ndash;</span>
                    {formatMoney(line.amountDisplay.high, result.currencySymbol)}
                    <span className="mt-1 block text-xs font-normal text-brand-muted">
                      {Math.round(line.shareOfTotal * 100)}% of total
                    </span>
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-brand-blueLight bg-brand-surface p-6 text-sm leading-relaxed text-brand-slate">
          <p className="mb-3 flex items-center gap-2 font-semibold text-brand-blueDeep">
            <Info size={16} aria-hidden="true" /> How to use your estimate
          </p>
          <p>
            The estimate includes a {prelimsLowPct}&ndash;{prelimsHighPct}% allowance for drawings, permits, professional fees, site security and utilities. Site conditions, material prices and design choices can change the cost. For a project-specific quote, ask JCL about a site assessment and a detailed Bill of Quantities.
          </p>
          <p className="mt-3">Opening a draft shares your estimate with the selected app. Send it if you want JCL to follow up. <Link href="/privacy#enquiries">Privacy policy</Link></p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="button inline-flex items-center gap-2"
              aria-label="Send plan to JCL on WhatsApp"
            >
              <MessageCircle size={18} aria-hidden="true" /> Send plan on WhatsApp
            </a>
            <a
              href={mailHref}
              className="button button-light inline-flex items-center gap-2"
              aria-label="Send plan to JCL by email"
            >
              <Mail size={18} aria-hidden="true" /> Send plan by email
            </a>
            <Link href="/services" className="text-link">See our construction services</Link>
          </div>
          <p className="mt-3 text-xs text-brand-muted">
            Both options open a pre-filled message with your choices and the estimated range. Nothing is sent until you tap send.
          </p>
        </div>
      </aside>
      )}
    </div>
  );
}
