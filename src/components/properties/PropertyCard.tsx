'use client';

import Link from 'next/link';
import type { PropertyWithMeta } from '@/shared/types';

interface PropertyCardProps {
  property: PropertyWithMeta;
  onSave?: (id: string) => void;
  isSaved?: boolean;
}

export default function PropertyCard({ property, onSave, isSaved }: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const typeLabels: Record<string, string> = {
    HOUSE: 'House',
    LAND: 'Land',
    COMMERCIAL: 'Commercial',
  };

  return (
    <Link href={`/properties/${property.id}`} className="block group">
      <div className="card-premium overflow-hidden">
        <div className="relative h-52 bg-dark-700 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-12 h-12 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-primary-500/20 text-primary-400 border border-primary-500/30">
              {typeLabels[property.type]}
            </span>
          </div>
          {property.featured && (
            <div className="absolute top-3 right-3">
              <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                Featured
              </span>
            </div>
          )}
          {onSave && (
            <button
              onClick={(e) => { e.preventDefault(); onSave(property.id); }}
              className="absolute bottom-3 right-3 p-2 rounded-lg bg-dark-900/60 backdrop-blur-sm hover:bg-dark-900/80 transition-colors"
            >
              <svg className={`w-4 h-4 ${isSaved ? 'text-primary-500 fill-primary-500' : 'text-dark-300'}`} viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          )}
        </div>
        <div className="p-5">
          <h3 className="font-display text-lg font-semibold text-dark-100 group-hover:text-primary-500 transition-colors line-clamp-1">
            {property.title}
          </h3>
          <div className="flex items-center gap-1.5 mt-1.5 text-dark-400 text-sm">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">{property.location}</span>
          </div>
          <div className="flex items-center gap-4 mt-3 text-sm text-dark-400">
            {property.bedrooms && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                {property.bedrooms} Beds
              </span>
            )}
            {property.bathrooms && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {property.bathrooms} Baths
              </span>
            )}
            {property.area && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                {property.area}m²
              </span>
            )}
          </div>
          <div className="mt-4 pt-4 border-t border-dark-700/50">
            <span className="text-xl font-bold gold-gradient">{formatPrice(property.price)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
