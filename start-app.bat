@echo off
TITLE Royal Amakal Travel and Tour - Invoice Generator
color 0A

echo ================================================================
echo    ROYAL AMAKAL TRAVEL AND TOUR - INVOICE GENERATOR
echo    Local Office Desktop Launcher
echo ================================================================
echo.

:: 1. Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    color 0C
    echo [ERROR] Node.js is not installed or not found in system PATH.
    echo.
    echo Please install Node.js from https://nodejs.org/ to run this app locally.
    echo.
    pause
    exit /b 1
)

:: 2. Check if dist folder exists
if not exist "%~dp0dist\index.html" (
    echo [INFO] Production build not found. Running build now...
    echo.
    call npm run build
    if %errorlevel% neq 0 (
        color 0C
        echo.
        echo [ERROR] Failed to compile production build.
        pause
        exit /b 1
    )
)

:: 3. Launch the zero-dependency local server and open the browser
echo [INFO] Starting local production server...
echo.
node "%~dp0server.js"

if %errorlevel% neq 0 (
    echo.
    echo Server stopped with code %errorlevel%.
    pause
)
