'use strict';

// Portugal Real Estate Capital Gains (Mais-Valias Imobiliárias - IRS Categoria G)
// Based on Código do IRS (CIRS) Art. 10.º, 43.º, 44.º, 46.º, 50.º, 51.º, 68.º, 68.º-A,
// Decreto-Lei n.º 442-A/88 Art. 5.º (pre-1989 exclusion),
// Decreto-Lei n.º 57/2024 (HPP 12-month domicile & successive reinvestment),
// Portaria n.º 382/2025/1 (2025 sales) and Portaria n.º 457/2026/1 (2026 sales).
// All monetary inputs and outputs are in integer Euro cents (EUR * 100).

const LAW_META = Object.freeze({
  region: 'PT',
  taxYear: '2025-2026',
  effectiveFrom: '2025-01-01',
  reviewDue: '2027-01-01',
  authority: 'Autoridade Tributária e Aduaneira (AT) · CIRS Art. 10.º, 43.º, 50.º, 51.º, 68.º',
  officialUrl: 'https://info.portaldasfinancas.gov.pt/'
});

const MAX_CENTS = 10_000_000_000_00; // €10B upper guard

// Portaria n.º 382/2025/1 (for alienations in 2025)
const COEFFICIENTS_2025 = Object.freeze({
  1970: 66.89, 1971: 61.37, 1972: 56.82, 1973: 50.73, 1974: 40.59,
  1975: 35.46, 1976: 29.79, 1977: 23.46, 1978: 19.23, 1979: 15.51,
  1980: 12.68, 1981: 10.57, 1982: 8.63, 1983: 6.88, 1984: 5.33,
  1985: 4.48, 1986: 4.01, 1987: 3.67, 1988: 3.33, 1989: 3.00,
  1990: 2.69, 1991: 2.38, 1992: 2.18, 1993: 2.01, 1994: 1.92,
  1995: 1.84, 1996: 1.80, 1997: 1.77, 1998: 1.72, 1999: 1.70,
  2000: 1.67, 2001: 1.55, 2002: 1.49, 2003: 1.45, 2004: 1.43,
  2005: 1.40, 2006: 1.34, 2007: 1.32, 2008: 1.28, 2009: 1.30,
  2010: 1.28, 2011: 1.24, 2012: 1.20, 2013: 1.20, 2014: 1.20,
  2015: 1.20, 2016: 1.19, 2017: 1.18, 2018: 1.17, 2019: 1.17,
  2020: 1.17, 2021: 1.16, 2022: 1.06, 2023: 1.02, 2024: 1.00,
  2025: 1.00
});

// Portaria n.º 457/2026/1 (for alienations in 2026)
const COEFFICIENTS_2026 = Object.freeze({
  1970: 68.42, 1971: 62.77, 1972: 58.12, 1973: 51.89, 1974: 41.52,
  1975: 36.27, 1976: 30.47, 1977: 24.00, 1978: 19.67, 1979: 15.86,
  1980: 12.97, 1981: 10.81, 1982: 8.83, 1983: 7.04, 1984: 5.45,
  1985: 4.58, 1986: 4.10, 1987: 3.75, 1988: 3.41, 1989: 3.07,
  1990: 2.75, 1991: 2.43, 1992: 2.23, 1993: 2.06, 1994: 1.96,
  1995: 1.88, 1996: 1.84, 1997: 1.81, 1998: 1.76, 1999: 1.74,
  2000: 1.71, 2001: 1.58, 2002: 1.52, 2003: 1.48, 2004: 1.46,
  2005: 1.43, 2006: 1.37, 2007: 1.35, 2008: 1.31, 2009: 1.33,
  2010: 1.31, 2011: 1.27, 2012: 1.23, 2013: 1.23, 2014: 1.23,
  2015: 1.23, 2016: 1.22, 2017: 1.21, 2018: 1.20, 2019: 1.20,
  2020: 1.20, 2021: 1.19, 2022: 1.08, 2023: 1.04, 2024: 1.02,
  2025: 1.00, 2026: 1.00
});

// CIRS Art. 68.º progressive brackets (rates in basis points / percentage, limits in cents)
const IRS_BRACKETS_2025 = Object.freeze([
  { upToCents: 8_059_00, ratePct: 12.50 },
  { upToCents: 12_160_00, ratePct: 16.00 },
  { upToCents: 17_233_00, ratePct: 21.50 },
  { upToCents: 22_306_00, ratePct: 24.40 },
  { upToCents: 28_400_00, ratePct: 31.40 },
  { upToCents: 41_629_00, ratePct: 34.90 },
  { upToCents: 44_987_00, ratePct: 43.10 },
  { upToCents: 83_696_00, ratePct: 44.60 },
  { upToCents: Infinity, ratePct: 48.00 }
]);

