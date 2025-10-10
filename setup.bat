@echo off
echo ========================================
echo Task Timer - Pomodoro App Setup
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed!
    pause
    exit /b 1
)

echo [OK] npm is installed
npm --version
echo.

echo ========================================
echo Installing dependencies...
echo This may take a few minutes...
echo ========================================
echo.

npm install

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Installation failed!
    echo Trying with --legacy-peer-deps...
    npm install --legacy-peer-deps
)

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Installation failed!
    echo Please check your internet connection and try again.
    pause
    exit /b 1
)

echo.
echo ========================================
echo Installation completed successfully!
echo ========================================
echo.
echo Next steps:
echo 1. Run: npm start
echo 2. Scan QR code with Expo Go app
echo 3. Or press 'w' for web, 'a' for Android, 'i' for iOS
echo.
echo For detailed instructions, see SETUP.md
echo.
pause
