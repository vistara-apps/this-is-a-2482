import React, { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { categories } from '../data/mockData';

const SearchBar = ({ onSearch, onFilter, searchTerm, filters }) => {
  const [showFilters, setShowFilters] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchTerm || '');
  const [localFilters, setLocalFilters] = useState(filters || {
    category: '',
    priceRange: '',
    manufacturer: ''
  });

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(localSearch);
  };

  const handleFilterChange = (key, value) => {
    const updatedFilters = { ...localFilters, [key]: value };
    setLocalFilters(updatedFilters);
    onFilter(updatedFilters);
  };

  const clearFilters = () => {
    const clearedFilters = { category: '', priceRange: '', manufacturer: '' };
    setLocalFilters(clearedFilters);
    onFilter(clearedFilters);
  };

  const hasActiveFilters = Object.values(localFilters).some(value => value !== '');

  return (
    <div className="w-full">
      {/* Search Input */}
      <form onSubmit={handleSearch} className="relative">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-dark-text-secondary" size={20} />
          <input
            type="text"
            placeholder="Search for bearings, gears, fasteners..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-12 pr-24 py-4 bg-dark-surface border border-gray-600 rounded-xl text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 rounded-lg transition-colors ${
                showFilters || hasActiveFilters 
                  ? 'bg-accent text-white' 
                  : 'text-dark-text-secondary hover:text-accent hover:bg-dark-surface-light'
              }`}
            >
              <Filter size={18} />
            </button>
            <button
              type="submit"
              className="bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors"
            >
              Search
            </button>
          </div>
        </div>
      </form>

      {/* Filters Panel */}
      {showFilters && (
        <div className="mt-4 p-6 bg-dark-surface rounded-xl border border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-dark-text-primary">Filters</h3>
            <div className="flex items-center space-x-2">
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-dark-text-secondary hover:text-accent text-sm"
                >
                  Clear all
                </button>
              )}
              <button
                onClick={() => setShowFilters(false)}
                className="text-dark-text-secondary hover:text-accent"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Category
              </label>
              <select
                value={localFilters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="w-full input-field"
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat.categoryID} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range Filter */}
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Price Range
              </label>
              <select
                value={localFilters.priceRange}
                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                className="w-full input-field"
              >
                <option value="">Any Price</option>
                <option value="0-5">$0 - $5</option>
                <option value="5-15">$5 - $15</option>
                <option value="15-30">$15 - $30</option>
                <option value="30+">$30+</option>
              </select>
            </div>

            {/* Manufacturer Filter */}
            <div>
              <label className="block text-sm font-medium text-dark-text-primary mb-2">
                Manufacturer
              </label>
              <select
                value={localFilters.manufacturer}
                onChange={(e) => handleFilterChange('manufacturer', e.target.value)}
                className="w-full input-field"
              >
                <option value="">All Manufacturers</option>
                <option value="SKF">SKF</option>
                <option value="Boston Gear">Boston Gear</option>
                <option value="McMaster-Carr">McMaster-Carr</option>
                <option value="Custom Design">Custom Design</option>
                <option value="Lovejoy">Lovejoy</option>
                <option value="Hammond">Hammond</option>
                <option value="NSK">NSK</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;