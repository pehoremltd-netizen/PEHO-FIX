'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import StatsCard from '@/components/dashboard/StatsCard';
import ChatBot from '@/components/chatbot/ChatBot';
import { api } from '@/lib/api';

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState<any>(null);
  const [technicians, setTechnicians] = useState<any[]>([]);
  const [serviceRequests, setServiceRequests] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [properties, setProperties] = useState<any[]>([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api('/api/admin/stats').catch(() => null),
      api('/api/admin/technicians').catch(() => []),
      api('/api/admin/services').catch(() => []),
      api('/api/admin/users').catch(() => []),
      api('/api/properties').catch(() => ({ properties: [] })),
    ])
      .then(([s, t, sr, u, p]: any) => {
        setStats(s);
        setTechnicians(Array.isArray(t) ? t : []);
        setServiceRequests(Array.isArray(sr) ? sr : []);
        setUsers(Array.isArray(u) ? u : []);
        setProperties(p.properties || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const approveTechnician = async (id: string) => {
    await api(`/api/admin/technicians/${id}/approve`, { method: 'POST' });
    setTechnicians(prev => prev.map(t => t.id === id ? { ...t, status: 'ACTIVE' } : t));
    setMessage('Technician approved successfully');
    setTimeout(() => setMessage(''), 3000);
  };

  const rejectTechnician = async (id: string) => {
    await api(`/api/admin/technicians/${id}`, { method: 'DELETE' });
    setTechnicians(prev => prev.filter(t => t.id !== id));
    setMessage('Technician rejected');
    setTimeout(() => setMessage(''), 3000);
  };

  const updateRequestStatus = async (id: string, status: string) => {
    await api('/api/admin/services', {
      method: 'PATCH',
      body: JSON.stringify({ id, status }),
    });
    setServiceRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    setMessage(`Status updated to ${status}`);
    setTimeout(() => setMessage(''), 3000);
  };

  const assignTechnician = async (requestId: string) => {
    const techId = prompt('Enter technician ID to assign:');
    if (!techId) return;
    await api('/api/admin/assignments', {
      method: 'POST',
      body: JSON.stringify({ requestId, technicianId: techId }),
    });
    setMessage('Technician assigned');
    setTimeout(() => setMessage(''), 3000);
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'services', label: 'Service Requests' },
    { id: 'technicians', label: 'Technicians' },
    { id: 'properties', label: 'Properties' },
    { id: 'users', label: 'Users' },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold gold-gradient">Admin Dashboard</h1>
              <p className="text-dark-400 mt-1">System management and operations control</p>
            </div>
          </div>

          {message && (
            <div className="mb-6 px-4 py-3 rounded-lg bg-primary-500/10 border border-primary-500/20 text-sm text-primary-300">
              {message}
            </div>
          )}

          <div className="flex overflow-x-auto gap-1 mb-8 p-1 bg-dark-800/50 rounded-xl border border-dark-700/50">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                  tab === t.id ? 'bg-primary-500/20 text-primary-500' : 'text-dark-400 hover:text-dark-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === 'overview' && stats && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard label="Total Properties" value={stats.totalProperties}
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>} />
                <StatsCard label="Active Listings" value={stats.activeListings}
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
                <StatsCard label="Active Techs" value={stats.activeTechnicians}
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>} />
                <StatsCard label="Pending Techs" value={stats.pendingTechnicians}
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
                <StatsCard label="Total Clients" value={stats.totalClients}
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>} />
                <StatsCard label="Total Enquiries" value={stats.totalEnquiries}
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>} />
                <StatsCard label="Pending Requests" value={stats.pendingRequests}
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>} />
                <StatsCard label="Jobs Completed" value={stats.completedJobs}
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} />
              </div>

              <div className="glass-panel p-6">
                <h3 className="text-lg font-semibold text-dark-100 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <button onClick={() => setTab('technicians')} className="p-3 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors text-sm text-dark-200 text-center">
                    Review Technicians
                  </button>
                  <button onClick={() => setTab('services')} className="p-3 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors text-sm text-dark-200 text-center">
                    Manage Requests
                  </button>
                  <button onClick={() => setTab('properties')} className="p-3 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors text-sm text-dark-200 text-center">
                    Manage Listings
                  </button>
                  <button onClick={() => setTab('users')} className="p-3 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors text-sm text-dark-200 text-center">
                    View Users
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'services' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-dark-100">Service Requests Management</h3>
              {serviceRequests.map(r => (
                <div key={r.id} className="card-premium p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="capitalize text-sm font-semibold text-dark-100">{r.category}</span>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                          r.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' :
                          r.status === 'ASSIGNED' ? 'bg-blue-500/20 text-blue-400' :
                          r.status === 'IN_PROGRESS' ? 'bg-primary-500/20 text-primary-400' :
                          r.status === 'PENDING' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>{r.status}</span>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                          r.priority === 'URGENT' ? 'bg-red-500/20 text-red-400' :
                          r.priority === 'HIGH' ? 'bg-orange-500/20 text-orange-400' :
                          'bg-dark-600 text-dark-400'
                        }`}>{r.priority}</span>
                      </div>
                      <p className="text-sm text-dark-300 mt-1">{r.description}</p>
                      <p className="text-xs text-dark-500 mt-1">{r.location}</p>
                      <p className="text-xs text-dark-500 mt-1">
                        Client: {r.client?.firstName} {r.client?.lastName} ({r.client?.email})
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      {r.status === 'PENDING' && (
                        <>
                          <button onClick={() => assignTechnician(r.id)} className="btn-primary text-xs px-3 py-1.5">Assign Tech</button>
                          <button onClick={() => updateRequestStatus(r.id, 'CANCELLED')} className="btn-ghost text-xs text-red-400 px-3 py-1.5">Cancel</button>
                        </>
                      )}
                      {r.status === 'ASSIGNED' && (
                        <button onClick={() => updateRequestStatus(r.id, 'IN_PROGRESS')} className="btn-secondary text-xs px-3 py-1.5">Mark In Progress</button>
                      )}
                      {r.status === 'IN_PROGRESS' && (
                        <button onClick={() => updateRequestStatus(r.id, 'COMPLETED')} className="btn-primary text-xs px-3 py-1.5">Mark Completed</button>
                      )}
                    </div>
                  </div>
                  {r.assignments?.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-dark-700/50 text-xs text-dark-400">
                      Assigned to: {r.assignments.map((a: any) => `Tech #${a.technicianId.substring(0, 8)}`).join(', ')}
                    </div>
                  )}
                </div>
              ))}
              {serviceRequests.length === 0 && <p className="text-center text-dark-400 py-8">No service requests</p>}
            </div>
          )}

          {tab === 'technicians' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-dark-100">Technician Management</h3>
              {technicians.map(t => (
                <div key={t.id} className="card-premium p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center overflow-hidden">
                          <svg viewBox="0 0 44 50" className="w-7 h-8">
                            <rect width="44" height="50" rx="8" fill={t.gender === 'FEMALE' ? '#6b2d6e' : '#16213e'} opacity="0.3"/>
                            <path d={t.gender === 'FEMALE' ? 'M02,24 C02,12 08,04 22,04 C36,04 42,12 42,24 C42,32 38,36 32,38 C36,42 34,46 28,46 C26,48 18,48 16,46 C10,46 08,42 12,38 C06,36 02,32 02,24 Z' : 'M02,22 C02,12 12,05 22,05 C32,05 42,12 42,22 L42,28 L02,28 Z'} fill={t.gender === 'FEMALE' ? '#4a0e4e' : '#1a1a2e'}/>
                            <path d="M08,18 C08,08 14,02 22,02 C30,02 36,08 36,18 L36,32 C36,42 30,48 22,48 C14,48 08,42 08,32 Z" fill="#f0c8a0"/>
                          </svg>
                        </div>
                        <div>
                          <span className="capitalize text-sm font-semibold text-dark-100">{t.skill} Technician</span>
                          <p className="text-xs text-dark-400">{t.location}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-dark-400">
                        <span className="capitalize">Exp: {t.experience.toLowerCase()}</span>
                        <span>Jobs: {t.completedJobs}/{t.totalJobs}</span>
                        <span className={`px-2 py-0.5 rounded-full ${
                          t.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' :
                          t.status === 'PENDING' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>{t.status}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {t.status === 'PENDING' && (
                        <>
                          <button onClick={() => approveTechnician(t.id)} className="btn-primary text-xs px-3 py-1.5">Approve</button>
                          <button onClick={() => rejectTechnician(t.id)} className="btn-ghost text-xs text-red-400 px-3 py-1.5">Reject</button>
                        </>
                      )}
                      {t.status === 'ACTIVE' && (
                        <span className="text-xs text-green-400 self-center">Approved</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {technicians.length === 0 && <p className="text-center text-dark-400 py-8">No technicians registered</p>}
            </div>
          )}

          {tab === 'properties' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-dark-100">Property Listings</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-dark-700/50">
                      <th className="text-left py-3 px-4 text-dark-400 font-medium">Title</th>
                      <th className="text-left py-3 px-4 text-dark-400 font-medium">Type</th>
                      <th className="text-left py-3 px-4 text-dark-400 font-medium">Price</th>
                      <th className="text-left py-3 px-4 text-dark-400 font-medium">Status</th>
                      <th className="text-left py-3 px-4 text-dark-400 font-medium">Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {properties.map(p => (
                      <tr key={p.id} className="border-b border-dark-700/30 hover:bg-dark-800/30 transition-colors">
                        <td className="py-3 px-4 text-dark-100">{p.title}</td>
                        <td className="py-3 px-4 capitalize text-dark-300">{p.type.toLowerCase()}</td>
                        <td className="py-3 px-4 text-dark-300">
                          {new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(p.price)}
                        </td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                            p.status === 'AVAILABLE' ? 'bg-green-500/20 text-green-400' :
                            p.status === 'SOLD' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                          }`}>{p.status}</span>
                        </td>
                        <td className="py-3 px-4 text-dark-400">{p.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {properties.length === 0 && <p className="text-center text-dark-400 py-8">No properties</p>}
            </div>
          )}

          {tab === 'users' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-dark-100">Registered Users</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-dark-700/50">
                      <th className="text-left py-3 px-4 text-dark-400 font-medium">Name</th>
                      <th className="text-left py-3 px-4 text-dark-400 font-medium">Email</th>
                      <th className="text-left py-3 px-4 text-dark-400 font-medium">Role</th>
                      <th className="text-left py-3 px-4 text-dark-400 font-medium">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id} className="border-b border-dark-700/30 hover:bg-dark-800/30 transition-colors">
                        <td className="py-3 px-4 text-dark-100">{u.firstName} {u.lastName}</td>
                        <td className="py-3 px-4 text-dark-300">{u.email}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                            u.role === 'ADMIN' ? 'bg-primary-500/20 text-primary-400' :
                            u.role === 'TECHNICIAN' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-dark-600 text-dark-300'
                          }`}>{u.role}</span>
                        </td>
                        <td className="py-3 px-4 text-dark-400">{new Date(u.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {users.length === 0 && <p className="text-center text-dark-400 py-8">No users</p>}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
