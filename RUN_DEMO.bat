@echo off
title School College Madrasah Demo
echo Starting School College Madrasah Demo...
echo.
echo Installing packages if needed...
call npm.cmd install
echo.
echo Opening local development server...
echo If a browser link appears, open it in Chrome/Edge.
echo.
call npm.cmd run dev
pause
