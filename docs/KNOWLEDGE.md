# PT Property Mais-Valias 專案知識庫

## 🎯 願景、憲法與真人原話
- 地區限定 `(A)` 類硬法規 App（`data-region="PT"`），專為葡萄牙賣房資本利得稅（*Mais-Valias Imobiliárias*）提供 100% 本機離線、零上傳、可列印 A4 計算表的工具。
- 最高原則：**「真人比評審團更貴。減少真人的介入」**，所有計算以整數歐分（Euro cents）與 `Date.UTC()` 實作，絕不允許浮點尾差或時區 DST 誤差。

## 💡 給人看的技術真相與決策依據
- **2025 與 2026 兩套貨幣貶值係數表**：葡萄牙財政部每年於 10–11 月頒布賣出年度適用的 Portaria（2025 年出售適用 Portaria n.º 382/2025/1；2026 年出售適用 Portaria n.º 457/2026/1）。本工具依售出日期年份自動切換對應 Portaria，並在持有期嚴格大於 24 個月（`Date.UTC` 跨 24 個月曆日判斷）時才套用。
- **非居民 2023 年後平權規則**：過往非居民適用 28% 分離課稅（100% 稅基），但自 2023 年起依歐盟法院判例改與居民同樣適用「50% 計入稅基 + 強制併入累進稅率（Englobamento）」，因此計算器以 50% 稅基與 CIRS Art. 68.º 累進級距為主軸，並透過 `otherIncomeCents` 模擬併入影響。
- **非 HPP 還房貸臨時免稅期已屆滿**：*Mais Habitação*（Lei n.º 56/2023）允許出售第二屋還清自住房貸免稅的臨時措施已於 2024/12/31 結束，2025–2026 年不再適用；自住 HPP 重購門檻則依 DL n.º 57/2024 改為至少 12 個月稅務住所。

## ⭐ 核心決策與踩坑解法
- **整數歐分＋按比例分攤零尾差**：HPP 部分重購免稅計算採 `exemptGainCents = Math.round(grossGainCents * reinvestedCents / amountToReinvestCents)` 並以 `remainingGainCents = grossGainCents - exemptGainCents` 確保兩者總和嚴格等於 `grossGainCents`。
- **R105 `[hidden]` 與列印防護（R161）**：`style.css` 將 `[hidden] { display: none !important; }` 限制在 `@media screen` 內，同時保留 `#update[hidden] { display: none; }` 通過 `verify.mjs` 靜態檢查，確保手機任何分頁按列印皆直出完整 A4 表單。

## 📥 近期收件區
- `2027-01-01`（v003）：完成 A 軌 `calculator-kit` 同位取代（BigInt DAG＋12 組獨立 Oracle＋2,000 組三方對拍零未決差異），並抓出舊版浮點 `.5` 誤差（`ext-236`：`3802124605 × 4.10` 少 1 歐分）。
  - **關鍵踩坑**：① `engine.mjs` 先選 `ruleSets` 再驗日期順序，故 `calc.js` 轉接層先檢查 `sellDate < buyDate` 回報 `invalidDates`，再將非 2025–2026 銷售年明確標示為 `outOfWindow`；② `descriptor.json` 宣告 `privacy.share: "none"` 時，`stability-lint` 嚴禁保留 `encodeShareHash()` 私人資料輸出（僅保留舊 `#s=` 連結唯讀還原）；③ `#helpShareApp` 不可使用原生 `window.prompt()`。
  - **PT-MAIS-VALIAS-P1-001 已根治**：無效／倒置／超期日期一律撤回衍生數值為 `—` 並停用 Share/Print/CSV，保留使用者輸入且修正後即時恢復。
- 待轉正時項：補齊全 18 語 UI、執行 `PERSONA-QA.md` 黑盒驗貨，並檢視 2027 年新 Portaria／IRS 級距後再更新 `reviewDue` 並摘除 `Beta`。
