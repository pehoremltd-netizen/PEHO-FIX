'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import ServiceCard from '@/components/services/ServiceCard';
import ChatBot from '@/components/chatbot/ChatBot';
import { api } from '@/lib/api';

const serviceIcons: Record<string, React.ReactNode> = {
  plumbing: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  ),
  electrical: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  hvac: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  cleaning: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  ),
  painting: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
  ),
  carpentry: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
    </svg>
  ),
  landscaping: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  general: (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
};

interface ServiceType {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceType[]>([]);
  const [techData, setTechData] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ category: '', description: '', location: '' });
  const [formStatus, setFormStatus] = useState('');
  const router = useRouter();

  useEffect(() => {
    api<ServiceType[]>('/api/services/public').then(setServices).catch(() => {});
    api('/api/technicians/public').then(setTechData).catch(() => {});
    api('/api/auth/me').then(data => setUser(data)).catch(() => {});
  }, []);

  const handleRequest = (category: string) => {
    if (!user) { router.push('/auth/login'); return; }
    setForm(prev => ({ ...prev, category }));
    setShowForm(true);
  };

  const submitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    try {
      await api('/api/client/requests', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setFormStatus('sent');
      setForm({ category: '', description: '', location: '' });
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-10">
            <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Facility Services</span>
            <h1 className="section-title mt-2">Professional Maintenance</h1>
            <p className="text-dark-400 mt-2">Expert facility services delivered by verified professionals</p>
          </div>

          {techData && (
            <div className="glass-panel p-6 mb-10">
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold gold-gradient">{techData.total}</span>
                  <span className="text-sm text-dark-400">Verified Technicians</span>
                </div>
                <div className="w-px h-8 bg-dark-600 hidden sm:block" />
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold gold-gradient">{techData.totalJobs}+</span>
                  <span className="text-sm text-dark-400">Jobs Completed</span>
                </div>
                <div className="w-px h-8 bg-dark-600 hidden sm:block" />
                <div className="flex flex-wrap gap-2">
                  {techData.skills?.map((s: any) => (
                    <span key={s.skill} className="px-3 py-1 text-xs font-medium rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20 capitalize">
                      {s.skill} ({s.count})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(s => (
              <ServiceCard
                key={s.id}
                category={s.id as any}
                title={s.title}
                description={s.description}
                icon={serviceIcons[s.id] || serviceIcons.general}
                onRequest={() => handleRequest(s.id)}
              />
            ))}
          </div>

          {showForm && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)} />
              <div className="relative w-full max-w-lg bg-dark-800 border border-dark-600/50 rounded-2xl shadow-2xl animate-fadeIn">
                <div className="flex items-center justify-between p-6 border-b border-dark-700/50">
                  <h3 className="text-lg font-semibold text-dark-100">Request Service</h3>
                  <button onClick={() => setShowForm(false)} className="p-1 rounded-lg hover:bg-dark-700 transition-colors">
                    <svg className="w-5 h-5 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <form onSubmit={submitRequest} className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-dark-200 mb-1.5">Service Category</label>
                    <select value={form.category} onChange={e => setForm(prev => ({ ...prev, category: e.target.value }))} className="select-premium" required>
                      <option value="">Select category</option>
                      {services.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-200 mb-1.5">Location</label>
                    <input type="text" value={form.location} onChange={e => setForm(prev => ({ ...prev, location: e.target.value }))} className="input-premium" placeholder="e.g., 23 Adeola Street, Victoria Island" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-200 mb-1.5">Description</label>
                    <textarea value={form.description} onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))} className="input-premium h-28 resize-none" placeholder="Describe the issue or service needed..." required />
                  </div>
                  {formStatus === 'sent' ? (
                    <p className="text-sm text-green-400">Service request submitted successfully! Track it in your dashboard.</p>
                  ) : (
                    <>
                      {formStatus === 'error' && <p className="text-sm text-red-400">Failed to submit. Try again.</p>}
                      <button type="submit" className="btn-primary w-full">Submit Request</button>
                    </>
                  )}
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
