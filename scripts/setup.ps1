# PEHOFIX Setup Script
param(
    [switch]$Reset
)

Write-Host "=== PEHOFIX Setup ===" -ForegroundColor Cyan

if ($Reset) {
    Write-Host "Resetting database..." -ForegroundColor Yellow
    Remove-Item -Path "prisma\dev.db" -ErrorAction SilentlyContinue
}

Write-Host "1. Installing dependencies..." -ForegroundColor Cyan
npm install

Write-Host "2. Generating Prisma client..." -ForegroundColor Cyan
npx prisma generate

Write-Host "3. Pushing schema to database..." -ForegroundColor Cyan
npx prisma db push

Write-Host "4. Seeding database..." -ForegroundColor Cyan
node prisma/seed.js

Write-Host "=== Setup Complete ===" -ForegroundColor Green
Write-Host "Admin: admin@pehofix.com / Admin@123" -ForegroundColor Yellow
Write-Host "Client: client@example.com / Client@123" -ForegroundColor Yellow
Write-Host ""
Write-Host "Run 'npm run dev' to start the development server." -ForegroundColor Cyan
