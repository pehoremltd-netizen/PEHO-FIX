# API Reference

All endpoints prefixed with `/api`.

## Auth
- `POST /api/auth/register` - Create client account
- `POST /api/auth/login` - Sign in, returns JWT cookie
- `POST /api/auth/logout` - Clear auth cookie
- `GET /api/auth/me` - Get current user profile

## Properties (Public)
- `GET /api/properties` - List properties (query: type, city, minPrice, maxPrice, featured)
- `GET /api/properties/[id]` - Get property details

## Services
- `GET /api/services/public` - List available service categories
- `POST /api/services/request` - Submit service request (auth required)

## Technicians
- `GET /api/technicians/public` - Public technician directory (anonymized)
- `POST /api/technicians/register` - Technician registration

## Enquiries
- `POST /api/enquiries` - Submit property enquiry
- `POST /api/contact` - Submit contact form

## Client (Auth required)
- `GET /api/client/requests` - List my service requests
- `GET /api/client/requests/[id]` - Request details + timeline
- `GET /api/client/enquiries` - My enquiry history
- `GET /api/client/saved` - Saved properties

## Admin (Admin only)
- `GET /api/admin/stats` - Dashboard statistics
- `GET/POST /api/admin/properties` - Manage properties
- `GET /api/admin/services` - All service requests
- `POST /api/admin/assignments` - Assign technician
- `GET/POST /api/admin/technicians` - Manage technicians
- `POST /api/admin/technicians/[id]/approve` - Approve technician
- `GET /api/admin/users` - List users

## Chatbot
- `POST /api/chatbot` - Chat with PehoFix assistant
