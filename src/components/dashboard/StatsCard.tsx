'use client';

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
}

export default function StatsCard({ label, value, icon, trend, trendUp }: StatsCardProps) {
  return (
    <div className="card-premium p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-dark-400 uppercase tracking-wider">{label}</p>
          <p className="mt-2 text-2xl font-bold text-dark-100">{value}</p>
          {trend && (
            <span className={`inline-flex items-center gap-1 mt-1 text-xs font-medium ${trendUp ? 'text-green-400' : 'text-red-400'}`}>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={trendUp ? 'M5 10l7-7m0 0l7 7m-7-7v18' : 'M19 14l-7 7m0 0l-7-7m7 7V3'} />
              </svg>
              {trend}
            </span>
          )}
        </div>
        <div className="w-10 h-10 rounded-lg bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-500">
          {icon}
        </div>
      </div>
    </div>
  );
}
