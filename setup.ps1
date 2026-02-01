# Restaurant Admin Dashboard - Automated Setup Script
# This script installs Node.js (if needed), sets the PATH, and installs dependencies.

Write-Host "--- Restaurant Admin Dashboard Setup ---" -ForegroundColor Cyan

# 1. Check for Node.js
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "Node.js not found in PATH. Checking common locations..."
    $nodejsPath = "C:\Program Files\nodejs"
    if (Test-Path "$nodejsPath\node.exe") {
        Write-Host "Found Node.js at $nodejsPath. Adding to PATH for this session..."
        $env:PATH += ";$nodejsPath"
        [Environment]::SetEnvironmentVariable("Path", $env:Path + ";$nodejsPath", "User")
    } else {
        Write-Host "Node.js not found. Attempting to install via winget..."
        winget install OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
        $env:PATH += ";$nodejsPath"
    }
}

# 2. Install Backend Dependencies
Write-Host "`nStep 2: Setting up Backend..." -ForegroundColor Yellow
cd "$PSScriptRoot\backend"
npm install

# 3. Seed Database (Optional)
Write-Host "`nStep 3: Seeding Database..." -ForegroundColor Yellow
node seed.js

# 4. Install Frontend Dependencies
Write-Host "`nStep 4: Setting up Frontend..." -ForegroundColor Yellow
cd "$PSScriptRoot\frontend"
npm install --legacy-peer-deps

Write-Host "`n--- Setup Complete! ---" -ForegroundColor Green
Write-Host "To start the application:"
Write-Host "1. In one terminal: cd backend; npm start"
Write-Host "2. In another terminal: cd frontend; npm run dev"
