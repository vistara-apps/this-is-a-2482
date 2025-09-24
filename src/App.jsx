import React, { useState, useEffect } from 'react';
import AppShell from './components/AppShell';
import SearchBar from './components/SearchBar';
import PartCard from './components/PartCard';
import PartDetailsModal from './components/PartDetailsModal';
import ManufacturingRequestModal from './components/ManufacturingRequestModal';
import { parts, categories } from './data/mockData';
import { Grid, List, Zap, Package, Users, Award } from 'lucide-react';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    priceRange: '',
    manufacturer: ''
  });
  const [filteredParts, setFilteredParts] = useState(parts);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedPart, setSelectedPart] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showManufacturingModal, setShowManufacturingModal] = useState(false);
  const [cart, setCart] = useState([]);
  const [manufacturingRequests, setManufacturingRequests] = useState([]);

  // Filter parts based on search and filters
  useEffect(() => {
    let filtered = parts;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(part =>
        part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        part.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        part.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
        part.manufacturer.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(part => part.category === filters.category);
    }

    // Price range filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(p => p.replace('+', ''));
      filtered = filtered.filter(part => {
        if (filters.priceRange === '30+') return part.priceUSD >= 30;
        return part.priceUSD >= parseFloat(min) && part.priceUSD <= parseFloat(max);
      });
    }

    // Manufacturer filter
    if (filters.manufacturer) {
      filtered = filtered.filter(part => part.manufacturer === filters.manufacturer);
    }

    setFilteredParts(filtered);
  }, [searchTerm, filters]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
  };

  const handleViewDetails = (part) => {
    setSelectedPart(part);
    setShowDetailsModal(true);
  };

  const handleAddToCart = (part) => {
    setCart(prev => {
      const existing = prev.find(item => item.partID === part.partID);
      if (existing) {
        return prev.map(item =>
          item.partID === part.partID
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...part, quantity: 1 }];
    });
  };

  const handleRequestManufacturing = (part) => {
    setSelectedPart(part);
    setShowManufacturingModal(true);
  };

  const handleSubmitManufacturingRequest = async (request) => {
    setManufacturingRequests(prev => [...prev, request]);
    console.log('Manufacturing request submitted:', request);
    // Here you would typically send the request to your backend
  };

  const stats = [
    { icon: Package, label: 'Parts Available', value: '10,000+' },
    { icon: Users, label: 'Manufacturing Partners', value: '50+' },
    { icon: Zap, label: 'Avg. Download Time', value: '<30s' },
    { icon: Award, label: 'Customer Satisfaction', value: '99%' }
  ];

  return (
    <AppShell>
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-dark-text-primary mb-6">
          Your Instant CAD Parts Library
        </h1>
        <p className="text-xl text-dark-text-secondary mb-8 max-w-3xl mx-auto">
          Discover, download, and order specialized CAD parts with integrated on-demand manufacturing. 
          From bearings to brackets, we've got the parts you need.
        </p>
        
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-accent bg-opacity-20 rounded-lg mb-3">
                  <Icon size={24} className="text-accent" />
                </div>
                <div className="text-2xl font-bold text-dark-text-primary">{stat.value}</div>
                <div className="text-sm text-dark-text-secondary">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Search Section */}
      <div className="mb-8">
        <SearchBar
          onSearch={handleSearch}
          onFilter={handleFilter}
          searchTerm={searchTerm}
          filters={filters}
        />
      </div>

      {/* Results Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-dark-text-primary">
            {searchTerm || Object.values(filters).some(f => f) ? 'Search Results' : 'All Parts'}
          </h2>
          <p className="text-dark-text-secondary">
            {filteredParts.length} part{filteredParts.length !== 1 ? 's' : ''} found
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid' 
                ? 'bg-accent text-white' 
                : 'text-dark-text-secondary hover:text-accent hover:bg-dark-surface-light'
            }`}
          >
            <Grid size={20} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'list' 
                ? 'bg-accent text-white' 
                : 'text-dark-text-secondary hover:text-accent hover:bg-dark-surface-light'
            }`}
          >
            <List size={20} />
          </button>
        </div>
      </div>

      {/* Parts Grid */}
      {filteredParts.length > 0 ? (
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {filteredParts.map(part => (
            <PartCard
              key={part.partID}
              part={part}
              onViewDetails={handleViewDetails}
              onAddToCart={handleAddToCart}
              onRequestManufacturing={handleRequestManufacturing}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Package size={64} className="text-dark-text-secondary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-dark-text-primary mb-2">No parts found</h3>
          <p className="text-dark-text-secondary">
            Try adjusting your search terms or filters to find what you're looking for.
          </p>
        </div>
      )}

      {/* Modals */}
      <PartDetailsModal
        part={selectedPart}
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        onAddToCart={handleAddToCart}
        onRequestManufacturing={handleRequestManufacturing}
      />

      <ManufacturingRequestModal
        part={selectedPart}
        isOpen={showManufacturingModal}
        onClose={() => setShowManufacturingModal(false)}
        onSubmitRequest={handleSubmitManufacturingRequest}
      />
    </AppShell>
  );
}

export default App;