'use client';

import { useMemo, useState } from 'react';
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

function findCurrency(code: CurrencyCode) {
  const currency = CURRENCIES.find(c => c.code === code);
  if (!currency) throw new Error('Unknown currency: ' + code);
  return currency;
}

export default function Simulator() {
  const [buildingTypeId, setBuildingTypeId] = useState<BuildingTypeId>(DEFAULTS.buildingTypeId);
  const buildingType = findBuildingType(buildingTypeId);
  const [areaSqm, setAreaSqm] = useState<number>(buildingType.defaultAreaSqm);
  const [finishLevelId, setFinishLevelId] = useState<FinishLevelId>(DEFAULTS.finishLevelId);
  const [currencyCode, setCurrencyCode] = useState<CurrencyCode>(DEFAULTS.currencyCode);
  const [currencyRate, setCurrencyRate] = useState<number>(findCurrency(DEFAULTS.currencyCode).ghsPerUnit);
  const [accraArea, setAccraArea] = useState<string>(DEFAULTS.accraArea);
  const [paymentPackageId, setPaymentPackageId] = useState<PaymentPackageId>(DEFAULTS.paymentPackageId);

  function pickBuildingType(id: BuildingTypeId) {
    setBuildingTypeId(id);
    setAreaSqm(findBuildingType(id).defaultAreaSqm);
  }

  function pickCurrency(code: CurrencyCode) {
    setCurrencyCode(code);
    setCurrencyRate(findCurrency(code).ghsPerUnit);
  }

  const result = useMemo(
    () => computeCost({ areaSqm, finishLevelId, currencyCode, currencyRateGhsPerUnit: currencyRate }),
    [areaSqm, finishLevelId, currencyCode, currencyRate],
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
  const chipActive = 'border-brand-blueDeep bg-brand-blueDeep text-white hover:border-brand-blueDeep hover:text-white';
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
                onClick={() => setAreaSqm(buildingType.defaultAreaSqm)}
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
                  value={areaSqm}
                  onChange={e => setAreaSqm(Math.max(0, parseInt(e.target.value, 10) || 0))}
                  className={clsx(input, 'pr-16')}
                  aria-describedby="simulator-area-unit"
                />
                <span id="simulator-area-unit" className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-brand-muted">
                  m&sup2;
                </span>
              </div>
            </label>
          </div>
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
                    'block cursor-pointer rounded-xl border px-4 py-4 transition',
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
          <p className="mb-3 text-xs text-brand-muted">For context &mdash; the location does not change the estimate.</p>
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
          <div className="mb-4 flex flex-wrap gap-2">
            {CURRENCIES.map(currency => (
              <button
                key={currency.code}
                type="button"
                aria-pressed={currencyCode === currency.code}
                onClick={() => pickCurrency(currency.code)}
                className={clsx(chipBase, currencyCode === currency.code && chipActive)}
              >
                {currency.code}
              </button>
            ))}
          </div>
          {currencyCode !== 'GHS' && (
            <label className="block">
              <span className="mb-1 block text-xs text-brand-muted">
                GHS per 1 {currencyCode} (editable)
              </span>
              <input
                type="number"
                min={0.0001}
                step={0.01}
                value={currencyRate}
                onChange={e => setCurrencyRate(Math.max(0.0001, parseFloat(e.target.value) || 0))}
                className={clsx(input, 'max-w-[220px]')}
                aria-label={'Exchange rate: GHS per 1 ' + currencyCode}
              />
            </label>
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
                    'block cursor-pointer rounded-xl border px-4 py-4 transition',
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

      <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start" aria-label="Estimated cost output">
        <div className="rounded-2xl border border-brand-blueDeep/15 bg-brand-blueDeep p-7 text-white shadow-modal sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-blueLight/80">
            Indicative total cost range
          </p>
          <p className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl md:text-[2.75rem]">
            {formatMoney(result.totalDisplay.low, result.currencySymbol)}
            <span className="mx-2 text-brand-blueLight/70">&ndash;</span>
            {formatMoney(result.totalDisplay.high, result.currencySymbol)}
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
          <p className={sectionHeading}>Mini Bill of Quantities</p>
          <p className="mb-5 text-sm text-brand-muted">Where the construction cost goes, using the midpoint rate.</p>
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
                      className="h-full rounded-full bg-[var(--brand-accent,#176b4a)]"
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
            <Receipt size={16} aria-hidden="true" /> Payment schedule
          </p>
          <p className="mb-5 text-sm text-brand-muted">
            Based on <span className="font-medium text-brand-blueDeep">{paymentPackage.label}</span>. Under the staged options, payment follows verified, completed work — never everything up front.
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
            <Info size={16} aria-hidden="true" /> This is an indicative estimate, not a quote.
          </p>
          <p>
            Figures are based on 2026 Greater Accra construction benchmarks and include a {prelimsLowPct}&ndash;{prelimsHighPct}% preliminaries uplift for drawings, permits, professional fees, site security and utilities. The exact cost for your project is confirmed by the JCL team in a Bill of Quantities after a site assessment.
          </p>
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
    </div>
  );
}
