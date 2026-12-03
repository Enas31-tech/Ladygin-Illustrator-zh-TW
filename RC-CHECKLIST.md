# Beta 1 追加驗收

- [ ] 中文及空格路徑雙擊安裝、UAC 取消及同帳號檢查
- [ ] 雙擊工具只執行一次，收藏按鈕不觸發執行
- [ ] Verify、Uninstall、Restore 與失敗回滾
- [ ] 確認未簽章警告及使用者設定保留

# V3.0 RC 實機驗收清單

測試環境：Windows 11、Illustrator 2026 (30.x)、Windows PowerShell 5.1、CEP 12。先備份設計文件，使用測試文件，不使用正式加工檔。

## 安裝與回復
- [ ] 從已安裝 V2.1/V2.2 升級；舊版自訂指令檔消失、Adobe 原生指令檔保留。
- [ ] 全部 38 個 payload 檔案通過 SHA256 驗證。
- [ ] 以獨立測試環境驗證安裝中斷、回滾、解除安裝、還原、同名衝突。
- [ ] 確認全域 CEP PlayerDebugMode 的變更與風險；正式發布前完成簽章策略。

## 面板
- [ ] 視窗 → 延伸功能只有本專案的一個面板入口。
- [ ] 面板可浮動、停駐、調整尺寸、合併至工作區；畫布仍可操作。
- [ ] 執行後面板保持開啟；可連續執行、取消、再執行。
- [ ] 中文及英文搜尋、五大分類、收藏保存、最近使用、空結果、錯誤狀態。
- [ ] 230/340/650 px 寬度無重要文字截斷。

## 工具逐一驗收
每個工具檢查：正常輸入、無效選取、取消不修改文件、預覽、執行結果、復原（依工具原有能力）、全部可見文字與次級視窗。若原工具不支援其中功能，標註不適用。

- [ ] 01-01 進階物件對齊（alignEx.jsx）
- [ ] 01-02 環形物件排列（circular.jsx）
- [ ] 01-03 批次複製物件（duplicator.jsx）
- [ ] 01-04 區域填充排列（fillinger.jsx）
- [ ] 01-05 網格排列（griddder.jsx）
- [ ] 01-06 多物件整齊排列（harmonizer.jsx）
- [ ] 01-07 物件分組與套版（setMaker.jsx）
- [ ] 02-01 工作區域物件移至新圖層（artboardItemsMoveToNewLayer.jsx）
- [ ] 02-02 工作區域與物件同步縮放（artboardsResizeWithObjects.jsx）
- [ ] 02-03 工作區域與物件同步旋轉（artboardsRotateWithObjects.jsx）
- [ ] 02-04 依選取物件建立工作區域（createArtboardsFromTheSelection.jsx）
- [ ] 02-05 建立工作區域矩形（createRectangleOnArtboard.jsx）
- [ ] 02-06 裁切工作區域外物件（cropulka.jsx）
- [ ] 03-01 底層剪裁遮色片（clippBottom.jsx）
- [ ] 03-02 修復複合路徑（compoundFix.jsx）
- [ ] 03-03 路徑內縮偏移（minusOffset.jsx）
- [ ] 03-04 物件切片（niceSlice.jsx）
- [ ] 03-05 拼圖剪裁工具（puzzleClipper.jsx）
- [ ] 03-06 批次替換物件（replaceItems.jsx）
- [ ] 03-07 任意角點圓角（round_any_corner.jsx）
- [ ] 04-01 爆炸效果工具（bigBang.jsx）
- [ ] 04-02 自動建立月曆（calendarikko.jsx）
- [ ] 04-03 長陰影效果（long_shadow.jsx）
- [ ] 04-04 隨機虛線效果（random-dash.jsx）
- [ ] 04-05 物件隨機變化（randomus.jsx）
- [ ] 04-06 故障藝術效果（rich_glitch.jsx）
- [ ] 05-01 批次編輯文字（batchTextEdit.jsx）
- [ ] 05-02 關閉其他文件（forceCloseOtherDocuments.jsx）
- [ ] 05-03 SVG程式碼匯入（inlineSVGToAI.jsx）
- [ ] 05-04 文件最佳化清理（optimizero.jsx）
- [ ] 05-05 多功能輔助工具（smallWorker.jsx）
- [ ] 05-06 跨文件色票轉移（transferSwatches.jsx）

## 退出條件
重要功能與資料安全測試均通過；所有殘留非中文 UI 文字已翻譯或有明確例外理由；Windows 安裝回復測試通過；簽章策略確認。未滿足時只能發布預覽或 RC，不標記正式穩定版。
