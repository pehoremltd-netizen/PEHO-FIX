# Reseed Database
Write-Host "Reseeding database..." -ForegroundColor Cyan
npx prisma db push --force-reset
node prisma/seed.js
Write-Host "Seed complete." -ForegroundColor Green
