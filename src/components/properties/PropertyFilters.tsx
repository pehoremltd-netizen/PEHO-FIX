'use client';

interface FilterState {
  type: string;
  minPrice: string;
  maxPrice: string;
  location: string;
  city: string;
}

interface PropertyFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

export default function PropertyFilters({ filters, onChange }: PropertyFiltersProps) {
  const update = (key: keyof FilterState, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  const clear = () => {
    onChange({ type: '', minPrice: '', maxPrice: '', location: '', city: '' });
  };

  const hasFilters = Object.values(filters).some(v => v !== '');

  return (
    <div className="glass-panel p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-sm font-semibold text-dark-100 uppercase tracking-wider">Filters</h3>
        {hasFilters && (
          <button onClick={clear} className="text-xs text-primary-500 hover:text-primary-400 transition-colors">
            Clear all
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="block text-xs font-medium text-dark-400 mb-1.5">Property Type</label>
          <select
            value={filters.type}
            onChange={e => update('type', e.target.value)}
            className="select-premium text-sm"
          >
            <option value="">All Types</option>
            <option value="HOUSE">House</option>
            <option value="LAND">Land</option>
            <option value="COMMERCIAL">Commercial</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-dark-400 mb-1.5">City</label>
          <select
            value={filters.city}
            onChange={e => update('city', e.target.value)}
            className="select-premium text-sm"
          >
            <option value="">All Cities</option>
            <option value="Lagos">Lagos</option>
            <option value="Abuja">Abuja</option>
            <option value="Enugu">Enugu</option>
            <option value="Abeokuta">Abeokuta</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-dark-400 mb-1.5">Min Price</label>
          <select
            value={filters.minPrice}
            onChange={e => update('minPrice', e.target.value)}
            className="select-premium text-sm"
          >
            <option value="">No Min</option>
            <option value="10000000">₦10M</option>
            <option value="50000000">₦50M</option>
            <option value="100000000">₦100M</option>
            <option value="250000000">₦250M</option>
            <option value="500000000">₦500M</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-dark-400 mb-1.5">Max Price</label>
          <select
            value={filters.maxPrice}
            onChange={e => update('maxPrice', e.target.value)}
            className="select-premium text-sm"
          >
            <option value="">No Max</option>
            <option value="50000000">₦50M</option>
            <option value="100000000">₦100M</option>
            <option value="250000000">₦250M</option>
            <option value="500000000">₦500M</option>
            <option value="1000000000">₦1B+</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            onClick={clear}
            className={`btn-secondary text-sm w-full ${!hasFilters ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={!hasFilters}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
