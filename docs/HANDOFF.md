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
