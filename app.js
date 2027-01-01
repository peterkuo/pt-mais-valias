'use strict';

const el = id => document.getElementById(id);
const storageKey = 'pt-mais-valias.language';
const stateKey = 'pt-mais-valias.state.v1';

const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

let state = loadState();
let rawBuyDate = state.buyDate;
let rawSellDate = state.sellDate;
let activeTab = 'property';
let undoSnapshot = null;
let toastTimer = 0;

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function showToast(msg, options = {}) {
  if (!toast || !toastText) return;
  clearTimeout(toastTimer);
  toastText.textContent = String(msg ?? '');
  if (undoBtn) undoBtn.hidden = !options.canUndo;
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, options.durationMs ?? 2600);
}

function loadState() {
  try {
    if (location.hash && location.hash.startsWith('#s=')) {
      const parsed = JSON.parse(decodeURIComponent(location.hash.slice(3)));
      if (parsed && typeof parsed === 'object') return normalizeState(parsed);
    }
  } catch {}
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeState(SAMPLE_STANDARD);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeState(SAMPLE_STANDARD);
    return normalizeState(parsed);
  } catch {
    return normalizeState(SAMPLE_STANDARD);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {}
}

function formatEur(cents, lang = currentLang(), signed = false) {
  if (cents === null || cents === undefined || !Number.isFinite(cents)) return '—';
  const absEur = Math.abs(cents) / 100;
  const formatted = absEur.toLocaleString(lang === 'pt' ? 'pt-PT' : 'en-IE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  const sign = cents < 0 ? '−' : signed && cents > 0 ? '+' : '';
  return lang === 'pt' ? `${sign}${formatted} €` : `${sign}€${formatted}`;
}

function centsToInputStr(cents) {
  if (!cents) return '0';
  const eur = cents / 100;
  return Number.isInteger(eur) ? String(eur) : eur.toFixed(2);
}

function fillInputsFromState() {
  rawBuyDate = state.buyDate;
  rawSellDate = state.sellDate;
  el('buyPriceInput').value = centsToInputStr(state.buyPriceCents);
  el('buyDateInput').value = state.buyDate;
  el('sellPriceInput').value = centsToInputStr(state.sellPriceCents);
  el('sellDateInput').value = state.sellDate;
  el('buyCostsInput').value = centsToInputStr(state.buyCostsCents);
  el('sellCostsInput').value = centsToInputStr(state.sellCostsCents);
  el('improvementInput').value = centsToInputStr(state.improvementCents);
  el('hppMortgageInput').value = centsToInputStr(state.mortgageAmortizedCents);
  el('hppReinvestInput').value = centsToInputStr(state.reinvestedCents);
  el('hpp12MonthsCheck').checked = Boolean(state.hpp12MonthsMet);
  el('pre1989Check').checked = Boolean(state.pre1989Exempt);
  el('otherIncomeInput').value = centsToInputStr(state.otherIncomeCents);
}

function fmtTemplate(str, vars) {
  return Object.entries(vars).reduce(
    (acc, [k, v]) => acc.replaceAll('{' + k + '}', String(v)),
    str
  );
}

function setActiveTab(tabName) {
  activeTab = tabName;
  document.body.dataset.tab = tabName;
  const map = {
    property: ['tabProperty', 'panelProperty'],
    regime: ['tabRegime', 'panelRegime'],
    result: ['tabResult', 'panelResult']
  };
  for (const [key, [tabId, panelId]] of Object.entries(map)) {
    const active = key === tabName;
    el(tabId).setAttribute('aria-selected', String(active));
    el(panelId).classList.toggle('is-active', active);
  }
  if (typeof window.scrollTo === 'function' && window.innerWidth < 900) {
    window.scrollTo(0, 0);
  }
}

function setDateInlineError(inputId, msg) {
  const input = el(inputId);
  const errId = inputId + 'Error';
  if (!input) return;
  const prev = el(errId);
  if (!msg) {
    if (prev) prev.remove();
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-errormessage');
    return;
  }
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-errormessage', errId);
  if (prev) {
    prev.textContent = msg;
  } else {
    const note = document.createElement('small');
    note.id = errId;
    note.className = 'field-error';
    note.setAttribute('role', 'alert');
    note.textContent = msg;
    input.insertAdjacentElement('afterend', note);
  }
}

function currentEvalResult() {
  return calculateMaisValias({ ...state, buyDate: rawBuyDate, sellDate: rawSellDate });
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const res = currentEvalResult();
  const isValid = res.valid !== false && res.actionsAllowed !== false;

  // Check LAW_META.reviewDue (R130/R196)
  el('lawOutdatedBanner').hidden = !isLawReviewDue(new Date(), LAW_META);

  // Holding & coefficient pill + inline field error (PT-MAIS-VALIAS-P1-001)
  const holdingPill = el('holdingPill');
  holdingPill.classList.remove('is-warn', 'is-error');
  setDateInlineError('buyDateInput', '');
  setDateInlineError('sellDateInput', '');

  if (res.status === 'invalidDates') {
    holdingPill.classList.add('is-error');
    holdingPill.textContent = t.holdingInvalid;
    const targetId = res.errorField === 'buyDate' ? 'buyDateInput' : 'sellDateInput';
    setDateInlineError(targetId, t.holdingInvalid);
  } else if (res.status === 'outOfWindow') {
    holdingPill.classList.add('is-error');
    holdingPill.textContent = t.holdingOutOfWindow;
    setDateInlineError('sellDateInput', t.holdingOutOfWindow);
  } else {
    const dur = fmtTemplate(t.holdingYearsMos, { y: res.holding.yearsPart, m: res.holding.monthsPart });
    const coefTxt = res.coefficient.toFixed(2);
    const detail = res.holding.over24Months
      ? fmtTemplate(t.holdingOver24, { coef: coefTxt, portaria: res.portaria })
      : t.holdingUnder24;
    if (!res.holding.over24Months) holdingPill.classList.add('is-warn');
    holdingPill.textContent = `${t.holdingPrefix}: ${dur} · ${detail}`;
  }

  el('expensesTotalPill').textContent = formatEur(res.totalExpensesCents, code);

  // Regime toggles & conditional boxes
  const isHpp = state.regime === 'hpp';
  el('regimeStdBtn').setAttribute('aria-pressed', String(!isHpp));
  el('regimeHppBtn').setAttribute('aria-pressed', String(isHpp));
  el('hppBox').hidden = !isHpp;
  el('hppTargetNote').textContent = isValid
    ? fmtTemplate(t.hppTargetNote, { target: formatEur(res.amountToReinvestCents, code) })
    : '—';
  el('pre1989Box').hidden = !res.isPre1989Date;

  // Status badge
  const pill = el('statusPill');
  pill.classList.remove('is-exempt', 'is-warn');
  if (res.status === 'hppFullExempt' || res.status === 'pre1989Exempt' || res.status === 'capitalLoss' || res.status === 'breakEven') {
    pill.classList.add('is-exempt');
  } else if (res.status === 'hppIneligible' || res.status === 'invalidDates' || res.status === 'outOfWindow' || res.status === 'hppNoReinvest') {
    pill.classList.add('is-warn');
  }
  const statusMap = {
    taxable50: t.statusTaxable50,
    hppFullExempt: t.statusHppFullExempt,
    hppPartialExempt: fmtTemplate(t.statusHppPartialExempt, { pct: res.reinvestRatioPct }),
    hppNoReinvest: t.statusHppNoReinvest,
    hppIneligible: t.statusHppIneligible,
    pre1989Exempt: t.statusPre1989Exempt,
    capitalLoss: t.statusCapitalLoss,
    breakEven: t.statusBreakEven,
    invalidDates: t.statusInvalidDates,
    outOfWindow: t.statusOutOfWindow
  };
  pill.textContent = statusMap[res.status] || t.statusTaxable50;

  // Retract derived values & dependent actions whenever engine refuses calculation (PT-MAIS-VALIAS-P1-001)
  el('resultCard').classList.toggle('is-retracted', !isValid);
  el('share').disabled = !isValid;
  el('printBtn').disabled = !isValid;
  el('csvBtn').disabled = !isValid;

  if (!isValid) {
    el('heroTaxableVal').textContent = '—';
    el('heroIrsVal').textContent = '—';
    el('miniTaxableVal').textContent = '—';
    el('miniIrsVal').textContent = '—';
    el('rowSaleVal').textContent = '—';
    el('rowUpdatedBuyLabel').textContent = fmtTemplate(t.rowUpdatedBuy, { coef: '—' });
    el('rowUpdatedBuyVal').textContent = '—';
    el('rowExpensesVal').textContent = '—';
    el('rowGrossGainVal').textContent = '—';
    el('hppExemptRow').hidden = true;
    el('rowTaxableVal').textContent = '—';
    el('rowEstIrsLabel').textContent = fmtTemplate(t.rowEstIrs, { year: '—', rate: '—' });
    el('rowEstIrsVal').textContent = '—';
    el('rowNetKeepVal').textContent = '—';
    el('printHeaderMeta').textContent = '';
    return;
  }

  // Hero & mini bar
  const taxableTxt = formatEur(res.taxableGainCents, code);
  const irsTxt = formatEur(res.estimatedIrsCents, code);
  el('heroTaxableVal').textContent = taxableTxt;
  el('heroIrsVal').textContent = irsTxt;
  el('miniTaxableVal').textContent = taxableTxt;
  el('miniIrsVal').textContent = irsTxt;

  // Ledger rows
  el('rowSaleVal').textContent = formatEur(state.sellPriceCents, code);
  el('rowUpdatedBuyLabel').textContent = fmtTemplate(t.rowUpdatedBuy, { coef: res.coefficient.toFixed(2) });
  el('rowUpdatedBuyVal').textContent = '−' + formatEur(res.updatedBuyCents, code);
  el('rowExpensesVal').textContent = '−' + formatEur(res.totalExpensesCents, code);
  el('rowGrossGainVal').textContent = formatEur(res.grossGainCents, code);

  const showExempt = res.exemptGainCents > 0;
  el('hppExemptRow').hidden = !showExempt;
  el('rowHppExemptVal').textContent = '−' + formatEur(res.exemptGainCents, code);

  el('rowTaxableVal').textContent = taxableTxt;
  el('rowEstIrsLabel').textContent = fmtTemplate(t.rowEstIrs, {
    year: res.irsYear,
    rate: res.marginalRatePct.toFixed(1)
  });
  el('rowEstIrsVal').textContent = irsTxt;
  el('rowNetKeepVal').textContent = formatEur(res.netProceedsAfterTaxCents, code);

  // Print header meta
  el('printHeaderMeta').textContent = fmtTemplate(t.printHeaderMeta, {
    portaria: res.portaria,
    date: new Date().toISOString().slice(0, 10)
  });
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'pt-mais-valias', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

// Wire input fields
const moneyInputs = [
  ['buyPriceInput', 'buyPriceCents'],
  ['sellPriceInput', 'sellPriceCents'],
  ['buyCostsInput', 'buyCostsCents'],
  ['sellCostsInput', 'sellCostsCents'],
  ['improvementInput', 'improvementCents'],
  ['hppMortgageInput', 'mortgageAmortizedCents'],
  ['hppReinvestInput', 'reinvestedCents'],
  ['otherIncomeInput', 'otherIncomeCents']
];

for (const [id, key] of moneyInputs) {
  el(id).addEventListener('input', e => {
    state[key] = eurosToCents(e.target.value);
    saveState();
    render();
  });
}

for (const type of ['input', 'change']) {
  el('buyDateInput').addEventListener(type, e => {
    rawBuyDate = e.target.value;
    if (currentEvalResult().valid) {
      state.buyDate = rawBuyDate;
      state.sellDate = rawSellDate;
      saveState();
    }
    render();
  });

  el('sellDateInput').addEventListener(type, e => {
    rawSellDate = e.target.value;
    if (currentEvalResult().valid) {
      state.buyDate = rawBuyDate;
      state.sellDate = rawSellDate;
      saveState();
    }
    render();
  });
}

el('regimeStdBtn').onclick = () => {
  state.regime = 'standard';
  saveState();
  render();
};

el('regimeHppBtn').onclick = () => {
  state.regime = 'hpp';
  saveState();
  render();
};

el('hpp12MonthsCheck').onchange = e => {
  state.hpp12MonthsMet = e.target.checked;
  saveState();
  render();
};

el('pre1989Check').onchange = e => {
  state.pre1989Exempt = e.target.checked;
  saveState();
  render();
};

// Mobile tabs
el('tabProperty').onclick = () => setActiveTab('property');
el('tabRegime').onclick = () => setActiveTab('regime');
el('tabResult').onclick = () => setActiveTab('result');

// Presets + Clear with Undo
function applyPreset(nextObj, toastKey) {
  undoSnapshot = { ...state };
  state = normalizeState(nextObj);
  fillInputsFromState();
  saveState();
  render();
  showToast(messages[currentLang()][toastKey], { canUndo: true });
}

el('presetSampleStd').onclick = () => {
  applyPreset(SAMPLE_STANDARD, 'sampleStdLoaded');
  if (window.innerWidth < 900) setActiveTab('property');
};
el('presetSampleHpp').onclick = () => {
  applyPreset(SAMPLE_HPP, 'sampleHppLoaded');
  if (window.innerWidth < 900) setActiveTab('regime');
};
el('presetClear').onclick = () => applyPreset(EMPTY_INPUT, 'clearedToast');

if (undoBtn) {
  undoBtn.onclick = () => {
    if (!undoSnapshot) return;
    state = normalizeState(undoSnapshot);
    undoSnapshot = null;
    fillInputsFromState();
    saveState();
    render();
    showToast(messages[currentLang()].restored);
  };
}

// Share Summary (privacy-safe: never encodes private financial figures into URLs)
el('share').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = currentEvalResult();
  if (!res.valid) return;
  const url = /^https?:$/.test(location.protocol)
    ? location.origin + location.pathname
    : '';
  const line = `${t.appTitle}: ${formatEur(res.grossGainCents, code)} → 50% ${formatEur(res.taxableGainCents, code)} (${t.miniIrs}: ${formatEur(res.estimatedIrsCents, code)})`;
  const summary = url ? `${line}\n${url}` : line;

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share(url ? { title: t.appTitle, text: line, url } : { title: t.appTitle, text: line });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(summary);
      showToast(t.shareCopied);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = summary;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.shareCopied : t.shareFailed);
  } catch {
    showToast(t.shareFailed);
  }
};

