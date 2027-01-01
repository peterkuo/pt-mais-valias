# PT Property Mais-Valias (`pt-mais-valias`) 交接紀錄

- **產品定位**：葡萄牙賣房資本利得稅試算（Portugal Real Estate Capital Gains / *Mais-Valias Imobiliárias* — CIRS Anexo G）。
- **分類與地區**：`(A)` 類硬法規地區限定，`data-region="PT"`，目前版本 `v001 · Beta`，支援雙語 `['pt', 'en']`（`#language` 收折於「？」彈窗頂端，R127）。
- **法規基準（`LAW_META`）**：`taxYear: '2025-2026'`、`reviewDue: '2027-01-01'`（2025 採 Portaria n.º 382/2025/1；2026 採 Portaria n.º 457/2026/1；IRS 累進級距採 Lei n.º 55-A/2025 與 DL n.º 212/2026）。
- **評審團 2.1 分數**：**`93 / 100`**（Round 1 `87/100` 修復 2 項 P1＋1 項 P2 後，Round 2 複驗 **`93/100`、零 P0/P1**，全部底線燈號 R105/R110/R099/R053/R127/R130/R170/R203 Pass）。
- **硬防線實測**：
  - `node --test tools/verify.mjs`：20/20 Pass（0 fail, 0 skip）
  - `stability-lint.mjs . --strict`：0 error(s), 0 warn(s)
  - `stability-smoke.mjs pt-mais-valias`：8/8 gates Pass（0 warn）
  - 雙端實機量測：桌機 `1280×800` `shRatio: 1.00`（`800/800` 零捲軸）、手機 `390×844` `shRatio: 1.13`、`<header>` `45px`（≤ 56px）
- **發布狀態**：已完成本機開發與提交（`v001`），**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**。

## 公開清單 18 語系一句話簡介草稿（R040）

- `en`: Calculate Portugal property capital gains, inflation coefficients, deductible costs, 50% taxable base, and HPP reinvestment offline.
- `zh-TW`: 離線試算葡萄牙賣房資本利得稅（通膨係數、可扣費用、50% 課稅基數與自住重購免稅）。
- `zh-CN`: 离线试算葡萄牙卖房资本利得税（通胀系数、可扣费用、50% 计税基数与自住置换免税）。
- `ja`: ポルトガルの不動産売却益（物価係数・経費控除・50%課税・HPP再投資免税）をオフライン試算。
- `ko`: 포르투갈 부동산 양도차익(물가계수·필요경비·50% 과세·HPP 재투자 비과세) 오프라인 계산기.
- `es`: Calcula offline plusvalías inmobiliarias en Portugal: coeficientes, gastos deducibles, regla del 50 % y reinversión HPP.
- `pt`: Simule offline mais-valias imobiliárias em Portugal: coeficientes de desvalorização, despesas, regra dos 50% e reinvestimento HPP.
- `fr`: Calculez hors ligne les plus-values immobilières au Portugal : coefficients, frais déductibles, règle des 50 % et réinvestissement HPP.
- `de`: Berechnet portugiesische Immobilien-Gewinnsteuer offline: Inflationsfaktor, Kosten, 50-%-Regel und HPP-Reinvestition.
- `it`: Calcola offline le plusvalenze immobiliari in Portogallo: coefficienti, spese deducibili, regola del 50% e reinvestimento HPP.
- `ru`: Офлайн-калькулятор налога на прирост капитала при продаже жилья в Португалии (коэффициенты, расходы, 50%, HPP).
- `tr`: Portekiz konut satış değer artış vergisini (enflasyon katsayısı, giderler, %50 kuralı, HPP) çevrimdışı hesaplayın.
- `ar`: حاسبة ضريبة أرباح العقارات في البرتغال دون اتصال: معامل التضخم، النفقات، قاعدة 50٪ وإعادة استثمار السكن.
- `hi`: पुर्तगाल संपत्ति बिक्री पूंजीगत लाभ कर (मुद्रास्फीति गुणांक, कटौती खर्च, 50% नियम व HPP छूट) ऑफ़लाइन गणना करें।
- `bn`: পর্তুগালে সম্পত্তি বিক্রির মূলধনি লাভ কর (মূল্যস্ফীতি সহগ, খরচ বাদ, ৫০% নিয়ম ও HPP ছাড়) অফলাইনে হিসাব করুন।
- `id`: Hitung pajak capital gain properti Portugal secara luring: koefisien inflasi, biaya pengurang, aturan 50%, dan reinvestasi HPP.
- `vi`: Tính thuế lãi bán nhà tại Bồ Đào Nha ngoại tuyến: hệ số trượt giá, chi phí khấu trừ, quy tắc 50% và tái đầu tư HPP.
- `th`: คำนวณภาษีกำไรจากการขายอสังหาฯ ในโปรตุเกสแบบออฟไลน์ ทั้งค่าสัมประสิทธิ์ ค่าใช้จ่าย เกณฑ์ 50% และสิทธิ์ HPP.

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-28T01:14:25.412Z
- **GitHub 儲存庫**：https://github.com/peterkuo/pt-mais-valias（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/pt-mais-valias/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs pt-mais-valias --sync --queue` 投遞至 `webApps` 待合批收錄。

