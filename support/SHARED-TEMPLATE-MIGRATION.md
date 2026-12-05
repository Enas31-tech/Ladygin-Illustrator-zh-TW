# Ladygin Illustrator Support Page — Template 1.0.9

狀態：修復分支／Draft PR，等待檢視與驗收。此頁以 Enas31-tech/Support-Page-Template 的 1.0.9 為基礎。

## 修復內容

- 將錯誤複製的 Chrome Bookmark Workspace 首頁內容，替換為獨立支持頁模板。
- 保留 Ladygin Illustrator 專案名稱、相對首頁連結與自願支持說明。
- payments.js 固定為空陣列；目前不顯示付款方式。
- 不包含任何 QR 圖片、付款連結或收款帳號；移除原先誤放的 PayPal QR 圖片。
- 共用 support.js 移除固定 PayPal 收款網址及付款連結輸出分支。
- 所有功能仍免費使用，支持與功能解鎖無關。

## 檔案範圍

只修改或新增 support/ 目錄內的支持頁檔案。未修改根目錄首頁、CEP panel、installer、Beta.1 package、Release、Tag 或 SHA256。

## 驗收項目

- [ ] 支持頁正常載入，樣式與互動腳本路徑正確
- [ ] 付款方式清單不顯示，頁面顯示「目前尚未開放收款」
- [ ] 頁面不出現 QR 圖片或付款連結
- [ ] 返回專案首頁連結指向 ../
- [ ] 手機與桌面排版正常
- [ ] GitHub Pages 部署後再次確認正式頁面

## 版本與差異

- 共用模板版本：1.0.9
- 本專案覆寫 config.js、payments.js，確保不啟用任何收款方式。
- 本專案的 support.js 移除 PayPal 固定付款網址／按鈕分支；其他通用安全檢查與無付款方式 fallback 保留。