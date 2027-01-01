'use strict';

// Portugal Real Estate Capital Gains (Mais-Valias Imobiliárias - IRS Categoria G)
// Backed by self-contained calculator-kit deterministic BigInt DAG engine (R236).
// Single source of truth: calc-descriptor.js (from tools/calculator-kit/descriptor.json).
// Based on Código do IRS (CIRS) Art. 10.º, 43.º, 44.º, 46.º, 50.º, 51.º, 68.º, 68.º-A,
// Decreto-Lei n.º 442-A/88 Art. 5.º (pre-1989 exclusion),
// Decreto-Lei n.º 57/2024 (HPP 12-month domicile & successive reinvestment),
// Portaria n.º 382/2025/1 (2025 sales) and Portaria n.º 457/2026/1 (2026 sales).
// All monetary inputs and outputs are in integer Euro cents (EUR * 100).

function resolveCalcKitDeps() {
  const g = typeof globalThis !== 'undefined' ? globalThis : {};
  if (g.CalculatorKit && g.CalculatorDescriptor) {
    return { kit: g.CalculatorKit, descriptor: g.CalculatorDescriptor };
  }
  if (typeof require === 'function' && typeof module !== 'undefined' && module.exports) {
    return {
      kit: require('./calc-kit.js'),
      descriptor: require('./calc-descriptor.js')
    };
  }
  throw new Error('calculator-kit runtime or descriptor not loaded');
}

const { kit: _kit, descriptor: _descriptor } = resolveCalcKitDeps();
const _engine = _kit.createCalculatorEngine(_descriptor);

const LAW_META = Object.freeze({
  region: _descriptor.LAW_META.region,
  taxYear: _descriptor.LAW_META.taxYear,
  effectiveFrom: _descriptor.LAW_META.effectiveFrom,
  reviewDue: _descriptor.LAW_META.reviewDue,
  authority: _descriptor.LAW_META.authority,
  officialUrl: _descriptor.LAW_META.officialUrl
});

const MAX_CENTS = 10_000_000_000_00; // €10B upper guard

function buildCoeffTable(mapX100) {
  const out = {};
  for (const [year, val] of Object.entries(mapX100)) {
    out[Number(year)] = Number(val) / 100;
  }
  return Object.freeze(out);
}

function buildBracketsTable(tiers) {
  return Object.freeze(tiers.map(t => Object.freeze({
    upToCents: t.upTo === null ? Infinity : Number(t.upTo),
    ratePct: Number(t.rateNum) / 100
  })));
}

// Derived strictly from descriptor params (no duplicated parameter tables)
const COEFFICIENTS_2025 = buildCoeffTable(_descriptor.params.pt2025.coefficientsX100);
const COEFFICIENTS_2026 = buildCoeffTable(_descriptor.params.pt2026.coefficientsX100);
const IRS_BRACKETS_2025 = buildBracketsTable(_descriptor.params.pt2025.irsBrackets);
const IRS_BRACKETS_2026 = buildBracketsTable(_descriptor.params.pt2026.irsBrackets);

const SAMPLE_STANDARD = Object.freeze({
  buyDate: '2018-05-15',
  sellDate: '2026-06-20',
  buyPriceCents: 180_000_00,
  sellPriceCents: 310_000_00,
  buyCostsCents: 7_200_00,
  sellCostsCents: 15_500_00,
  improvementCents: 8_500_00,
  regime: 'standard',
  mortgageAmortizedCents: 0,
  reinvestedCents: 0,
  hpp12MonthsMet: true,
  pre1989Exempt: true,
  otherIncomeCents: 28_000_00
});

const SAMPLE_HPP = Object.freeze({
  buyDate: '2019-03-10',
  sellDate: '2026-07-15',
  buyPriceCents: 210_000_00,
  sellPriceCents: 365_000_00,
  buyCostsCents: 8_400_00,
  sellCostsCents: 18_250_00,
  improvementCents: 6_000_00,
  regime: 'hpp',
  mortgageAmortizedCents: 95_000_00,
  reinvestedCents: 200_000_00,
  hpp12MonthsMet: true,
  pre1989Exempt: true,
  otherIncomeCents: 32_000_00
});

