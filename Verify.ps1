. (Join-Path $PSScriptRoot 'Common.ps1')
Assert-Payload (Get-PanelPath)
Write-Host 'V3.0.0-beta.1 payload verified.' -ForegroundColor Green
