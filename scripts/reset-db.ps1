# Reset Database
param(
    [switch]$Force
)

if (-not $Force) {
    $confirm = Read-Host "This will delete all data. Continue? (y/N)"
    if ($confirm -ne 'y') { exit }
}

Write-Host "Resetting database..." -ForegroundColor Yellow
Remove-Item -Path "prisma\dev.db" -ErrorAction SilentlyContinue
npx prisma db push
node prisma/seed.js
Write-Host "Database reset complete." -ForegroundColor Green
