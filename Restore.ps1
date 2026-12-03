param([Parameter(Mandatory=$true)][string]$Backup)
. (Join-Path $PSScriptRoot 'Common.ps1')
Assert-Closed
$s=Get-Content -LiteralPath (Join-Path $Backup 'state.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$extension=Get-PanelPath
if($s.extension -ne $extension){throw 'Backup belongs to a different user or installation.'}
$allowed=@(Get-LegacyPaths)+@($extension)
$base=[IO.Path]::GetFullPath($Backup).TrimEnd('\')+'\'
foreach($r in $s.records){if($r.path -notin $allowed -or !([IO.Path]::GetFullPath($r.backup).StartsWith($base,[StringComparison]::OrdinalIgnoreCase))){throw 'Invalid backup path.'}; Assert-NoLinks $r.backup; if($r.path -ne $extension -and (Test-Path -LiteralPath $r.path)){throw "Restore conflict: $($r.path)"}}
$hold=New-Backup; $current=Join-Path $hold 'panel'; $had=Test-Path -LiteralPath $extension
if($had){Copy-Verified $extension $current}
$restored=@(); $removed=$false
try{
    if($had){$removed=$true; Remove-Item -LiteralPath $extension -Recurse -Force}
    foreach($r in $s.records){$restored+= $r.path; Copy-Verified $r.backup $r.path}
    Write-Host "Restored. Current panel backup: $hold" -ForegroundColor Green
}catch{
    $failure=$_; foreach($p in $restored){if(Test-Path -LiteralPath $p){Remove-Item -LiteralPath $p -Recurse -Force -ErrorAction Continue}}
    if($removed){if(Test-Path -LiteralPath $extension){Remove-Item -LiteralPath $extension -Recurse -Force};Copy-Verified $current $extension};throw $failure
}
# Global CEP debug mode is intentionally unchanged on manual restore.
