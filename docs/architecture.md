# Architecture

## Tech Stack
- **Frontend**: Next.js 14 (App Router), React 18, Tailwind CSS 3, TypeScript
- **Backend**: Next.js API Routes (Node.js runtime)
- **Database**: SQLite via Prisma 5 ORM
- **Auth**: JWT (jsonwebtoken), HTTP-only cookies
- **Avatar**: Inline SVG data URIs (no file storage)

## Structure
```
src/
  app/          Next.js App Router pages + API route handlers
  components/   React UI components (grouped by domain)
  hooks/        Custom React hooks
  lib/          Server-side utilities (prisma, auth, jwt)
  shared/       Types, constants, enums (cross-cutting)
  texts/        User-facing strings, i18n ready
  middleware.ts Edge middleware for auth guard
```

## Data Flow
1. Public pages fetch SSR/static data via server components
2. Client interactions go through API routes
3. API routes validate JWT via middleware
4. Prisma handles all database access
5. Technician PII is never exposed to public endpoints

## Routes
- `/` - Home page with featured properties + stats
- `/properties` - Property marketplace with filters
- `/services` - Facility service categories
- `/auth/*` - Login, register, technician registration
- `/dashboard/admin` - Admin panel (protected)
- `/dashboard/client` - Client dashboard (protected)
- `/api/*` - RESTful API endpoints

## Security
- JWT in HTTP-only cookies (not localStorage)
- Middleware guards `/dashboard/*` and `/api/admin/*`
- Technician identities hidden from public
- Spam protection via rate limiting on contact/enquiry forms