// Print A4
el('printBtn').onclick = () => {
  if (!currentEvalResult().valid) return;
  if (typeof window.print === 'function') window.print();
};

// CSV export with UTF-8 BOM & formula-injection guard (R190)
function escapeCsvCell(val) {
  let s = String(val ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  if (/[",\n\r]/.test(s)) s = '"' + s.replaceAll('"', '""') + '"';
  return s;
}

el('csvBtn').onclick = () => {
  const code = currentLang();
  const t = messages[code];
  const res = currentEvalResult();
  if (!res.valid) return;
  const rows = [
    ['Item', 'Value'],
    [t.buyDateLabel, state.buyDate],
    [t.sellDateLabel, state.sellDate],
    [t.buyPriceLabel, (state.buyPriceCents / 100).toFixed(2)],
    ['Portaria', res.portaria],
    ['Coefficient', res.coefficient.toFixed(2)],
    [t.rowUpdatedBuy.replace('{coef}', res.coefficient.toFixed(2)), (res.updatedBuyCents / 100).toFixed(2)],
    [t.rowSalePrice, (state.sellPriceCents / 100).toFixed(2)],
    [t.rowExpenses, (res.totalExpensesCents / 100).toFixed(2)],
    [t.rowGrossGain, (res.grossGainCents / 100).toFixed(2)],
    [t.rowHppExempt, (res.exemptGainCents / 100).toFixed(2)],
    [t.rowTaxable50, (res.taxableGainCents / 100).toFixed(2)],
    [t.heroLabelEstIrs, (res.estimatedIrsCents / 100).toFixed(2)],
    [t.rowNetKeep, (res.netProceedsAfterTaxCents / 100).toFixed(2)]
  ];
  const csv = '\uFEFF' + rows.map(r => r.map(escapeCsvCell).join(',')).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `pt-mais-valias-${state.sellDate}.csv`);
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t.csvExported);
};

fillInputsFromState();
setActiveTab('property');
translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try {
      await navigator.clipboard.writeText(u);
      showToast(messages[currentLang()].shareCopied);
    } catch {
      try {
        const area = document.createElement('textarea');
        area.value = u;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.append(area);
        area.select();
        const ok = document.execCommand('copy');
        area.remove();
        showToast(ok ? messages[currentLang()].shareCopied : messages[currentLang()].shareFailed);
      } catch {
        showToast(messages[currentLang()].shareFailed);
      }
    }
  });
})();
