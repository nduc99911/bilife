@echo off
cd /d "%~dp0"
echo ======================================================
echo   BiLife VN - Dong goi Mobile Android APK (Signed)
echo ======================================================
call npm run apk:build
if %ERRORLEVEL% NEQ 0 (
  echo.
  echo [LOI] Dong goi APK that bai. Kiem tra log phia tren!
  pause
  exit /b %ERRORLEVEL%
)
echo.
echo [XONG] File APK nam trong thu muc release\
explorer "%~dp0release"
pause
