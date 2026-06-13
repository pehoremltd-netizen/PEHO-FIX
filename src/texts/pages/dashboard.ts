export const dashboard = {
  client: {
    title: 'My Dashboard',
    requests: 'My Requests',
    enquiries: 'My Enquiries',
    saved: 'Saved Properties',
    newRequest: 'New Request',
    noRequests: 'No service requests yet',
    noEnquiries: 'No enquiries yet',
    noSaved: 'No saved properties yet',
  },
  admin: {
    title: 'Admin Dashboard',
    overview: 'Overview',
    properties: 'Manage Properties',
    services: 'Service Requests',
    technicians: 'Technicians',
    users: 'Users',
    stats: {
      totalProperties: 'Total Properties',
      activeListings: 'Active Listings',
      pendingRequests: 'Pending Requests',
      activeTechnicians: 'Active Technicians',
      totalClients: 'Total Clients',
      totalEnquiries: 'Total Enquiries',
      completedJobs: 'Completed Jobs',
    },
  },
} as const;
