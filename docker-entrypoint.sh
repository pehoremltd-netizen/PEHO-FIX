#!/bin/sh
set -e

echo "→ Waiting for PostgreSQL..."
until pg_isready -h "$(echo $DATABASE_URL | sed -n 's/.*@\([^:]*\).*/\1/p')" -U pehofix -d pehofix 2>/dev/null; do
  sleep 2
done

echo "→ Running Prisma migrations..."
npx prisma generate
npx prisma db push --accept-data-loss

echo "→ Running database seed..."
node prisma/seed.js || echo "Seed already applied (non-fatal)"

echo "→ Starting Next.js..."
exec node server.js
