# Dashboard v3 - Run Script
Set-Location $PSScriptRoot

Write-Host "Installing dependencies..." -ForegroundColor Cyan
npm install

Write-Host "`nStarting dev server..." -ForegroundColor Green
npm run dev
