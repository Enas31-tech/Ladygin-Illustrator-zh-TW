# 隱私權與本機資料說明

本文件依 v3.0.0-beta.1 封裝程式靜態審查撰寫，非第三方安全稽核。

## Illustrator 工具箱
- CEP 面板以 localStorage 儲存收藏與最近使用紀錄（ladyginFavorites、ladyginRecent）。
- 多個 JSX 將工具設定寫入 Windows 使用者文件資料夾 `LA_AI_Scripts/`。個別工具可依操作讀取選定文件、資料夾、文字或物件，並修改設計文件。SVG 匯入會使用 Illustrator 可存取的暫存目錄。
- 安裝／解除安裝／還原在文件資料夾建立 `Ladygin_Backup_*`，含專案舊檔及路徑；管理啟動器將操作日誌寫入 `%LOCALAPPDATA%/LadyginToolbox/Logs/`。CEP 程式位於 `%APPDATA%/Adobe/CEP/extensions/com.ladygin.zhTW.toolbox`。
- 安裝會調整目前帳號的 CEP 12 PlayerDebugMode；解除安裝保留此全域設定及使用偏好。
- 本次對封裝程式的靜態檢查未發現專案主面板或安裝程式主動傳送遙測、上傳設計文件或聯網更新的明確呼叫；這不是所有執行路徑或 Illustrator、CEP、Adobe 本身的網路行為保證。

## 打賞頁及 GitHub
- 打賞頁不設表單、追蹤碼、第三方 CDN、支付 API 或自有資料庫。支付 QR 由維護者日後提供，轉帳在外部支付 App 完成，不經本頁處理。
- GitHub 網站及 Pages 的存取、GitHub CLI 登入與發布，以及支付服務商自身可能處理帳號、連線或交易資料，適用各服務商政策。打賞頁不控制這些服務。
- GitHub 發布工具會透過 GitHub CLI 取得已登入帳號及公開提交所需識別資料，不要求將 Token 填入腳本，也不把憑證寫入專案。CLI 自身的認證儲存依 GitHub CLI 設定。

## 管理及回報
本機備份可能含使用者名稱、完整路徑、自訂程式及設定。請勿直接上傳未審查的日誌、備份、設計檔、支付憑證、銀行帳戶資料、Token 或私人資訊。解除安裝後可由使用者自行清理不再需要的專案設定及日誌；保留需要的備份，勿刪除其他腳本共用設定。問題回報請先匿名化。
