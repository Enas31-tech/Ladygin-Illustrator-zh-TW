# Ladygin Illustrator Support Page — Template 1.0.9

狀態：付款素材整合修復分支／Draft PR，等待檢視與驗收。

## 變更內容

- 沿用使用者已驗證的 Chrome Bookmark Workspace 公開支持頁付款素材。
- 啟用 PayPal、中國信託商業銀行、臺灣銀行、中華郵政四種方式。
- PayPal 沿用來源專案原有 QR 圖片及固定付款連結。
- 銀行／郵局 QR 圖片直接引用來源 Repository 的公開原始圖片，不重新生成、不修改圖片。
- 前端只允許載入指定來源 Repository 的四張 PNG，PayPal 付款連結只允許原有 PayPal 付款網域。
- 保留自願支持說明、免費功能說明及返回專案首頁連結。

## 素材來源

來源：Enas31-tech/Chrome-Bookmark-Workspace，support/assets/。
PayPal URL：https://www.paypal.com/ncp/payment/TGQYT6FMRA7J4

## 驗收項目

- [ ] 四種付款方式均可切換
- [ ] 四張 QR 圖片均能載入並可開啟原圖
- [ ] PayPal 按鈕開啟原有付款頁
- [ ] 桌面與手機版排版正常
- [ ] 返回專案首頁連結正常
- [ ] 支持說明仍明確表示自願且不影響免費功能
- [ ] GitHub Pages 部署後檢查正式頁面

## 範圍

只修改 support/ 目錄。未修改根目錄首頁、CEP 面板、安裝程式、Beta.1 套件、Release、Tag 或 SHA256。
