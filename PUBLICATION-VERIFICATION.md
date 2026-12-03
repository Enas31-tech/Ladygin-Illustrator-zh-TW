# 首次公開發布封裝驗證｜v3.0.0-beta.1

- 原先兩份 Beta.1 壓縮包與本次專案比對：51 個凍結檔案（extension/ 38 個、安裝管理入口、manifest、payload 雜湊及原始授權等）逐位元完全相同。
- upstream/ 共 36 個原始檔未修改。
- 38 個 payload SHA256、32 個工具對照、manifest 版本及必要文件：通過。
- CEP 主機模擬測試：通過（呼叫、無效識別碼、遺失腳本、例外與警告設定恢復）。
- 打賞頁 JavaScript 語法與 DOM 模擬：通過（預設停用、遺失資產、有效本機圖片事件、缺少收款人、無效網址、重複 ID）。HTML 引用的靜態資源存在，預設不包含任何 QR PNG 或遠端載入資源。模擬不驗證實際付款。
- 瀏覽器 Chromium 導航本機 HTTP 遭環境管理政策拒絕（ERR_BLOCKED_BY_ADMINISTRATOR）；未完成視覺、手機版或實際瀏覽器互動驗收。
- Git 本地暫存及換行保護：測試 Windows 常見 autocrlf=true 設定，暫存位元組與原檔一致（Git Linux 模擬）；不是 Windows Git 實測。
- GitHub CLI 發布工具：依官方 CLI 與 Pages REST 文件設計；Windows PowerShell / GitHub 登入、建立 Repository、推送、Release、Pages 與私密漏洞回報尚未實機執行。
- 使用者於 2026-12-02 回報舊 Beta.1 實機測試 OK，未提供 32 個工具逐項或回滾／移除／還原測試明細。本次未更動 Illustrator 執行程式，不冒稱重新實測。
- 上游 LICENSE 保留；第三方個別再散布及修改權利須由發布者確認。CEP 仍未簽章。
- 未生成或插入虛構收款資訊；打賞需維護者實際提供、核對並啟用。
