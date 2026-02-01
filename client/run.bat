@echo off
set "PATH=C:\Program Files\nodejs\;%PATH%"
cd /d "C:\Users\Shamseer VA\.gemini\antigravity\scratch\restaurant-admin-dashboard\frontend"
echo Initializing Frontend...
call node_modules\.bin\vite.cmd --host --port 5173
