@echo off

start "Backend" cmd /k "cd /d %~dp0backend && npm run server"

timeout /t 3 /nobreak >nul

start "Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

start "Admin" cmd /k "cd /d %~dp0admin && npm run dev"

pause