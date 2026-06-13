'use client';

import { useState, useEffect, useCallback } from 'react';
import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import PropertyCard from '@/components/properties/PropertyCard';
import PropertyFilters from '@/components/properties/PropertyFilters';
import ChatBot from '@/components/chatbot/ChatBot';
import { api } from '@/lib/api';
import type { PropertyWithMeta } from '@/shared/types';

export default function PropertiesPage() {
  const [properties, setProperties] = useState<PropertyWithMeta[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ type: '', minPrice: '', maxPrice: '', location: '', city: '' });
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    api('/api/auth/me').then(data => setUser(data)).catch(() => {});
  }, []);

  const fetchProperties = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.type) params.set('type', filters.type);
      if (filters.minPrice) params.set('minPrice', filters.minPrice);
      if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
      if (filters.city) params.set('city', filters.city);
      params.set('page', page.toString());
      params.set('limit', '12');

      const data = await api<{ properties: PropertyWithMeta[]; total: number; totalPages: number }>(`/api/properties?${params}`);
      setProperties(data.properties || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } catch {
      setProperties([]);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => { fetchProperties(); }, [fetchProperties]);

  const handleSave = async (propertyId: string) => {
    if (!user) return;
    await api('/api/client/saved', {
      method: 'POST',
      body: JSON.stringify({ propertyId }),
    }).catch(() => {});
    fetchProperties();
  };

  return (
    <>
      <Header />
      <main className="min-h-screen pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Marketplace</span>
            <h1 className="section-title mt-2">Browse Properties</h1>
            <p className="text-dark-400 mt-2">Discover premium properties across Nigeria</p>
          </div>

          <div className="mb-6">
            <PropertyFilters filters={filters} onChange={setFilters} />
          </div>

          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-dark-400">
              {loading ? 'Searching...' : `${total} property${total !== 1 ? 'ies' : 'y'} found`}
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="card-premium overflow-hidden animate-pulse">
                  <div className="h-52 bg-dark-700" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-dark-700 rounded w-3/4" />
                    <div className="h-4 bg-dark-700 rounded w-1/2" />
                    <div className="h-4 bg-dark-700 rounded w-2/3" />
                    <div className="h-6 bg-dark-700 rounded w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map(p => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  onSave={user ? handleSave : undefined}
                  isSaved={p.saved}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-full bg-dark-700 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <p className="text-dark-400">No properties match your filters</p>
              <button onClick={() => setFilters({ type: '', minPrice: '', maxPrice: '', location: '', city: '' })} className="btn-secondary text-sm mt-4">
                Clear Filters
              </button>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-10">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-ghost text-sm disabled:opacity-30"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                    p === page ? 'bg-primary-500 text-dark-950' : 'bg-dark-700 text-dark-300 hover:bg-dark-600'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="btn-ghost text-sm disabled:opacity-30"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
