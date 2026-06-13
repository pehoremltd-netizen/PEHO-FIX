'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import ChatBot from '@/components/chatbot/ChatBot';
import { api } from '@/lib/api';
import type { PropertyWithMeta } from '@/shared/types';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [property, setProperty] = useState<PropertyWithMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [enquiryMsg, setEnquiryMsg] = useState('');
  const [enquiryStatus, setEnquiryStatus] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api<PropertyWithMeta>(`/api/properties/${id}`)
      .then(data => { setProperty(data); setLoading(false); })
      .catch(() => setLoading(false));

    api('/api/auth/me')
      .then(data => setUser(data))
      .catch(() => {});
  }, [id]);

  const handleEnquiry = async () => {
    if (!enquiryMsg.trim()) return;
    setEnquiryStatus('sending');
    try {
      await api('/api/enquiries', {
        method: 'POST',
        body: JSON.stringify({ propertyId: id, message: enquiryMsg }),
      });
      setEnquiryStatus('sent');
      setEnquiryMsg('');
    } catch {
      setEnquiryStatus('error');
    }
  };

  const handleSave = async () => {
    if (!user) return;
    await api('/api/client/saved', {
      method: 'POST',
      body: JSON.stringify({ propertyId: id }),
    }).catch(() => {});
    setSaved(!saved);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(price);
  };

  const typeLabels: Record<string, string> = { HOUSE: 'House', LAND: 'Land', COMMERCIAL: 'Commercial' };

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-20"><div className="max-w-4xl mx-auto px-4 py-12 animate-pulse space-y-6"><div className="h-64 bg-dark-700 rounded-xl" /><div className="h-8 bg-dark-700 rounded w-2/3" /><div className="h-4 bg-dark-700 rounded w-1/3" /><div className="h-24 bg-dark-700 rounded" /></div></main>
        <Footer />
      </>
    );
  }

  if (!property) {
    return (
      <>
        <Header />
        <main className="min-h-screen pt-20 flex items-center justify-center">
          <div className="text-center"><h1 className="text-2xl font-semibold text-dark-100">Property not found</h1><Link href="/properties" className="btn-primary mt-4 inline-block">Back to Properties</Link></div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/properties" className="inline-flex items-center gap-2 text-sm text-dark-400 hover:text-primary-500 transition-colors mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Back to Properties
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="h-64 md:h-80 rounded-xl bg-dark-700 flex items-center justify-center overflow-hidden">
                <svg className="w-20 h-20 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>

              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-primary-500/20 text-primary-400 border border-primary-500/30">
                        {typeLabels[property.type]}
                      </span>
                      {property.featured && (
                        <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">Featured</span>
                      )}
                    </div>
                    <h1 className="text-2xl md:text-3xl font-display font-bold text-dark-100">{property.title}</h1>
                  </div>
                  {user && (
                    <button onClick={handleSave} className="p-2.5 rounded-lg bg-dark-700 hover:bg-dark-600 transition-colors flex-shrink-0">
                      <svg className={`w-5 h-5 ${saved ? 'text-primary-500 fill-primary-500' : 'text-dark-300'}`} viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5 mt-2 text-dark-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{property.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm">
                {property.bedrooms && (
                  <div className="card-premium px-4 py-3"><span className="text-dark-400">Bedrooms</span><p className="font-semibold text-dark-100">{property.bedrooms}</p></div>
                )}
                {property.bathrooms && (
                  <div className="card-premium px-4 py-3"><span className="text-dark-400">Bathrooms</span><p className="font-semibold text-dark-100">{property.bathrooms}</p></div>
                )}
                {property.area && (
                  <div className="card-premium px-4 py-3"><span className="text-dark-400">Area</span><p className="font-semibold text-dark-100">{property.area} m²</p></div>
                )}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-dark-100 mb-3">Description</h3>
                <p className="text-dark-400 leading-relaxed">{property.description}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="glass-panel p-6">
                <p className="text-3xl font-bold gold-gradient">{formatPrice(property.price)}</p>
                {user ? (
                  <div className="mt-6 space-y-3">
                    <textarea
                      value={enquiryMsg}
                      onChange={e => setEnquiryMsg(e.target.value)}
                      placeholder="I'm interested in this property. Please send me more information..."
                      className="input-premium h-24 resize-none"
                    />
                    {enquiryStatus === 'sent' ? (
                      <p className="text-sm text-green-400">Enquiry sent successfully!</p>
                    ) : (
                      <>
                        {enquiryStatus === 'error' && <p className="text-sm text-red-400">Failed to send. Try again.</p>}
                        <button onClick={handleEnquiry} disabled={!enquiryMsg.trim() || enquiryStatus === 'sending'} className="btn-primary w-full">
                          {enquiryStatus === 'sending' ? 'Sending...' : 'Send Enquiry'}
                        </button>
                      </>
                    )}
                    <p className="text-xs text-dark-500">Our team will contact you regarding this property.</p>
                  </div>
                ) : (
                  <div className="mt-6">
                    <Link href="/auth/login" className="btn-primary w-full text-center block">Sign in to Enquire</Link>
                    <p className="text-xs text-dark-500 mt-3 text-center">Create an account to enquire about properties and book inspections.</p>
                  </div>
                )}
              </div>

              <div className="glass-panel p-6">
                <h4 className="text-sm font-semibold text-dark-100 mb-3">Property Details</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between"><span className="text-dark-400">Type</span><span className="text-dark-200">{typeLabels[property.type]}</span></div>
                  <div className="flex justify-between"><span className="text-dark-400">City</span><span className="text-dark-200">{property.city}</span></div>
                  <div className="flex justify-between"><span className="text-dark-400">State</span><span className="text-dark-200">{property.state}</span></div>
                  <div className="flex justify-between"><span className="text-dark-400">Status</span><span className="text-green-400">{property.status}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
