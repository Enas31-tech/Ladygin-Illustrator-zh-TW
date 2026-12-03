@echo off
setlocal DisableDelayedExpansion
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File "%~dp0Launch.ps1" -Action Uninstall
set "RC=%ERRORLEVEL%"
if not "%RC%"=="0" pause
exit /b %RC%
