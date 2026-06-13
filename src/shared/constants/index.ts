export const APP_NAME = 'PehoFix';
export const APP_DESCRIPTION = 'Premium Property & Facility Services';

export const ROLES = {
  CLIENT: 'CLIENT',
  ADMIN: 'ADMIN',
  TECHNICIAN: 'TECHNICIAN',
} as const;

export const PROPERTY_TYPES = ['HOUSE', 'LAND', 'COMMERCIAL'] as const;
export const PROPERTY_STATUSES = ['AVAILABLE', 'SOLD', 'PENDING'] as const;

export const SERVICE_CATEGORIES = [
  'plumbing', 'electrical', 'hvac', 'cleaning',
  'painting', 'carpentry', 'landscaping', 'general',
] as const;

export const SERVICE_STATUSES = [
  'PENDING', 'ASSIGNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED',
] as const;

export const TECHNICIAN_STATUSES = ['PENDING', 'ACTIVE', 'SUSPENDED'] as const;
export const EXPERIENCE_LEVELS = ['BEGINNER', 'INTERMEDIATE', 'EXPERT'] as const;

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
} as const;

export const TOKEN = {
  COOKIE_NAME: 'token',
  EXPIRY_DAYS: 7,
} as const;
