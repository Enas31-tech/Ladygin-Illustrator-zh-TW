<div align="center">

<img src="assets/readme/banner.svg" alt="Illustrator Toolbox 獨立品牌橫幅" width="960">

# Illustrator 中文工具箱

**讓設計更專注，讓操作更簡單。**

`v3.0.0-beta.1` · `MIT` · `32 個工具` · `繁體中文`

<a href="https://github.com/Enas31-tech/Ladygin-Illustrator-zh-TW/releases/download/v3.0.0-beta.1/Illustrator-Toolbox-zh-TW-v3.0.0-beta.1-Windows.zip"><img src="assets/readme/download.svg" alt="立即下載 Windows 安裝包" width="240"></a>
<a href="https://enas31-tech.github.io/Ladygin-Illustrator-zh-TW/support/"><img src="assets/readme/coffee.svg" alt="請我喝咖啡" width="240"></a>

[**下載 Windows 安裝包**](https://github.com/Enas31-tech/Ladygin-Illustrator-zh-TW/releases/download/v3.0.0-beta.1/Illustrator-Toolbox-zh-TW-v3.0.0-beta.1-Windows.zip)　·　[**☕ 請我喝咖啡**](https://enas31-tech.github.io/Ladygin-Illustrator-zh-TW/support/)

[專案網站](https://enas31-tech.github.io/Ladygin-Illustrator-zh-TW/) · [所有版本](https://github.com/Enas31-tech/Ladygin-Illustrator-zh-TW/releases) · [中文操作手冊](TOOL-GUIDE.md) · [SHA256 校驗檔](https://github.com/Enas31-tech/Ladygin-Illustrator-zh-TW/releases/download/v3.0.0-beta.1/SHA256SUMS.txt)

Windows 11 / Illustrator 2026 / CEP 12 · 公開測試版

</div>

---

以 Alexander Ladygin 的 [Illustrator Scripts](https://github.com/alexander-ladygin/illustrator-scripts) 為基礎的非官方繁體中文工具集。32 個實用工具、可停駐面板、五大分類、中英文搜尋、收藏、最近使用與雙擊執行。免費開源；原始授權及第三方聲明見下方。

## 核心特色

| 功能 | 說明 |
|:--|:--|
| 可停駐式面板 | 浮動或整合至 Illustrator 工作區 |
| 繁體中文介面 | 降低英文腳本使用門檻 |
| 搜尋與收藏 | 快速找到常用工具，保留最近使用紀錄 |
| 雙擊執行 | 減少重複開啟工具的步驟 |
| 安裝管理 | 支援雙擊安裝、備份、解除安裝及還原 |

## 下載與安裝

**[直接下載 Windows 安裝包](https://github.com/Enas31-tech/Ladygin-Illustrator-zh-TW/releases/download/v3.0.0-beta.1/Illustrator-Toolbox-zh-TW-v3.0.0-beta.1-Windows.zip)** 或前往 [版本發布頁](https://github.com/Enas31-tech/Ladygin-Illustrator-zh-TW/releases/tag/v3.0.0-beta.1)。原始碼 ZIP 主要供開發與維護。下載後可依 `SHA256SUMS.txt` 核對檔案，雜湊不等於數位簽章。

1. 完整解壓 ZIP，儲存文件並關閉 Illustrator。
2. 雙擊 `Install.cmd`，以目前 Windows 帳號接受 UAC；閱讀未簽章警告後輸入 Y。
3. 安裝會備份及清理指定歷史版本內容；重新啟動 Illustrator。
4. 從「視窗 → 延伸功能 → Illustrator 中文工具箱」開啟；雙擊清單工具或按執行。

`Verify.cmd`：核對安裝檔案；`Uninstall.cmd`：移除面板並備份；`Restore.cmd`：選擇文件資料夾中 `Ladygin_Backup_*` 的 state.json 還原。日誌在 `%LOCALAPPDATA%/LadyginToolbox/Logs/`。勿以其他帳號提升權限。PowerShell Bypass 僅作用於該次程序。

## 32 個工具｜五大功能分類

| 分類 | 工具數 |
|---|---:|
| 排版與排列 | 7 |
| 工作區域與圖層 | 6 |
| 路徑與物件編輯 | 7 |
| 創意與特效 | 6 |
| 實用工具與文件管理 | 6 |

[完整中文操作手冊](TOOL-GUIDE.md) · [常見問題](FAQ.md) · [更新紀錄](CHANGELOG.md) · [後續規劃](ROADMAP.md)

## 安全、測試與限制

本版 CEP 未簽章，安裝會啟用目前帳號的全域 CSXS.12 PlayerDebugMode，可能允許其他未簽章 CEP 外掛載入。解除安裝不會自動關閉，以免影響其他擴充功能。請閱讀 [安全政策](SECURITY.md)、[使用與免責聲明](DISCLAIMER.md)、[隱私權說明](PRIVACY.md)，並先備份設計文件。個別腳本仍有模態視窗及英文介面。

2026-12-02 使用者回報 Beta.1 實機測試 OK；未提供逐工具、解除安裝、還原及失敗回滾的詳細測試紀錄。此次首次發布文件補強未修改原已測試的執行程式。其他 Illustrator 版本、macOS、正式簽章及所有動態字串仍未驗證。詳細見 [驗收清單](RC-CHECKLIST.md) 與驗證紀錄。

## ☕ 請我喝咖啡

[**☕ 請我喝咖啡**](https://enas31-tech.github.io/Ladygin-Illustrator-zh-TW/support/) · [打賞頁設定說明](support/README.md) · 打賞完全自願，不影響免費使用。本次保留臺灣 Pay（臺灣銀行／中華郵政）、街口支付的配置位置，尚未提供實際收款 QR，所有方式均停用。專案網站及打賞頁已部署至 GitHub Pages。

## 問題回報、授權及致謝

[貢獻指南](CONTRIBUTING.md) · [安全回報](SECURITY.md) · [原始 MIT 授權](LICENSE) · [署名及修改聲明](NOTICE.md) · [第三方聲明](THIRD-PARTY-NOTICES.md)。保留所有原作者署名；本專案不隸屬 Adobe 或上游作者。第三方個別授權仍需發布者確認，詳見第三方聲明。