## v003 A 軌 `calculator-kit` 同位取代與 `PT-MAIS-VALIAS-P1-001` 根治（2027-01-01）

- **架構換代**：完成 `calculator-kit` 12 步 SOP 同位取代，新增 `calc-kit.js`、`calc-descriptor.js`、`tools/calculator-kit/`（含 `descriptor.json`、`calculator-kit.lock.json`、`runtime/`、`calc-kit.css`）、`tools/oracles/index.json`（12 組獨立 Oracle）、`tools/batch-profile.json`、`tools/batch-probes.mjs`。`calc.js` 改為 `CalculatorKit` 單一權威薄轉接層（零重複費率表），並同步更新 `index.html`、`sw.js`、`offline.html`。
- **整合 `origin/main` v002**：保留 `origin/main`（`5079818`／`c01457e`）的 `history/v001.html`、`history/index.json` 與 `?` 彈窗內 `#helpShareApp` 按鈕，並移除違反 `stability-lint` 的原生 `window.prompt()`（改為複製剪貼簿＋Toast 回退）與 `encodeShareHash()` 私人財務欄位 URL 輸出（保留舊 `#s=` 連結唯讀還原）。
- **Parity Matrix 摘要**：
  - `preserved`：PT/EN 雙語與 `data-region="PT"`、Portaria 382/2025/1 與 457/2026/1 完整係數表、24 個月界線、DL 442-A/88 1989 前排除、HPP 12 個月與等比例重購零尾差守恆、50% 稅基與 CIRS Art. 68.º / 68.º-A 附加稅、非 HPP 忽略隱藏房貸、範例＋Undo、A4 列印、UTF-8 BOM CSV 防注入、`pt-mais-valias.state.v1` 與舊 `#s=` 讀取相容。
  - `corrected`：① **PT-MAIS-VALIAS-P1-001**（售日早於買日／空白／非法日期／非 2025–2026 年度）：改由引擎層直接撤回全部衍生金額（顯示 `—`、欄位標記 `aria-invalid` 與行內警示、停用 Share／Print／CSV，保留原輸入），取代原 v002 本機候選的 DOM 攔截補丁；② **`ext-236` 浮點尾差**：`3802124605 × 4.10` 舊版 IEEE-754 誤落至 `15588710880`，新 BigInt DAG 精確進位為 `15588710881`。
  - `improved`：手機切分頁自動捲回頁頂（`scrollY: 0`）；手機 Toast 改貼底避免遮擋 `#mobileMiniBar`。
- **驗收紀錄**：
  - `check-law-spec.mjs pt-mais-valias --require-r0-verified`：Pass（`R0-VERIFIED`）
  - 三方對拍（舊版 `HEAD:calc.js` × 新版 × 獨立 BigInt Oracle）：**2,000 / 2,000 通過**（4,000/4,000 不變量、0 退步、0 未決、1 筆舊浮點尾差修正 `ext-236`）＋ 12/12 突變攔截 ＋ 狀態遷移與回退演練 Pass
  - `node --test tools/verify.mjs`：**20/20 Pass**
  - `verify-calc-app.mjs pt-mais-valias --require-law-spec --smoke`：**ok: true**（12 Oracles、7 R230 probes、`stability-lint --strict` 0 error / 0 warn / 1 info、`stability-smoke` 8/8 gates）
  - 雙端截圖自評（評審團 2.1）：**`94 / 100`（0 P0/P1）**；桌機 `1280×800` `shRatio: 1.03`（2027-01-01 依法顯示年度覆核橫幅）、手機 `390×844` `shRatio: 1.26` / 結果頁 `1.20`、`scrollY: 0`、`<header>` `44–45px`、零水平溢出。
- **發布版本**：`v003`（`reviewDue` 維持 `2027-01-01`，未因換代順延）。
