param()
. (Join-Path $PSScriptRoot 'Common.ps1')
Assert-Closed
if ((Read-Host 'Unsigned CEP extension: enables global PlayerDebugMode for this account. Continue? [Y/N]') -ne 'Y') { throw 'Installation cancelled.' }
$src=Join-Path $PSScriptRoot 'extension'; $extension=Get-PanelPath
Assert-Payload $src
$paths=@(Get-LegacyPaths) + @($extension)
$backup=New-Backup; $records=@(); $reg='HKCU:\Software\Adobe\CSXS.12'
$old=(Get-ItemProperty -LiteralPath $reg -Name PlayerDebugMode -ErrorAction SilentlyContinue).PlayerDebugMode
foreach($p in ($paths | Select-Object -Unique)){if(Test-Path -LiteralPath $p){$b=Join-Path $backup ('item_'+$records.Count); Copy-Verified $p $b; $records+= [pscustomobject]@{path=$p;backup=$b}}}
$state=@{schema=2;records=$records;extension=$extension;debugMode=$old;status='prepared'}
Save-State $backup $state
Write-Host "Backup: $backup" -ForegroundColor Yellow
$touched=@(); $newStarted=$false; $regTouched=$false
try {
    foreach($r in $records){$touched+= $r; Remove-Item -LiteralPath $r.path -Recurse -Force; Write-Host "Removed legacy: $($r.path)"}
    $newStarted=$true
    Copy-Verified $src $extension
    Assert-Payload $extension
    $regTouched=$true
    New-Item -Path $reg -Force | Out-Null
    New-ItemProperty -Path $reg -Name PlayerDebugMode -PropertyType String -Value '1' -Force | Out-Null
    $state.status='installed'; Save-State $backup $state
    Write-Host 'V3.0 Beta 1 installed and SHA256 verified. Restart Illustrator.' -ForegroundColor Green
} catch {
    $failure=$_; $errors=@()
    if($newStarted -and (Test-Path -LiteralPath $extension)){try{Remove-Item -LiteralPath $extension -Recurse -Force}catch{$errors+= $_}}
    foreach($r in $touched){try{if(Test-Path -LiteralPath $r.path){Remove-Item -LiteralPath $r.path -Recurse -Force};Copy-Verified $r.backup $r.path}catch{$errors+= $_}}
    if($regTouched){try{if($null -eq $old){Remove-ItemProperty -Path $reg -Name PlayerDebugMode -ErrorAction SilentlyContinue}else{New-ItemProperty -Path $reg -Name PlayerDebugMode -PropertyType String -Value $old -Force | Out-Null}}catch{$errors+= $_}}
    if($errors.Count){$state.status='rollback-incomplete'}else{$state.status='rolled-back'}; Save-State $backup $state
    Write-Warning "Install failed; $($state.status). Backup: $backup"; $errors | ForEach-Object {Write-Warning $_}; throw $failure
}