const IRS_BRACKETS_2026 = Object.freeze([
  { upToCents: 8_342_00, ratePct: 12.20 },
  { upToCents: 12_587_00, ratePct: 15.20 },
  { upToCents: 17_838_00, ratePct: 20.70 },
  { upToCents: 23_089_00, ratePct: 23.60 },
  { upToCents: 29_397_00, ratePct: 30.60 },
  { upToCents: 43_090_00, ratePct: 34.60 },
  { upToCents: 46_566_00, ratePct: 43.10 },
  { upToCents: 86_634_00, ratePct: 44.60 },
  { upToCents: Infinity, ratePct: 48.00 }
]);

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
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const ms = Date.UTC(year, month - 1, day);
  const check = new Date(ms);
  if (check.getUTCFullYear() !== year || check.getUTCMonth() + 1 !== month || check.getUTCDate() !== day) {
    return null;
  }
  return { year, month, day, ms };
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
  if (typeof raw === 'number') return clampCents(Math.round(raw * 100), 0);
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
  return Number.isFinite(num) ? clampCents(Math.round(num * 100), 0) : 0;
}

function addUtcMonthsClamped(dateParts, monthsToAdd) {
  const totalMonths = dateParts.year * 12 + (dateParts.month - 1) + monthsToAdd;
  const targetYear = Math.floor(totalMonths / 12);
  const targetMonthIndex = ((totalMonths % 12) + 12) % 12;
  const lastDayOfTargetMonth = new Date(Date.UTC(targetYear, targetMonthIndex + 1, 0)).getUTCDate();
  const clampedDay = Math.min(dateParts.day, lastDayOfTargetMonth);
  return Date.UTC(targetYear, targetMonthIndex, clampedDay);
}

function computeHoldingPeriod(buyDateStr, sellDateStr) {
  const buy = parseIsoDateUtc(buyDateStr);
  const sell = parseIsoDateUtc(sellDateStr);
  if (!buy || !sell) {
    return { valid: false, chronological: false, months: 0, yearsPart: 0, monthsPart: 0, over24Months: false };
  }
  if (sell.ms < buy.ms) {
    return { valid: true, chronological: false, months: 0, yearsPart: 0, monthsPart: 0, over24Months: false };
  }
  let months = (sell.year - buy.year) * 12 + (sell.month - buy.month);
  if (sell.day < buy.day) months -= 1;
  months = Math.max(0, months);
  const threshold24Ms = addUtcMonthsClamped(buy, 24);
  const over24Months = sell.ms > threshold24Ms;
  return {
    valid: true,
    chronological: true,
    months,
    yearsPart: Math.floor(months / 12),
    monthsPart: months % 12,
    over24Months
  };
}

