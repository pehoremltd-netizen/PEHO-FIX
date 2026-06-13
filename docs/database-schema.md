# Database Schema

## Models (10)

### User
Primary account model. Roles: CLIENT, ADMIN, TECHNICIAN.

### Profile
Extended user profile linked 1:1 to User.

### Property
Real estate listings (house, land, commercial). Managed by admin.

### PropertyImage
Multiple images per property.

### ServiceRequest
Facility service requests submitted by clients.

### StatusUpdate
Timeline entries for service request lifecycle.

### Technician
Anonymized public profile for technicians (no PII).

### Enquiry
Property enquiries from visitors/clients.

### SavedProperty
Client's saved/favorited properties.

### ChatbotConversation
Chatbot session history (per sessionId).

## Relationships
- User → Profile (1:1)
- User → ServiceRequest (1:N, as client)
- Property → PropertyImage (1:N)
- ServiceRequest → StatusUpdate (1:N)
- User → Technician (1:1)
- User → Enquiry (1:N, as client)
- User → SavedProperty (1:N, as client)
