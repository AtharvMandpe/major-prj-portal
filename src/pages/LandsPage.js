import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  DollarSign, 
  Star,
  TrendingUp,
  Grid,
  List
} from 'lucide-react';
import LandCard from '../components/LandCard';

const LandsPage = ({ user }) => {
  const [lands, setLands] = useState([]);
  const [filteredLands, setFilteredLands] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 1000000]);
  const [selectedType, setSelectedType] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const mockLands = [
      {
        id: '1',
        title: 'Modern Villa in Downtown',
        location: '123 Main Street, Downtown',
        price: 450000,
        area: 2500,
        type: 'Residential',
        status: 'verified',
        ownerName: 'John Smith',
        description: 'Beautiful modern villa with 3 bedrooms, 2 bathrooms, and a spacious garden. Perfect for families looking for luxury living in the heart of the city.',
        listedDate: '2024-01-15',
        verified: true,
        images: ['/api/placeholder/400/300']
      },
      {
        id: '2',
        title: 'Commercial Office Space',
        location: '456 Business Ave, Financial District',
        price: 750000,
        area: 5000,
        type: 'Commercial',
        status: 'verified',
        ownerName: 'Sarah Johnson',
        description: 'Prime commercial space perfect for offices or retail business. Located in the financial district with excellent connectivity.',
        listedDate: '2024-01-10',
        verified: true,
        images: ['/api/placeholder/400/300']
      },
      {
        id: '3',
        title: 'Agricultural Land',
        location: '789 Farm Road, Rural Area',
        price: 200000,
        area: 10000,
        type: 'Agricultural',
        status: 'pending',
        ownerName: 'Mike Wilson',
        description: 'Large agricultural land suitable for farming or development. Rich soil and good water access.',
        listedDate: '2024-01-20',
        verified: false,
        images: ['/api/placeholder/400/300']
      },
      {
        id: '4',
        title: 'Luxury Apartment Complex',
        location: '321 Elite Boulevard, Premium District',
        price: 1200000,
        area: 8000,
        type: 'Residential',
        status: 'verified',
        ownerName: 'David Brown',
        description: 'High-end apartment complex with modern amenities, security, and concierge services.',
        listedDate: '2024-01-05',
        verified: true,
        images: ['/api/placeholder/400/300']
      },
      {
        id: '5',
        title: 'Industrial Warehouse',
        location: '654 Industrial Zone, Manufacturing District',
        price: 600000,
        area: 12000,
        type: 'Industrial',
        status: 'verified',
        ownerName: 'Lisa Davis',
        description: 'Large warehouse space suitable for manufacturing, storage, or distribution.',
        listedDate: '2024-01-12',
        verified: true,
        images: ['/api/placeholder/400/300']
      },
      {
        id: '6',
        title: 'Retail Space Downtown',
        location: '987 Shopping Street, Commercial Center',
        price: 400000,
        area: 3000,
        type: 'Commercial',
        status: 'pending',
        ownerName: 'Robert Taylor',
        description: 'Prime retail space in downtown commercial center with high foot traffic.',
        listedDate: '2024-01-18',
        verified: false,
        images: ['/api/placeholder/400/300']
      }
    ];
    setLands(mockLands);
    setFilteredLands(mockLands);
  }, []);

  // Filter and sort lands
  useEffect(() => {
    let filtered = lands.filter(land => {
      const matchesSearch = land.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          land.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          land.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = land.price >= priceRange[0] && land.price <= priceRange[1];
      const matchesType = !selectedType || land.type === selectedType;
      const matchesStatus = !selectedStatus || land.status === selectedStatus;
      
      return matchesSearch && matchesPrice && matchesType && matchesStatus;
    });

    // Sort lands
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'area-large':
          return b.area - a.area;
        case 'area-small':
          return a.area - b.area;
        case 'oldest':
          return new Date(a.listedDate) - new Date(b.listedDate);
        case 'newest':
        default:
          return new Date(b.listedDate) - new Date(a.listedDate);
      }
    });
    
    setFilteredLands(filtered);
  }, [lands, searchTerm, priceRange, selectedType, selectedStatus, sortBy]);

  const handleViewLand = (land) => {
    window.location.href = `/land/${land.id}`;
  };

  const handleBuyLand = (land) => {
    if (!user) {
      alert('Please login to purchase land properties');
      return;
    }
    alert(`Initiating purchase of ${land.title} for $${land.price.toLocaleString()}`);
  };

  const landTypes = ['Residential', 'Commercial', 'Agricultural', 'Industrial'];
  const statusOptions = [
    { value: 'verified', label: 'Verified' },
    { value: 'pending', label: 'Pending' },
    { value: 'disputed', label: 'Disputed' }
  ];
  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'area-large', label: 'Area: Largest First' },
    { value: 'area-small', label: 'Area: Smallest First' }
  ];

  const stats = {
    totalLands: lands.length,
    verifiedLands: lands.filter(land => land.verified).length,
    averagePrice: lands.length > 0 ? Math.round(lands.reduce((sum, land) => sum + land.price, 0) / lands.length) : 0,
    totalValue: lands.reduce((sum, land) => sum + land.price, 0)
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Browse Land Properties</h1>
          <p className="text-gray-600">Discover verified land properties available for purchase</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.totalLands}</p>
                <p className="text-gray-600">Total Properties</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Star className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.verifiedLands}</p>
                <p className="text-gray-600">Verified Properties</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">${stats.averagePrice.toLocaleString()}</p>
                <p className="text-gray-600">Average Price</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="card mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search properties by title, location, or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="form-input"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn btn-outline flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>

              <div className="flex border border-gray-300 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-2 lg:grid-4 gap-4">
                <div>
                  <label className="form-label">Price Range</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                      className="form-input"
                    />
                    <span className="text-gray-500">to</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 1000000])}
                      className="form-input"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="form-label">Property Type</label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="form-input"
                  >
                    <option value="">All Types</option>
                    {landTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">Status</label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="form-input"
                  >
                    <option value="">All Status</option>
                    {statusOptions.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setPriceRange([0, 1000000]);
                      setSelectedType('');
                      setSelectedStatus('');
                    }}
                    className="btn btn-secondary w-full"
                  >
                    Clear Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-800">
              {filteredLands.length} Properties Found
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <TrendingUp className="w-4 h-4" />
              <span>Sorted by {sortOptions.find(opt => opt.value === sortBy)?.label}</span>
            </div>
          </div>
        </div>

        {/* Lands Grid/List */}
        {filteredLands.length > 0 ? (
          <div className={viewMode === 'grid' ? 'grid grid-2 gap-6' : 'space-y-4'}>
            {filteredLands.map(land => (
              <LandCard
                key={land.id}
                land={land}
                onView={handleViewLand}
                onBuy={handleBuyLand}
                userRole={user?.role}
                isOwner={user && land.ownerName === user.name}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No properties found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search criteria or filters</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setPriceRange([0, 1000000]);
                setSelectedType('');
                setSelectedStatus('');
              }}
              className="btn btn-primary"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LandsPage;