function getMonetaryCoefficient(buyYear, sellYear, over24Months) {
  const tableYear = sellYear <= 2025 ? 2025 : 2026;
  const portaria = tableYear === 2025 ? 'Portaria n.º 382/2025/1' : 'Portaria n.º 457/2026/1';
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

function calcProgressiveIrsCents(taxableIncomeCents, taxYear = 2026) {
  if (taxableIncomeCents <= 0) return { taxCents: 0, marginalRatePct: 0 };
  const brackets = taxYear <= 2025 ? IRS_BRACKETS_2025 : IRS_BRACKETS_2026;
  let prevLimit = 0;
  let taxCents = 0;
  let marginalRatePct = brackets[0].ratePct;

  for (const b of brackets) {
    if (taxableIncomeCents <= prevLimit) break;
    const upper = b.upToCents === Infinity ? taxableIncomeCents : Math.min(taxableIncomeCents, b.upToCents);
    const slice = Math.max(0, upper - prevLimit);
    taxCents += Math.round(slice * (b.ratePct / 100));
    marginalRatePct = b.ratePct;
    prevLimit = b.upToCents;
  }

  // CIRS Art. 68.º-A Additional Solidarity Surcharge (2.5% from €80k-€250k, 5% above €250k)
  const sol1 = 80_000_00;
  const sol2 = 250_000_00;
  if (taxableIncomeCents > sol1) {
    const band1 = Math.min(taxableIncomeCents, sol2) - sol1;
    taxCents += Math.round(band1 * 0.025);
  }
  if (taxableIncomeCents > sol2) {
    const band2 = taxableIncomeCents - sol2;
    taxCents += Math.round(band2 * 0.05);
  }

  return { taxCents, marginalRatePct };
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

function calculateMaisValias(input = {}) {
  const cfg = normalizeState(input);
  const buyParsed = parseIsoDateUtc(cfg.buyDate);
  const sellParsed = parseIsoDateUtc(cfg.sellDate);
  const holding = computeHoldingPeriod(cfg.buyDate, cfg.sellDate);

  const buyYear = buyParsed ? buyParsed.year : 2020;
  const sellYear = sellParsed ? sellParsed.year : 2026;
  const isPre1989Date = Boolean(buyParsed && buyParsed.ms < Date.UTC(1989, 0, 1));
  const pre1989Applied = isPre1989Date && cfg.pre1989Exempt;

  const coefInfo = getMonetaryCoefficient(buyYear, sellYear, holding.over24Months);
  const updatedBuyCents = Math.round(cfg.buyPriceCents * coefInfo.coefficient);
  const totalExpensesCents = cfg.buyCostsCents + cfg.sellCostsCents + cfg.improvementCents;
  const grossGainCents = cfg.sellPriceCents - updatedBuyCents - totalExpensesCents;

  let status = 'taxable50';
  let amountToReinvestCents = 0;
  let exemptGainCents = 0;
  let remainingGainCents = Math.max(0, grossGainCents);
  let reinvestRatioPct = 0;

  if (!holding.chronological) {
    status = 'invalidDates';
    remainingGainCents = 0;
  } else if (pre1989Applied) {
    status = 'pre1989Exempt';
    exemptGainCents = Math.max(0, grossGainCents);
    remainingGainCents = 0;
  } else if (grossGainCents <= 0) {
    status = grossGainCents < 0 ? 'capitalLoss' : 'breakEven';
    remainingGainCents = 0;
  } else if (cfg.regime === 'hpp') {
    amountToReinvestCents = Math.max(0, cfg.sellPriceCents - cfg.mortgageAmortizedCents);
    if (!cfg.hpp12MonthsMet) {
      status = 'hppIneligible';
      exemptGainCents = 0;
      remainingGainCents = grossGainCents;
    } else if (amountToReinvestCents === 0) {
      status = 'hppFullExempt';
      exemptGainCents = grossGainCents;
      remainingGainCents = 0;
      reinvestRatioPct = 100;
    } else if (cfg.reinvestedCents >= amountToReinvestCents) {
      status = 'hppFullExempt';
      exemptGainCents = grossGainCents;
      remainingGainCents = 0;
      reinvestRatioPct = 100;
    } else if (cfg.reinvestedCents > 0) {
      status = 'hppPartialExempt';
      exemptGainCents = Math.round((grossGainCents * cfg.reinvestedCents) / amountToReinvestCents);
      remainingGainCents = grossGainCents - exemptGainCents;
      reinvestRatioPct = Math.round((cfg.reinvestedCents / amountToReinvestCents) * 1000) / 10;
    } else {
      status = 'hppNoReinvest';
      exemptGainCents = 0;
      remainingGainCents = grossGainCents;
    }
  }

  // CIRS Art. 43.º n.º 2: 50% taxable inclusion (for both residents & post-2023 non-residents)
  const taxableGainCents = remainingGainCents > 0 ? Math.round(remainingGainCents * 0.5) : 0;

  // IRS Englobamento estimate (Art. 68.º)
  const irsYear = sellYear <= 2025 ? 2025 : 2026;
  const baseIrs = calcProgressiveIrsCents(cfg.otherIncomeCents, irsYear);
  const combinedIrs = calcProgressiveIrsCents(cfg.otherIncomeCents + taxableGainCents, irsYear);
  const estimatedIrsCents = Math.max(0, combinedIrs.taxCents - baseIrs.taxCents);
  const effectiveOnGainPct = grossGainCents > 0
    ? Math.round((estimatedIrsCents / grossGainCents) * 1000) / 10
    : 0;
  const effectiveMortgageCents = cfg.regime === 'hpp' ? cfg.mortgageAmortizedCents : 0;
  const netProceedsAfterTaxCents = cfg.sellPriceCents - cfg.sellCostsCents - effectiveMortgageCents - estimatedIrsCents;

  return {
    config: cfg,
    holding,
    buyYear,
    sellYear,
    irsYear,
    isPre1989Date,
    pre1989Applied,
    coefficient: coefInfo.coefficient,
    portaria: coefInfo.portaria,
    coefficientApplied: coefInfo.applied,
    updatedBuyCents,
    totalExpensesCents,
    grossGainCents,
    amountToReinvestCents,
    reinvestRatioPct,
    exemptGainCents,
    remainingGainCents,
    taxableGainCents,
    estimatedIrsCents,
    marginalRatePct: combinedIrs.marginalRatePct,
    effectiveOnGainPct,
    netProceedsAfterTaxCents,
    status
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
