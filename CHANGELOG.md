# v3.0.0-beta.1

新增雙擊管理入口、日誌、同帳號提升權限檢查及工具雙擊執行。候選包尚未實機驗收。

## V3.0.0-rc.1
- 修正月曆無選取物件時的選單移除方式，保留原始設定索引。
- 中文化文件錯誤與資料夾選擇提示，修正 SVG 錯誤處理未定義名稱。
- 修正排列工具尺寸排序標籤、加寬對齊下拉選單。
- CEP 呼叫結束後恢復 Illustrator 原有警告顯示設定；增加 payload 連結檢查。
- 36 個 JS/JSX 靜態語法檢查、38 個 payload 雜湊、主機模擬測試通過。實機尚未測試。

## V2.9.0-preview.1
- 整合映射檢查、月曆參數判斷修正、CEP 錯誤中文化及 payload 路徑檢查。
- 增加整合審查報告與 RC 驗收清單。

## V2.6.0-preview.1

新增安裝前後雜湊驗證、備份驗證、錯誤回滾、解除安裝與還原衝突檢查。

# V2.5.0-preview.1

- 面板排版、工具說明、收藏快捷操作及搜尋改善。
- 關閉其他文件前確認。
- 保留 V2.4 腳本及 CEP 架構。

# V2.4.0-preview.1

- 月曆選單中文顯示與原始參數對照。
- 補齊部分懸停提示與警告，修正取消輸入的空值處理。
- 32 個 JSX 一般 JavaScript 靜態語法檢查通過，尚未實機驗證。

## 2.3.0-preview.1

- 追加視窗標題、提示、下拉選單中文化；以索引保留原參數。
- 保留 CEP 面板與安裝備份機制。
- 未完成月曆等複雜介面及 Illustrator 實機驗證。

# V2.2.0-preview.1

隱藏面板顯示序號，保留原始 ID 與收藏順序。翻譯可辨識的按鈕文字，網格排列及故障藝術下拉選單保留原始運算代碼。尚未全面翻譯或實機驗證。沿用 V2.1 備份清理安裝程式。

## v2.1.0-preview.2
- Fix Windows PowerShell 5.1 JSON array enumeration in installer preflight.

# Changelog

## 2.1.0-preview.1
- CEP Panel replaces ScriptUI launcher.
- Backup and removal of enumerated legacy menu files and dedicated folders.
- SHA256 verification, restore and debug setting documentation.
- Windows / Illustrator runtime testing pending.


## V2.7.0-preview.1
V2.7.0-preview.1：修訂 30 處，涉及 11 個檔案；掃描 33 個腳本及程式庫；語法檢查 36/36。修正月曆自訂尺寸選項仍比較英文的問題。尚未完成長行及動態字串人工審查，未實機驗證。
詳細紀錄：`localization-v27.json`。

## V2.8.0-preview.1
- 擴充 32 個工具操作手冊、前置條件、風險及應用案例。
- 更新版本資訊及封裝雜湊。

## 首次發布文件補強（Beta.1）
2026-12-02 使用者回報 Beta.1 實機測試 OK；沒有逐項明細，不等同全部 32 個工具、安裝失敗回滾及還原均已驗收。本次保持 extension/ 與安裝、移除、還原、驗證程式不變，補強授權、免責、隱私、安全、FAQ、回報範本、GitHub 發布工具及打賞靜態頁。未簽章與第三方個別授權確認仍為限制。
