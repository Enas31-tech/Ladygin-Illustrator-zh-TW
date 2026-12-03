param([ValidateSet('Install','Uninstall','Restore','Verify')][string]$Action,[string]$CallerSid)
$ErrorActionPreference='Stop'
$sid=[Security.Principal.WindowsIdentity]::GetCurrent().User.Value
if($CallerSid -and $CallerSid -ne $sid){throw 'Use the same Windows account; do not enter another administrator account.'}
$admin=([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if(!$admin -and $Action -ne 'Verify'){
    $args='-NoProfile -ExecutionPolicy Bypass -File "'+$PSCommandPath+'" -Action '+$Action+' -CallerSid '+$sid
    $child=Start-Process -FilePath "$PSHOME\powershell.exe" -ArgumentList $args -Verb RunAs -Wait -PassThru
    exit $child.ExitCode
}
$logdir=Join-Path $env:LOCALAPPDATA 'LadyginToolbox\Logs'
New-Item -ItemType Directory -Path $logdir -Force | Out-Null
$log=Join-Path $logdir ($Action+'_'+[guid]::NewGuid().ToString('N')+'.txt')
Start-Transcript -Path $log | Out-Null
$code=0
try {
    if($Action -eq 'Restore'){
        Add-Type -AssemblyName System.Windows.Forms
        $d=New-Object System.Windows.Forms.OpenFileDialog
        $d.InitialDirectory=[Environment]::GetFolderPath('MyDocuments'); $d.Filter='Backup state (state.json)|state.json';$d.Title='Select backup state.json'
        if($d.ShowDialog() -ne 'OK'){throw 'Restore cancelled.'}
        & (Join-Path $PSScriptRoot 'Restore.ps1') -Backup (Split-Path $d.FileName -Parent)
    }else{ & (Join-Path $PSScriptRoot ($Action+'.ps1')) }
    Write-Host '操作完成。' -ForegroundColor Green
}catch{ $code=1; Write-Host ('操作未完成：'+$_) -ForegroundColor Red }
finally{Stop-Transcript | Out-Null;Write-Host "Log: $log"; Read-Host '按 Enter 關閉視窗' | Out-Null}
exit $code
