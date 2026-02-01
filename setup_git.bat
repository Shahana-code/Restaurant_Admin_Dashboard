@echo off
echo Initializing Git Repository...
call git init

echo.
echo Adding files...
call git add .

echo.
echo Committing files...
call git commit -m "Initial commit: Complete MERN Dashboard"

echo.
echo Setting specific branch name...
call git branch -M main

echo.
echo Adding remote origin...
call git remote remove origin 2>nul
call git remote add origin https://github.com/Shahana-code/Restaurant-Admin-Dashboard.git

echo.
echo Pushing to GitHub...
call git push -u origin main

echo.
echo Done! Phone home if you need help.
pause
