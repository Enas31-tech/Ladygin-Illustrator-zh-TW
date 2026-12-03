# 貢獻指南

請先讀 README、TOOL-GUIDE、SECURITY、ROADMAP。一般問題可透過 Issues 回報，附版本、Illustrator 版本、Windows 版本、工具名稱、重現步驟、預期／實際結果；若含敏感資訊先遮蔽。安全漏洞依 SECURITY 私下回報。

提交修改時，保持工具 ID、檔名映射、原作者署名、授權及既有運算行為。中文化請分離顯示文字與內部參數，避免批次取代。單一 PR 聚焦一項改動；更新 CHANGELOG 及驗證紀錄。未實測不得聲稱驗收完成。修改 extension/ 後需重算 payload-sha256.json 並重建安裝包，不能直接更改而沿用舊雜湊。
