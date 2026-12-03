$ErrorActionPreference = 'Stop'
function Assert-Closed { if (Get-Process Illustrator -ErrorAction SilentlyContinue) { throw 'Save and close Illustrator first.' } }
function Get-PanelPath { Join-Path $env:APPDATA 'Adobe\CEP\extensions\com.ladygin.zhTW.toolbox' }
function New-Backup { $b=Join-Path ([Environment]::GetFolderPath('MyDocuments')) ('Ladygin_Backup_'+[guid]::NewGuid().ToString('N')); New-Item -ItemType Directory -Path $b | Out-Null; $b }
function Get-TreeHash($path) {
    if (Test-Path -LiteralPath $path -PathType Leaf) { return (Get-FileHash -LiteralPath $path).Hash }
    $lines=@(Get-ChildItem -LiteralPath $path -Recurse -File -Force | Sort-Object FullName | ForEach-Object { $_.FullName.Substring($path.Length)+'|'+(Get-FileHash -LiteralPath $_.FullName).Hash })
    return ($lines -join "`n")
}
function Assert-NoLinks($path) {
    $items=@(Get-Item -LiteralPath $path -Force); if ($items[0].PSIsContainer) { $items+=@(Get-ChildItem -LiteralPath $path -Recurse -Force) }
    if (@($items | Where-Object { $_.Attributes -band [IO.FileAttributes]::ReparsePoint }).Count) { throw "Reparse point: $path" }
}
function Copy-Verified($from,$to) {
    Assert-NoLinks $from
    if (Test-Path -LiteralPath $to) { throw "Destination exists: $to" }
    New-Item -ItemType Directory -Path (Split-Path $to -Parent) -Force | Out-Null
    Copy-Item -LiteralPath $from -Destination $to -Recurse -Force
    if ((Get-TreeHash $from) -cne (Get-TreeHash $to)) { throw "Backup hash mismatch: $from" }
}
function Get-LegacyPaths {
    $root='C:\Program Files\Adobe\Adobe Illustrator 2026'; $menu=Join-Path $root 'Presets\zh_TW\指令檔'
    $parsed=ConvertFrom-Json -InputObject (Get-Content -LiteralPath (Join-Path $PSScriptRoot 'manifest.json') -Raw -Encoding UTF8)
    $m=@(foreach($entry in $parsed){$entry})
    if ($m.Count -ne 32) {throw 'Invalid manifest count.'}
    foreach($t in $m){foreach($n in @($t.original,$t.localized)){if([IO.Path]::GetFileName($n) -cne $n -or $n -notlike '*.jsx'){throw 'Invalid filename.'}; Join-Path $menu $n}}
    foreach($n in @('00 Illustrator 中文工具箱.jsx','Illustrator 中文工具箱.jsx','libraries\AI_PS_Library.js')){Join-Path $menu $n}
    Join-Path $root 'Presets\zh_TW\Scripts\Ladygin Scripts'
    Join-Path $root 'Presets\zh_TW\Scripts\AI_Test_Menu.jsx'
    Join-Path $root 'Support Files\Contents\Windows\Scripts\Creold Scripts'
    Join-Path ([Environment]::GetFolderPath('CommonProgramFiles')) 'Ladygin-Illustrator-zh-TW\scripts'
}
function Save-State($backup,$state) { $state | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath (Join-Path $backup 'state.json') -Encoding UTF8 }
function Assert-Payload($src) {
    Assert-NoLinks $src
    $hashes=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'payload-sha256.json') -Raw -Encoding UTF8 | ConvertFrom-Json
    $entries=@($hashes.PSObject.Properties); $actual=@(Get-ChildItem -LiteralPath $src -Recurse -File -Force)
    if($entries.Count -ne $actual.Count){throw 'Payload count mismatch.'}
    foreach($e in $entries){if($e.Name -match '(^/|\\|:|(^|/)\.\.?(/|$))'){throw 'Invalid payload path.'}; $f=Join-Path $src ($e.Name.Replace('/','\')); if (!(Test-Path -LiteralPath $f -PathType Leaf) -or (Get-FileHash -LiteralPath $f).Hash -ne $e.Value){throw "Payload hash mismatch: $($e.Name)"}}
    Write-Host "Verified $($entries.Count) payload files." -ForegroundColor Green
}
