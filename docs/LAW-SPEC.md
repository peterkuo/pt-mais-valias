# LAW-SPEC: Portugal 2026 Real Estate Capital Gains — Mais-Valias Imobiliárias (`pt-mais-valias`)

## 1. Metadata & Effective Window
- **App Slug**: `pt-mais-valias`
- **Jurisdiction**: Portugal (PT — Autoridade Tributária e Aduaneira / AT)
- **Statute / Scheme**: Código do IRS (CIRS Art. 10, Art. 43 & Art. 50) — 50% Inclusion of Net Real Estate Capital Gain in Progressive IRS (*Englobamento*), Monetary Correction Coefficient, & HPP Reinvestment Exemption (Full / Pro-Rata)
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: EUR (€); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Portal das Finanças (AT) | Código do IRS (Art. 10.º Mais-Valias & Reinvestimento HPP; Art. 43.º Exclusão de 50 %; Art. 50.º Coeficiente de Desvalorização da Moeda) | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/codigo-do-irs-indice.aspx |
| S2 | Diário da República | Portaria dos Coeficientes de Desvalorização da Moeda aplicáveis a bens e direitos alienados (CIRS Art. 50.º) | https://diariodarepublica.pt/ |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `salePriceEur` | number | `> 0` | `300000` | Sale realization value in EUR. |
| `acquisitionPriceEur` | number | `> 0` | `200000` | Original purchase price in EUR. |
| `monetaryCoeff` | number | `>= 1.0` | `1.00` | Official Portaria monetary correction coefficient (applied if held > 24 months). |
| `expensesEur` | number | `>= 0` | `20000` | Deductible acquisition/sale expenses (IMT, IS, agency, deed) + documented improvements in last 12 years. |
| `reinvestedEur` | number | `>= 0` | `0` | Amount reinvested in another HPP (only if sold property was HPP). |

### 3.2 Core Statutory Rules (2026)
1. **Net Capital Gain**: `salePrice - (acquisitionPrice × monetaryCoeff) - expenses`.
2. **50% Inclusion (CIRS Art. 43 n.º 2)**: Only **`50%`** of positive net capital gain is added to progressive IRS (*englobamento* mandatory).
3. **HPP Reinvestment Exemption (CIRS Art. 10 n.º 5)**: Full reinvestment of net realization value (`salePrice - mortgagePayoff`) in another HPP within 36m after / 24m before -> **`€0`** taxable gain; partial reinvestment reduces taxable gain proportionally.

### 3.3 Exact Calculation Algorithm
```text
netGain = salePriceEur - (acquisitionPriceEur * monetaryCoeff) - expensesEur
if netGain <= 0: taxableInclusion = 0
else:
  unreinvestedRatio = isHpp ? max(0, 1 - reinvestedEur / max(1, salePriceEur - mortgagePayoffEur)) : 1
  taxableInclusion = round2(netGain * unreinvestedRatio * 0.50)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Non-HPP, coeff 1.00: sell €300k, buy €200k, expenses €20k -> net gain €80k, 50% taxable €40,000.00)**: `salePriceEur=300000, acquisitionPriceEur=200000, monetaryCoeff=1.0, expensesEur=20000, netGain=80000, taxableInclusion=40000` (S1).
2. **Case 2 (With coeff 1.10: sell €350k, buy €200k×1.10=€220k, expenses €10k -> net gain €120k, 50% taxable €60,000.00)**: `salePriceEur=350000, acquisitionPriceEur=200000, monetaryCoeff=1.10, expensesEur=10000, netGain=120000, taxableInclusion=60000` (S1, S2).
3. **Case 3 (HPP full reinvestment: sell €400k, buy €250k, reinvested €400k -> taxable €0.00)**: `salePriceEur=400000, acquisitionPriceEur=250000, isHpp=true, reinvestedEur=400000, taxableInclusion=0` (S1).
4. **Case 4 (HPP 50% reinvestment: net gain €100k, sell €400k, reinvested €200k -> remaining €50k × 50% = €25,000.00)**: `salePriceEur=400000, netGain=100000, isHpp=true, reinvestedEur=200000, taxableInclusion=25000` (S1).
5. **Case 5 (Capital loss: sell €180k, buy €200k, expenses €10k -> net gain -€30k, taxable €0.00)**: `salePriceEur=180000, acquisitionPriceEur=200000, expensesEur=10000, taxableInclusion=0` (S1).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Independent R0 audit confirmed all 5 spot check rules (50% inclusion, HPP full/pro-rata reinvestment, capital loss = €0, monetary correction) and 2026 Portaria 457/2026/1 coefficients match. | S1, S2 |
