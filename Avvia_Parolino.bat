@echo off
title Parolino - Italiano Visivo
cd /d "%~dp0"
echo Avvio di Parolino in corso...
start "" http://localhost:5173/
node server.mjs
pause