const EMPTY_INPUT = Object.freeze({
  buyDate: '2020-01-15',
  sellDate: '2026-06-15',
  buyPriceCents: 0,
  sellPriceCents: 0,
  buyCostsCents: 0,
  sellCostsCents: 0,
  improvementCents: 0,
  regime: 'standard',
  mortgageAmortizedCents: 0,
  reinvestedCents: 0,
  hpp12MonthsMet: true,
  pre1989Exempt: true,
  otherIncomeCents: 0
});

function parseIsoDateUtc(str) {
  if (typeof str !== 'string') return null;
  const parsed = _kit.parseStrictIsoDate(str);
  if (parsed.status !== 'ok') return null;
  const { year, month, day } = parsed.value;
  return { year, month, day, ms: Date.UTC(year, month - 1, day) };
}

function isLawReviewDue(now = new Date(), meta = LAW_META) {
  const due = parseIsoDateUtc(meta?.reviewDue);
  if (!due) return false;
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return todayUtc >= due.ms;
}

function clampCents(val, fallback = 0) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(MAX_CENTS, Math.max(0, Math.round(n)));
}

function eurosToCents(raw) {
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw)) return 0;
    return clampCents(Number(_kit.roundMajorNumberToMinorBigInt(raw, 2, 'HALF_UP')), 0);
  }
  if (typeof raw !== 'string') return 0;
  const cleaned = raw.replace(/\s+/g, '').replace(/[€]/g, '');
  if (!cleaned) return 0;
  // Support both "180.000,50" (PT) and "180000.50" / "180,000.50" (EN)
  let normalized = cleaned;
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(cleaned)) {
    normalized = cleaned.replaceAll('.', '').replace(',', '.');
  } else if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(cleaned)) {
    normalized = cleaned.replaceAll(',', '');
  } else if (cleaned.includes(',') && !cleaned.includes('.')) {
    normalized = cleaned.replace(',', '.');
  }
  const num = Number(normalized);
  if (!Number.isFinite(num) || num < 0) return 0;
  return clampCents(Number(_kit.roundMajorNumberToMinorBigInt(num, 2, 'HALF_UP')), 0);
}

function computeHoldingPeriod(buyDateStr, sellDateStr) {
  const buy = parseIsoDateUtc(buyDateStr);
  const sell = parseIsoDateUtc(sellDateStr);
  if (!buy || !sell) {
    return { valid: false, chronological: false, months: 0, yearsPart: 0, monthsPart: 0, over24Months: false };
  }
  const tenure = _kit.computeCompletedTenure(buyDateStr, sellDateStr, { feb29Policy: 'feb28' });
  if (tenure.status !== 'ok') {
    return { valid: true, chronological: false, months: 0, yearsPart: 0, monthsPart: 0, over24Months: false };
  }
  const months = Number(tenure.value.fullMonths);
  const remDays = Number(tenure.value.remDays);
  const over24Months = months > 24 || (months === 24 && remDays > 0);
  return {
    valid: true,
    chronological: true,
    months,
    yearsPart: Number(tenure.value.fullYears),
    monthsPart: Number(tenure.value.remMonths),
    over24Months
  };
}

function getMonetaryCoefficient(buyYear, sellYear, over24Months) {
  const tableYear = sellYear <= 2025 ? 2025 : 2026;
  const portaria = tableYear === 2025
    ? _descriptor.params.pt2025.portaria
    : _descriptor.params.pt2026.portaria;
  if (!over24Months) {
    return { coefficient: 1.0, tableYear, portaria, applied: false };
  }
  const table = tableYear === 2025 ? COEFFICIENTS_2025 : COEFFICIENTS_2026;
  if (Object.hasOwn(table, buyYear)) {
    return { coefficient: table[buyYear], tableYear, portaria, applied: table[buyYear] > 1.0 };
  }
  if (buyYear < 1970) {
    return { coefficient: table[1970], tableYear, portaria, applied: true, clampedOldYear: true };
  }
  return { coefficient: 1.0, tableYear, portaria, applied: false };
}

function evalExactTierBigInt(amountBig, tiers) {
  let prev = 0n;
  let total = 0n;
  let marginalNum = tiers[0].rateNum;
  for (const t of tiers) {
    if (amountBig <= prev) break;
    const up = t.upTo === null ? amountBig : BigInt(t.upTo);
    const sliceTop = amountBig < up ? amountBig : up;
    const slice = sliceTop - prev;
    if (slice > 0n) {
      total += _kit.divRoundBigInt(slice * BigInt(t.rateNum), 10000n, 'HALF_UP');
      marginalNum = t.rateNum;
    }
    if (t.upTo === null) break;
    prev = up;
  }
  return { taxCents: total, marginalRatePct: Number(marginalNum) / 100 };
}

