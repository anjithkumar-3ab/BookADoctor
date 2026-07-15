@echo off
echo ====================================
echo Installing Backend Dependencies...
echo ====================================
cd backend
call npm install

echo.
echo ====================================
echo Installing Frontend Dependencies...
echo ====================================
cd ..\frontend
call npm install

echo.
echo ====================================
echo Installing Admin Dependencies...
echo ====================================
cd ..\admin
call npm install

echo.
echo ====================================
echo Setup Completed Successfully!
echo ====================================
pause