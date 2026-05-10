@echo off
set URL=%1
set SLUG=%2

if "%URL%"=="" (
    echo Usage: yupoo-download.bat ^<url^> ^<slug^>
    echo Exemple: yupoo-download.bat https://yishan-ess.x.yupoo.com/albums/210965292 hoodie-25sp-zip
    pause
    exit /b 1
)
if "%SLUG%"=="" (
    echo Erreur: le slug est manquant.
    echo Usage: yupoo-download.bat ^<url^> ^<slug^>
    pause
    exit /b 1
)

echo [>] Destination : public\images\products\%SLUG%\
python scripts\yupoo-download.py %URL% %SLUG%
pause
