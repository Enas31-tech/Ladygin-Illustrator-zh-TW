param()
. (Join-Path $PSScriptRoot 'Common.ps1')
Assert-Closed
$p=Get-PanelPath
if(!(Test-Path -LiteralPath $p)){Write-Host 'Toolbox not installed.'; return}
$backup=New-Backup; $copy=Join-Path $backup 'panel'
Copy-Verified $p $copy
Save-State $backup @{schema=2;extension=$p;records=@(@{path=$p;backup=$copy});status='uninstall-backup'}
try{Remove-Item -LiteralPath $p -Recurse -Force}catch{Write-Warning "Removal incomplete. Backup: $backup";throw}
Write-Host "Uninstalled. Restore backup: $backup" -ForegroundColor Green
Write-Host 'Global CEP debug mode and user preferences were not changed.'
