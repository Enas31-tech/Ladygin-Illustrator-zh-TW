# 首次發布與後續更新

本版本為公開測試版 `v3.0.0-beta.1`，首次發布前請確認 [第三方授權](THIRD-PARTY-NOTICES.md)、[安全說明](SECURITY.md)、[使用聲明](DISCLAIMER.md) 及欲公開的檔案。

## 首次發布
交付給維護者的獨立發布包包含 `Publish-GitHub.cmd`、PowerShell 腳本、`repository/`、`release/` 及發布清單。解壓完整外層 ZIP，安裝官方 Git 與 GitHub CLI，雙擊入口。CLI 會請你登入 GitHub；確認正確帳號、Repository 名稱及公開授權後才會建立或使用空的公開 Repository、推送 main、建立 Beta.1 草稿 Release 及上傳 Windows ZIP、原始碼 ZIP、SHA256SUMS.txt。發布草稿需再次確認；不要求管理員權限，也不把 Token 寫入專案。GitHub Pages 及私密漏洞回報均為可選操作。

若選擇啟用 Pages，來源為 main / 根目錄，實際支援頁網址會在發布工具顯示（站點建置可能非即時）。首次發布收款方式全數停用。未啟用 Pages 前可以在本機開啟 `support/index.html`。

## 後續更新
先 clone 自己的 Repository，再建立功能分支、修改、驗證、提交及 PR。不要用首次發布工具覆蓋非空 Repository、force-push 或覆寫已發布 tag／資產。程式變更應建立新版本；打賞頁內容可獨立更新 main，不更改歷史安裝包或歷史雜湊。

## 驗證
在原始碼根目錄執行 `python tests/release_check.py`，並執行 `node tests/host_mock_test.js`（需要 Python / Node）。這些是靜態完整性及主機模擬，不代表 Illustrator、CMD、回滾或真實付款實機測試。

## 發布失敗
第一次操作可能因網路、GitHub 權限或 GitHub Pages 政策而部分完成。檢查自己的 Repository、main、Releases 草稿，手動補齊缺失步驟；不要重複建立同名 Repository 或刪除既有資料。使用外層發布包說明中的安全續作方式。
