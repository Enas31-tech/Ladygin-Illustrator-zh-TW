var tools = [
  {
    "original": "alignEx.jsx",
    "localized": "01-01 進階物件對齊.jsx",
    "description": "依選取範圍、關鍵物件或工作區域對齊物件。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "circular.jsx",
    "localized": "01-02 環形物件排列.jsx",
    "description": "將選取物件沿圓周排列，可設定角度及偏移。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "duplicator.jsx",
    "localized": "01-03 批次複製物件.jsx",
    "description": "依方向、數量及間距建立物件副本。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "fillinger.jsx",
    "localized": "01-04 區域填充排列.jsx",
    "description": "使用其他物件填充指定路徑區域。",
    "hint": "選取填充範圍及來源物件；範圍須為路徑或複合路徑。"
  },
  {
    "original": "griddder.jsx",
    "localized": "01-05 網格排列.jsx",
    "description": "依欄列與間距排列副本，可設定裁切標記。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "harmonizer.jsx",
    "localized": "01-06 多物件整齊排列.jsx",
    "description": "依欄數、間距及排序條件整理多個物件。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "setMaker.jsx",
    "localized": "01-07 物件分組與套版.jsx",
    "description": "依欄列組合物件，可建立對應工作區域。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "artboardItemsMoveToNewLayer.jsx",
    "localized": "02-01 工作區域物件移至新圖層.jsx",
    "description": "將指定工作區域上的物件移至新圖層。",
    "hint": "先開啟文件。"
  },
  {
    "original": "artboardsResizeWithObjects.jsx",
    "localized": "02-02 工作區域與物件同步縮放.jsx",
    "description": "同步調整工作區域與其中物件的尺寸。",
    "hint": "先開啟文件。"
  },
  {
    "original": "artboardsRotateWithObjects.jsx",
    "localized": "02-03 工作區域與物件同步旋轉.jsx",
    "description": "將指定工作區域及物件旋轉 90 度。",
    "hint": "先開啟文件。"
  },
  {
    "original": "createArtboardsFromTheSelection.jsx",
    "localized": "02-04 依選取物件建立工作區域.jsx",
    "description": "依選取物件或選取範圍建立工作區域。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "createRectangleOnArtboard.jsx",
    "localized": "02-05 建立工作區域矩形.jsx",
    "description": "依指定工作區域建立矩形。",
    "hint": "先開啟文件。"
  },
  {
    "original": "cropulka.jsx",
    "localized": "02-06 裁切工作區域外物件.jsx",
    "description": "裁切超出工作區域的內容，可能點陣化部分物件。",
    "hint": "先開啟文件。",
    "warning": "此操作可能改變原始內容，請先備份。"
  },
  {
    "original": "clippBottom.jsx",
    "localized": "03-01 底層剪裁遮色片.jsx",
    "description": "使用底層物件建立剪裁遮色片。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "compoundFix.jsx",
    "localized": "03-02 修復複合路徑.jsx",
    "description": "修正複合路徑內含群組等問題。",
    "hint": "先開啟文件。",
    "warning": "此操作可能改變原始內容，請先備份。"
  },
  {
    "original": "minusOffset.jsx",
    "localized": "03-03 路徑內縮偏移.jsx",
    "description": "建立向內偏移的路徑。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "niceSlice.jsx",
    "localized": "03-04 物件切片.jsx",
    "description": "將物件分割成切片。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "puzzleClipper.jsx",
    "localized": "03-05 拼圖剪裁工具.jsx",
    "description": "將底層物件複製到上層形狀的遮色片中。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "replaceItems.jsx",
    "localized": "03-06 批次替換物件.jsx",
    "description": "使用指定來源替換選取物件。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "round_any_corner.jsx",
    "localized": "03-07 任意角點圓角.jsx",
    "description": "調整路徑角點的圓角。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "bigBang.jsx",
    "localized": "04-01 爆炸效果工具.jsx",
    "description": "對物件產生分散效果。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "calendarikko.jsx",
    "localized": "04-02 自動建立月曆.jsx",
    "description": "依年份、語言及版型建立月曆。",
    "hint": "先開啟文件。"
  },
  {
    "original": "long_shadow.jsx",
    "localized": "04-03 長陰影效果.jsx",
    "description": "建立長陰影效果。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "random-dash.jsx",
    "localized": "04-04 隨機虛線效果.jsx",
    "description": "變化筆畫虛線設定。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "randomus.jsx",
    "localized": "04-05 物件隨機變化.jsx",
    "description": "隨機改變物件色彩、縮放、旋轉、透明度或位置。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "rich_glitch.jsx",
    "localized": "04-06 故障藝術效果.jsx",
    "description": "將物件切片並偏移，建立故障藝術效果。",
    "hint": "先開啟文件並依工具需求選取物件。"
  },
  {
    "original": "batchTextEdit.jsx",
    "localized": "05-01 批次編輯文字.jsx",
    "description": "一次編輯多個文字框內容。",
    "hint": "先選取文字框。"
  },
  {
    "original": "forceCloseOtherDocuments.jsx",
    "localized": "05-02 關閉其他文件.jsx",
    "description": "關閉作用中文件以外的文件，不儲存變更。",
    "hint": "先開啟文件。",
    "warning": "其他文件將直接關閉且不儲存，請先儲存所有文件。"
  },
  {
    "original": "inlineSVGToAI.jsx",
    "localized": "05-03 SVG程式碼匯入.jsx",
    "description": "將 SVG 程式碼匯入 Illustrator。",
    "hint": "先開啟文件。"
  },
  {
    "original": "optimizero.jsx",
    "localized": "05-04 文件最佳化清理.jsx",
    "description": "依選項清理文件中的物件。",
    "hint": "先開啟文件。",
    "warning": "此操作可能改變原始內容，請先備份。"
  },
  {
    "original": "smallWorker.jsx",
    "localized": "05-05 多功能輔助工具.jsx",
    "description": "提供多種物件輔助操作。",
    "hint": "先開啟文件。"
  },
  {
    "original": "transferSwatches.jsx",
    "localized": "05-06 跨文件色票轉移.jsx",
    "description": "將另一文件的色票複製到作用中文件。",
    "hint": "先開啟來源及目的文件。"
  }
];