function calcProgressiveIrsCents(taxableIncomeCents, taxYear = 2026) {
  if (taxableIncomeCents <= 0) return { taxCents: 0, marginalRatePct: 0 };
  const params = taxYear <= 2025 ? _descriptor.params.pt2025 : _descriptor.params.pt2026;
  const amountBig = BigInt(Math.round(taxableIncomeCents));
  const prog = evalExactTierBigInt(amountBig, params.irsBrackets);
  const sol = evalExactTierBigInt(amountBig, params.solidarityTiers);
  return {
    taxCents: _kit.toSafeIntegerOrThrow(prog.taxCents + sol.taxCents),
    marginalRatePct: prog.marginalRatePct
  };
}

function normalizeState(raw = {}) {
  const buyParsed = parseIsoDateUtc(raw.buyDate);
  const sellParsed = parseIsoDateUtc(raw.sellDate);
  return {
    buyDate: buyParsed ? raw.buyDate : SAMPLE_STANDARD.buyDate,
    sellDate: sellParsed ? raw.sellDate : SAMPLE_STANDARD.sellDate,
    buyPriceCents: clampCents(raw.buyPriceCents, SAMPLE_STANDARD.buyPriceCents),
    sellPriceCents: clampCents(raw.sellPriceCents, SAMPLE_STANDARD.sellPriceCents),
    buyCostsCents: clampCents(raw.buyCostsCents, SAMPLE_STANDARD.buyCostsCents),
    sellCostsCents: clampCents(raw.sellCostsCents, SAMPLE_STANDARD.sellCostsCents),
    improvementCents: clampCents(raw.improvementCents, SAMPLE_STANDARD.improvementCents),
    regime: raw.regime === 'hpp' ? 'hpp' : 'standard',
    mortgageAmortizedCents: clampCents(raw.mortgageAmortizedCents, 0),
    reinvestedCents: clampCents(raw.reinvestedCents, 0),
    hpp12MonthsMet: raw.hpp12MonthsMet !== false,
    pre1989Exempt: raw.pre1989Exempt !== false,
    otherIncomeCents: clampCents(raw.otherIncomeCents, SAMPLE_STANDARD.otherIncomeCents)
  };
}

function formatCentsPtInput(cents) {
  return _kit.formatMinorToDecimalString(BigInt(clampCents(cents, 0)), 2, ',');
}

function retractedResult(cfg, holding, status, errorField, reason) {
  const buyParsed = parseIsoDateUtc(cfg.buyDate);
  const sellParsed = parseIsoDateUtc(cfg.sellDate);
  const sellYear = sellParsed ? sellParsed.year : 2026;
  const tableYear = sellYear <= 2025 ? 2025 : 2026;
  const portaria = tableYear === 2025
    ? _descriptor.params.pt2025.portaria
    : _descriptor.params.pt2026.portaria;
  return {
    valid: false,
    actionsAllowed: false,
    errorField,
    reason,
    config: cfg,
    holding,
    buyYear: buyParsed ? buyParsed.year : null,
    sellYear: sellParsed ? sellParsed.year : null,
    irsYear: tableYear,
    isPre1989Date: Boolean(buyParsed && buyParsed.ms < Date.UTC(1989, 0, 1)),
    pre1989Applied: false,
    coefficient: null,
    portaria,
    coefficientApplied: false,
    updatedBuyCents: null,
    totalExpensesCents: cfg.buyCostsCents + cfg.sellCostsCents + cfg.improvementCents,
    grossGainCents: null,
    amountToReinvestCents: null,
    reinvestRatioPct: 0,
    exemptGainCents: null,
    remainingGainCents: null,
    taxableGainCents: null,
    estimatedIrsCents: null,
    marginalRatePct: null,
    effectiveOnGainPct: null,
    netProceedsAfterTaxCents: null,
    status
  };
}

