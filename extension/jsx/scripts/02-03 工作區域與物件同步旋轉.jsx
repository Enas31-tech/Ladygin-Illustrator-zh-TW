/* 

  Program version: Adobe Illustrator CS5+
  Name: artboardsRotateWithObjects.jsx;

  Author: Alexander Ladygin, email: i@ladygin.pro
          Sergey Osokin, email: hi@sergosokin.ru

  Copyright (c) 2018
  www.ladyginpro.ru

*/

#target illustrator;
app.userInteractionLevel = UserInteractionLevel.DONTDISPLAYALERTS;

var scriptName = '工作區域與物件同步旋轉',
    scriptVersion = '1.2';

try {
    if (documents.length > 0) {
        var doc = app.activeDocument,
            currArt = doc.artboards[doc.artboards.getActiveArtboardIndex()],
            currArtNum = doc.artboards.getActiveArtboardIndex() + 1,
            lockedItems = new Array(),
            hiddenItems = new Array();

        // Create Main Window
        var dlg = new Window('dialog', '工作區域與物件同步旋轉' + ' ver.' + scriptVersion + ' \u00A9 www.ladyginpro.ru', undefined);
        dlg.orientation = 'column';
        dlg.alignChildren = ['fill', 'fill'];

        // Target radiobutton
        var slctTarget = dlg.add('panel', undefined, '旋轉目標？');
        slctTarget.orientation = 'column';
        slctTarget.alignChildren = 'left';
        slctTarget.margins = 20;
        var currArtRadio = slctTarget.add('radiobutton', undefined, '作用中工作區域 #' + currArtNum),
            allArtRadio = slctTarget.add('radiobutton', undefined, '全部' + doc.artboards.length + ' 個工作區域');
        currArtRadio.value = true;

        // Angle radiobutton
        var slctAngle = dlg.add('panel', undefined, '旋轉角度：');
        slctAngle.orientation = 'row';
        slctAngle.alignChildren = ['fill', 'fill'];
        slctAngle.margins = 20;
        var cwAngle = slctAngle.add('radiobutton', undefined, '順時針 90 度'),
            ccwAngle = slctAngle.add('radiobutton', undefined, '逆時針 90 度');
        cwAngle.value = true;

        // Buttons
        var btns = dlg.add('group');
        btns.alignChildren = ['fill', 'fill'];
        btns.margins = [0, 10, 0, 0];
        var cancel = btns.add('button', undefined, '取消', {name: 'cancel'});
        cancel.helpTip = '按 Esc 鍵關閉';
        cancel.onClick = function () { dlg.close(); }
        var ok = btns.add('button', undefined, '確定', {name: 'ok'});
        ok.helpTip = '按 Enter 鍵執行';
        ok.active = true;
        ok.onClick = okClick;

        selection = null;
        app.redraw();

        dlg.center();
        dlg.show();

        //Start
        function okClick() {
            // Saving information about locked & hidden pageItems
            saveItemsState();
            // Rotate active artboard or all artboards in document
            if (currArtRadio.value == true) {
                rotateArt(currArt);
            } else {
                for (var i = 0; i < doc.artboards.length; i++) {
                    doc.artboards.setActiveArtboardIndex(i);
                    rotateArt(doc.artboards[i]);
                }
            }
            // Restoring locked & hidden pageItems
            restoreItemsState();
            dlg.close();
        }
    } else {
        throw new Error(scriptName + '\n請先開啟文件再執行此工具。');
    }
} catch (e) {
    showError(e);
}

// Save information about locked & hidden pageItems
function saveItemsState() {
    for (var i = 0; i < doc.pageItems.length; i++) {
        var currItem = doc.pageItems[i];
        if (currItem.locked == true) {
            lockedItems.push(i);
            currItem.locked = false;
        }
        if (currItem.hidden == true) {
            hiddenItems.push(i);
            currItem.hidden = false;
        }
    }
}

// Restoring locked & hidden pageItems
function restoreItemsState() {
    for (var i = 0; i < lockedItems.length; i++) {
        var index = lockedItems[i];
        doc.pageItems[index].locked = true;
    }
    for (var j = 0; j < hiddenItems.length; j++) {
        var index = hiddenItems[j];
        doc.pageItems[index].hidden = true;
    }
}

// Main function for rotate artboard
function rotateArt(board) {
    app.coordinateSystem = CoordinateSystem.ARTBOARDCOORDINATESYSTEM;

    var artRect = [].concat(board.artboardRect),
        artWidth = artRect[2] - artRect[0],
        artHeight = -(artRect[3] - artRect[1]);
    deselect();
    doc.selectObjectsOnActiveArtboard();

    // Rotate artboard
    var newArtRect = [
        artRect[0] + artWidth / 2 - (artHeight / 2),
        artRect[1] - artHeight / 2 + (artWidth / 2),
        artRect[2] - artWidth / 2 + (artHeight / 2),
        artRect[3] + artHeight / 2 - (artWidth / 2)
    ];

    // Rotate objects
    for (var k = 0; k < selection.length; k++) {
        var bnds = selection[k].position,
            __width = selection[k].width,
            __height = selection[k].height,
            top = bnds[1] - artRect[1],
            left = bnds[0] - artRect[0];

        if (cwAngle.value == true) {
            // rotate 90 CW
            selection[k].rotate(-90, true, true, true, true, Transformation.CENTER);
            selection[k].position = [newArtRect[2] - __height + top, newArtRect[1] - left];
        } else {
            // rotate 90 CCW
            selection[k].rotate(90, true, true, true, true, Transformation.CENTER);
            selection[k].position = [newArtRect[0] - top, newArtRect[3] + left + __width];
        }
    }
    deselect();

    board.artboardRect = newArtRect;
}

function deselect() {
    selection = null;
}

function showError(err) {
    if (confirm(scriptName + '：發生未知錯誤。\n' +
        '是否查看詳細資訊？', true, '未知錯誤')) {
        alert(err + '：行號 ' + err.line, '指令碼錯誤', true);
    }
}