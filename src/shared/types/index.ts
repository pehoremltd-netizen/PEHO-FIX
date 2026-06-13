export type UserRole = 'CLIENT' | 'ADMIN' | 'TECHNICIAN';

export type PropertyType = 'HOUSE' | 'LAND' | 'COMMERCIAL';
export type PropertyStatus = 'AVAILABLE' | 'SOLD' | 'PENDING';
export type ServiceCategory = 'plumbing' | 'electrical' | 'hvac' | 'cleaning' | 'painting' | 'carpentry' | 'landscaping' | 'general';
export type ServiceStatus = 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
export type TechnicianStatus = 'PENDING' | 'ACTIVE' | 'SUSPENDED';
export type ExperienceLevel = 'BEGINNER' | 'INTERMEDIATE' | 'EXPERT';
export type EnquiryStatus = 'PENDING' | 'CONTACTED' | 'CLOSED';

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
}

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  role: UserRole;
  createdAt: string;
}

export interface PropertyWithMeta {
  id: string;
  title: string;
  type: PropertyType;
  price: number;
  location: string;
  city: string;
  state: string;
  description: string;
  images: string[];
  bedrooms: number | null;
  bathrooms: number | null;
  area: number | null;
  status: PropertyStatus;
  featured: boolean;
  createdAt: string;
  saved?: boolean;
}

export interface ServiceRequestWithMeta {
  id: string;
  category: ServiceCategory;
  description: string;
  location: string;
  status: ServiceStatus;
  priority: string;
  createdAt: string;
  updatedAt: string;
  statusUpdates: {
    id: string;
    status: string;
    note: string | null;
    createdAt: string;
  }[];
}

export interface TechnicianPublic {
  id: string;
  skill: string;
  location: string;
  experience: string;
  avatarStyle: string | null;
  gender: string;
  totalJobs: number;
  completedJobs: number;
}

export interface DashboardStats {
  totalProperties: number;
  activeListings: number;
  pendingRequests: number;
  activeTechnicians: number;
  totalClients: number;
  totalEnquiries: number;
  completedJobs: number;
  recentRequests: number;
}