function calculateMaisValias(input = {}) {
  // Preserve empty/malformed/reversed raw dates before normalizeState fills defaults (PT-MAIS-VALIAS-P1-001)
  const rawBuy = input && Object.hasOwn(input, 'buyDate') ? input.buyDate : SAMPLE_STANDARD.buyDate;
  const rawSell = input && Object.hasOwn(input, 'sellDate') ? input.sellDate : SAMPLE_STANDARD.sellDate;
  const buyParsedRaw = parseIsoDateUtc(rawBuy);
  const sellParsedRaw = parseIsoDateUtc(rawSell);
  const cfg = normalizeState(input);

  if (!buyParsedRaw || !sellParsedRaw) {
    const errField = !buyParsedRaw ? 'buyDate' : 'sellDate';
    const invalidHold = { valid: false, chronological: false, months: 0, yearsPart: 0, monthsPart: 0, over24Months: false };
    return retractedResult(cfg, invalidHold, 'invalidDates', errField, 'invalid-date');
  }

  const holding = computeHoldingPeriod(cfg.buyDate, cfg.sellDate);
  if (!holding.chronological) {
    return retractedResult(cfg, holding, 'invalidDates', 'sellDate', 'non-positive-span');
  }

  const evalRes = _engine.evaluate({
    buyDate: cfg.buyDate,
    sellDate: cfg.sellDate,
    buyPriceCents: formatCentsPtInput(cfg.buyPriceCents),
    sellPriceCents: formatCentsPtInput(cfg.sellPriceCents),
    buyCostsCents: formatCentsPtInput(cfg.buyCostsCents),
    sellCostsCents: formatCentsPtInput(cfg.sellCostsCents),
    improvementCents: formatCentsPtInput(cfg.improvementCents),
    regime: cfg.regime,
    mortgageAmortizedCents: formatCentsPtInput(cfg.mortgageAmortizedCents),
    reinvestedCents: formatCentsPtInput(cfg.reinvestedCents),
    hpp12MonthsMet: cfg.hpp12MonthsMet,
    pre1989Exempt: cfg.pre1989Exempt,
    otherIncomeCents: formatCentsPtInput(cfg.otherIncomeCents)
  }, { evaluationDate: cfg.sellDate });

  if (!evalRes.actionsAllowed) {
    const mappedStatus = evalRes.status === 'notApplicable' ? 'outOfWindow' : 'invalidDates';
    return retractedResult(cfg, holding, mappedStatus, evalRes.errorField || 'sellDate', evalRes.reason);
  }

  const o = evalRes.snapshot.outputs;
  const toNum = _kit.toSafeIntegerOrThrow;
  const coefficient = Number(o.coefficientX100) / 100;

  return {
    valid: true,
    actionsAllowed: true,
    errorField: null,
    reason: null,
    config: cfg,
    holding,
    buyYear: toNum(o.buyYear),
    sellYear: sellParsedRaw.year,
    irsYear: Number(o.tableYear),
    isPre1989Date: Boolean(o.isPre1989Date),
    pre1989Applied: Boolean(o.pre1989Applied),
    coefficient,
    portaria: String(o.portaria),
    coefficientApplied: Boolean(o.coefficientApplied),
    updatedBuyCents: toNum(o.updatedBuyCents),
    totalExpensesCents: toNum(o.totalExpensesCents),
    grossGainCents: toNum(o.grossGainCents),
    amountToReinvestCents: toNum(o.amountToReinvestCents),
    reinvestRatioPct: Number(o.reinvestRatioTenths) / 10,
    exemptGainCents: toNum(o.exemptGainCents),
    remainingGainCents: toNum(o.remainingGainCents),
    taxableGainCents: toNum(o.taxableGainCents),
    estimatedIrsCents: toNum(o.estimatedIrsCents),
    marginalRatePct: Number(o.marginalRateBps) / 100,
    effectiveOnGainPct: Number(o.effectiveOnGainTenths) / 10,
    netProceedsAfterTaxCents: toNum(o.netProceedsAfterTaxCents),
    status: String(o.status)
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META,
    COEFFICIENTS_2025,
    COEFFICIENTS_2026,
    IRS_BRACKETS_2025,
    IRS_BRACKETS_2026,
    SAMPLE_STANDARD,
    SAMPLE_HPP,
    EMPTY_INPUT,
    parseIsoDateUtc,
    isLawReviewDue,
    clampCents,
    eurosToCents,
    computeHoldingPeriod,
    getMonetaryCoefficient,
    calcProgressiveIrsCents,
    normalizeState,
    calculateMaisValias
  };
}
