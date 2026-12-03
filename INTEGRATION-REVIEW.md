# V2.9 整合審查

- 32 個工具在 manifest、tools.js、host.jsx、實際檔名的對照一致且不重複。
- 36 個 JS/JSX 通過 Node 靜態語法檢查；這不等同 ExtendScript 執行驗證。
- 月曆自訂尺寸事件改為透過 calendarOriginalLabel 判斷，不再依賴固定索引。原版在無選取狀態會調整下拉選單，該情境及原有 splice 邏輯仍需實測。
- CEP 回傳的固定錯誤訊息中文化；Adobe 原生錯誤細節保留。
- 安裝完整性清單增加相對路徑檢查，防止使用絕對路徑及上層路徑。
- 更新 README 首頁版本及 38 個 payload 雜湊。
- integration-audit.json 列出 174 筆候選行（提示、視窗、下拉選單取值等），僅供後續人工檢查；不是全量翻譯完成報告。

## 阻礙
Chromium 的本機檔案頁面導覽被環境政策封鎖（ERR_BLOCKED_BY_ADMINISTRATOR），未完成瀏覽器互動與視覺測試。無 Windows PowerShell 5.1／Illustrator，不能驗證停駐、實際腳本運算及安裝回復。原有中文化仍可能存在動態文字、截斷及選項判斷問題。

## 下一步
先完成候選行人工審查及剩餘修正，再依 RC-CHECKLIST.md 集中驗收。
