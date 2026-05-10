@echo off
:loop
python scripts\yupoo-download-all.py
if %errorlevel% neq 0 goto loop
echo.
echo Tous les albums telecharges !
pause
