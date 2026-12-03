/* 

  Program version: Adobe Illustrator CS5+
  Name: inlineSVGToAI.jsx;

  Author: Alexander Ladygin, email: i@ladygin.pro
  Thanks for refactoring and testing - Sergey Osokin, email: hi@sergosokin.ru
  Copyright (c) 2018

  ***

  Instruction for use:
    1. Run script
    2. Paste your svg code in textarea
    3. Press button "Paste"
*/

#target illustrator
app.userInteractionLevel = UserInteractionLevel.DONTDISPLAYALERTS;

function main() {
  if (app.documents.length == 0) {
    alert("錯誤：\n請開啟文件後再試一次。");
    return;
  }
  uiDialog().show();
}

// Create dialog window
function uiDialog() {
  var win = new Window("dialog", "SVG程式碼匯入 \u00A9 www.ladyginpro.ru", undefined),
    winPanel = win.add("panel");
    winPanel.alignChildren = ['fill', 'fill'];

  // Field for pasting the SVG code
  var winSVGCodeTitle = winPanel.add("statictext", [0, 0, 200, 15], "請貼上 SVG 程式碼："),
    SVGCode = winPanel.add("edittext", [0, 0, 200, 50], "", { multiline: true, scrolling: true }),
    insertOpen = winPanel.add("checkbox", undefined, '透過開啟方式插入');
  insertOpen.value = true;
  SVGCode.active = true; // Set state

  // Buttons
  var winButtonsGroup = win.add("group"),
    closeButton = winButtonsGroup.add("button", [0, 0, 100, 30], "取消", {name: 'cancel'}),
    pasteButton = winButtonsGroup.add("button", [0, 0, 100, 30], "貼上");


  // Close window
  closeButton.onClick = function () {
    win.close();
  };

  // Paste button action
  pasteButton.onClick = function () {
    var code = SVGCode.text;
    if (code) {
      importSVG(code);
      win.close();
    } else {
      alert("尚未輸入 SVG 程式碼。");
    }
  };

  function importSVG(string) {
    var svgFileName = "inlineSVGtoAI.svg",
      svgFile = new File("" + Folder.temp + "/" + svgFileName),
      backDoc = activeDocument;
  
    svgFile.open("w");
    svgFile.write(string);
    svgFile.close();
    if (!insertOpen.value && (activeDocument.importFile instanceof Function)) {
      activeDocument.importFile(svgFile, false, false, false);
    }
      else {
        app.open(svgFile);
        var l = activeDocument.layers,
        i = l.length;
        while (i--) { l[i].hasSelectedArtwork = true; }
        app.copy();
        activeDocument.close(SaveOptions.DONOTSAVECHANGES);
        backDoc.activate();
        app.paste();
      }
    $.sleep(500);
    svgFile.remove();
  }

  return win;
}


function showError(err) {
  if (confirm("SVG 程式碼匯入" + "：發生未知錯誤。\n" +
    "是否查看詳細資訊？", true, "未知錯誤")) {
    alert(err + "：行號 " + err.line, "指令碼錯誤", true);
  }
}

try {
  main();
} catch (e) {
  showError(e);
}