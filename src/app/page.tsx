'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import PropertyCard from '@/components/properties/PropertyCard';
import AvatarGrid from '@/components/technicians/AvatarGrid';
import ChatBot from '@/components/chatbot/ChatBot';
import { api } from '@/lib/api';
import type { PropertyWithMeta } from '@/shared/types';

export default function Home() {
  const [properties, setProperties] = useState<PropertyWithMeta[]>([]);
  const [techData, setTechData] = useState<any>(null);
  const [stats, setStats] = useState({ properties: 0, technicians: 0, jobs: 0, clients: 0 });

  useEffect(() => {
    api<{ properties: PropertyWithMeta[] }>('/api/properties?featured=true&limit=6')
      .then(data => setProperties(data.properties || []))
      .catch(() => {});

    api('/api/technicians/public')
      .then(data => setTechData(data))
      .catch(() => {});
  }, []);

  return (
    <>
      <Header />
      <main>
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950" />
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_50%_50%,#D4AF37_0%,transparent_60%)]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
                Premium Property & Facility Platform
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight">
                <span className="text-dark-100">Find Your Perfect</span>
                <br />
                <span className="gold-gradient">Property & Service</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-dark-400 max-w-xl leading-relaxed">
                Discover premium properties and expert facility management services.
                From luxurious homes to professional maintenance, we handle it all.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link href="/properties" className="btn-primary text-base px-8 py-3">
                  Browse Properties
                </Link>
                <Link href="/services" className="btn-secondary text-base px-8 py-3">
                  Our Services
                </Link>
              </div>
            </div>
          </div>
          <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.08]">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <path fill="#D4AF37" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.2,88.7,-0.7C87.4,14.8,82.2,29.6,73.2,42.1C64.2,54.6,51.4,64.8,37.3,71.9C23.2,79,7.9,83,-6.9,82.1C-21.7,81.2,-35.9,75.4,-47.8,65.6C-59.7,55.8,-69.2,42,-74.6,26.5C-80,11,-81.3,-6.2,-76.2,-20.8C-71.1,-35.4,-59.6,-47.4,-46.4,-55.2C-33.2,-63,-18.5,-66.6,-3.2,-64.6C12.1,-62.6,30.4,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
            </svg>
          </div>
        </section>

        {techData && (
          <section className="relative py-20 bg-dark-900/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="card-premium p-6 text-center">
                  <p className="text-3xl font-bold gold-gradient">{properties.length}+</p>
                  <p className="text-xs text-dark-400 mt-1 uppercase tracking-wider">Featured Properties</p>
                </div>
                <div className="card-premium p-6 text-center">
                  <p className="text-3xl font-bold gold-gradient">{techData.total}+</p>
                  <p className="text-xs text-dark-400 mt-1 uppercase tracking-wider">Verified Technicians</p>
                </div>
                <div className="card-premium p-6 text-center">
                  <p className="text-3xl font-bold gold-gradient">{techData.totalJobs}+</p>
                  <p className="text-xs text-dark-400 mt-1 uppercase tracking-wider">Jobs Completed</p>
                </div>
                <div className="card-premium p-6 text-center">
                  <p className="text-3xl font-bold gold-gradient">{techData.skills?.length || 0}</p>
                  <p className="text-xs text-dark-400 mt-1 uppercase tracking-wider">Service Categories</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {techData && techData.avatars?.length > 0 && (
          <section className="relative py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="glass-panel p-8 md:p-12">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex-shrink-0">
                    <AvatarGrid avatars={techData.avatars} count={techData.total} />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-lg font-semibold text-dark-100">
                      {techData.total} Verified Technicians Ready
                    </h3>
                    <p className="text-sm text-dark-400 mt-1">
                      Our skilled professionals are vetted and ready to handle your facility needs
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {techData.skills?.slice(0, 4).map((s: any) => (
                      <span key={s.skill} className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary-500/10 text-primary-400 border border-primary-500/20 capitalize">
                        {s.skill} ({s.count})
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="relative py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Featured Listings</span>
                <h2 className="section-title mt-2">Premium Properties</h2>
              </div>
              <Link href="/properties" className="btn-secondary text-sm hidden sm:inline-flex">
                View All Properties
              </Link>
            </div>
            {properties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map(p => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-dark-700 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <p className="text-dark-400 text-sm">Loading properties...</p>
              </div>
            )}
            <div className="mt-8 text-center sm:hidden">
              <Link href="/properties" className="btn-secondary text-sm">
                View All Properties
              </Link>
            </div>
          </div>
        </section>

        <section className="relative py-20 bg-dark-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold text-primary-500 uppercase tracking-widest">Why Choose Us</span>
              <h2 className="section-title mt-2">Premium Service Excellence</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Verified Professionals', desc: 'All technicians are vetted, approved, and monitored for quality assurance.', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
                { title: 'Premium Properties', desc: 'Curated selection of prime properties across Nigeria\'s best locations.', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
                { title: 'Seamless Experience', desc: 'From property enquiry to service requests, every step is streamlined.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
              ].map((item, i) => (
                <div key={i} className="card-premium p-8 text-center group">
                  <div className="w-14 h-14 rounded-full bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mx-auto group-hover:bg-primary-500/20 transition-all duration-300">
                    <svg className="w-7 h-7 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                    </svg>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-dark-100">{item.title}</h3>
                  <p className="mt-2 text-sm text-dark-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-panel p-8 md:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05)_0%,transparent_60%)]" />
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-dark-100">
                  Ready to Get Started?
                </h2>
                <p className="mt-4 text-dark-400 max-w-lg mx-auto">
                  Join PEHOFIX today and experience premium property and facility management services.
                </p>
                <div className="flex flex-wrap justify-center gap-4 mt-8">
                  <Link href="/auth/register" className="btn-primary text-base px-8 py-3">
                    Create Account
                  </Link>
                  <Link href="/contact" className="btn-secondary text-base px-8 py-3">
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatBot />
    </>
  );
}
