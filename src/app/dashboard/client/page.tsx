'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import StatsCard from '@/components/dashboard/StatsCard';
import Timeline from '@/components/dashboard/Timeline';
import PropertyCard from '@/components/properties/PropertyCard';
import ChatBot from '@/components/chatbot/ChatBot';
import { api } from '@/lib/api';

export default function ClientDashboard() {
  const [tab, setTab] = useState('overview');
  const [requests, setRequests] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [saved, setSaved] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api('/api/auth/me').catch(() => null),
      api('/api/client/requests').catch(() => []),
      api('/api/client/enquiries').catch(() => []),
      api('/api/client/saved').catch(() => []),
    ])
      .then(([u, req, enq, sv]: any) => {
        setUser(u);
        setRequests(Array.isArray(req) ? req : []);
        setEnquiries(Array.isArray(enq) ? enq : []);
        setSaved(Array.isArray(sv) ? sv : []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'requests', label: 'Service Requests' },
    { id: 'saved', label: 'Saved Properties' },
    { id: 'enquiries', label: 'Enquiries' },
  ];

  const activeRequests = requests.filter(r => r.status !== 'COMPLETED' && r.status !== 'CANCELLED');

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-display font-bold gold-gradient">
              Welcome, {user?.firstName || 'Client'}
            </h1>
            <p className="text-dark-400 mt-1">Manage your properties, services, and enquiries</p>
          </div>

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

          {tab === 'overview' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <StatsCard
                  label="Active Requests"
                  value={activeRequests.length}
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>}
                />
                <StatsCard
                  label="Saved Properties"
                  value={saved.length}
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>}
                />
                <StatsCard
                  label="Enquiries"
                  value={enquiries.length}
                  icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>}
                />
              </div>

              {requests.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-dark-100 mb-4">Recent Requests</h3>
                  <div className="space-y-3">
                    {requests.slice(0, 3).map(r => (
                      <div key={r.id} className="card-premium p-4 flex items-center justify-between">
                        <div>
                          <span className="capitalize text-sm font-medium text-dark-100">{r.category}</span>
                          <p className="text-xs text-dark-400 mt-0.5">{r.location}</p>
                        </div>
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                          r.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400' :
                          r.status === 'ASSIGNED' || r.status === 'IN_PROGRESS' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {r.status.replace('_', ' ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {saved.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-dark-100 mb-4">Saved Properties</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {saved.slice(0, 3).map(p => (
                      <PropertyCard key={p.id} property={p} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'requests' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-dark-100">Service Requests</h3>
                <Link href="/services" className="btn-secondary text-sm">New Request</Link>
              </div>
              {requests.length > 0 ? requests.map(r => (
                <div key={r.id} className="card-premium p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="capitalize font-semibold text-dark-100">{r.category}</h4>
                      <p className="text-sm text-dark-400 mt-1">{r.location}</p>
                      <p className="text-sm text-dark-300 mt-1">{r.description}</p>
                    </div>
                    <span className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap ${
                      r.status === 'COMPLETED' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                      r.status === 'ASSIGNED' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                      r.status === 'IN_PROGRESS' ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30' :
                      r.status === 'CANCELLED' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                      'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    }`}>
                      {r.status.replace('_', ' ')}
                    </span>
                  </div>
                  {r.statusUpdates && r.statusUpdates.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-dark-700/50">
                      <p className="text-xs font-medium text-dark-400 mb-3 uppercase tracking-wider">Timeline</p>
                      <Timeline events={r.statusUpdates} />
                    </div>
                  )}
                </div>
              )) : (
                <div className="text-center py-12 text-dark-400">
                  <p>No service requests yet</p>
                  <Link href="/services" className="btn-primary mt-4 inline-block">Request a Service</Link>
                </div>
              )}
            </div>
          )}

          {tab === 'saved' && (
            <div>
              <h3 className="text-lg font-semibold text-dark-100 mb-4">Saved Properties</h3>
              {saved.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {saved.map(p => <PropertyCard key={p.id} property={p} />)}
                </div>
              ) : (
                <div className="text-center py-12 text-dark-400">
                  <p>No saved properties</p>
                  <Link href="/properties" className="btn-primary mt-4 inline-block">Browse Properties</Link>
                </div>
              )}
            </div>
          )}

          {tab === 'enquiries' && (
            <div>
              <h3 className="text-lg font-semibold text-dark-100 mb-4">Property Enquiries</h3>
              {enquiries.length > 0 ? enquiries.map(e => (
                <div key={e.id} className="card-premium p-5 mb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <Link href={`/properties/${e.propertyId}`} className="font-medium text-dark-100 hover:text-primary-500 transition-colors">
                        {e.property?.title || 'Property'}
                      </Link>
                      <p className="text-sm text-dark-400 mt-1">{e.message}</p>
                      <p className="text-xs text-dark-500 mt-2">{new Date(e.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                      e.status === 'CONTACTED' ? 'bg-green-500/20 text-green-400' :
                      e.status === 'CLOSED' ? 'bg-dark-600 text-dark-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {e.status}
                    </span>
                  </div>
                </div>
              )) : (
                <div className="text-center py-12 text-dark-400">
                  <p>No enquiries yet</p>
                  <Link href="/properties" className="btn-primary mt-4 inline-block">Browse Properties</Link>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
