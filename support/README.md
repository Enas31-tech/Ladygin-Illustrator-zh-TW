# Ladygin Illustrator｜自願支持頁

本頁與 Illustrator CEP 面板、安裝程式及發行套件分離。支持完全自願，不影響任何免費功能。

## 目前狀態

- 模板版本：1.0.9（依共用 Support Page Template 專案）
- 付款狀態：全部停用，尚未開放收款。
- 付款方式：support/payments.js 為空陣列，沒有任何可顯示的付款方式。
- 付款素材：本頁不包含 QR 圖片、收款連結或付款帳號。
- 功能使用：Ladygin Illustrator 所有功能仍可免費使用，無須付款。

## 檔案結構

- index.html：支持頁結構。
- config.js：本專案頁面文案及返回首頁設定。
- payments.js：付款方式設定，目前為空陣列。
- assets/support.css、assets/support.js：共用模板 1.0.9 的樣式與互動程式（已移除 PayPal 固定收款連結）。
- TEMPLATE-VERSION：記錄採用的共用模板版本。

## 未來如需開放收款

必須先取得本專案所有者核准，並由收款人本人提供及核實本專案專屬的官方收款資訊與 QR 素材。不可挪用其他專案素材、建立假 QR 或推測收款對象。確認前，payments.js 維持空陣列，且不提交付款素材。

## 範圍與安全

此頁不使用付款 API、後端、分析追蹤、外部字型或第三方執行期依賴。此整合不修改 CEP 面板、安裝程式、Beta.1 套件、Release、Tag 或 SHA256。