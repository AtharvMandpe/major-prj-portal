import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  DollarSign, 
  MapPin, 
  Calendar,
  TrendingUp,
  BarChart3,
  FileText
} from 'lucide-react';
import Modal from '../components/Modal';
import FormField from '../components/FormField';

const SellerDashboard = ({ user }) => {
  const navigate = useNavigate();
  const [lands, setLands] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingLand, setEditingLand] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    area: '',
    type: 'Residential',
    description: ''
  });
  const [errors, setErrors] = useState({});

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const mockLands = [
      {
        id: '1',
        title: 'Luxury Apartment Complex',
        location: '789 Luxury Lane, Premium District',
        price: 650000,
        area: 3000,
        type: 'Residential',
        status: 'verified',
        ownerName: user.name,
        description: 'High-end apartment complex with modern amenities and security.',
        listedDate: '2024-01-15',
        verified: true,
        images: ['/api/placeholder/400/300']
      },
      {
        id: '2',
        title: 'Warehouse Space',
        location: '456 Industrial Blvd, Warehouse District',
        price: 400000,
        area: 8000,
        type: 'Industrial',
        status: 'pending',
        ownerName: user.name,
        description: 'Large warehouse space suitable for storage or manufacturing.',
        listedDate: '2024-01-20',
        verified: false,
        images: ['/api/placeholder/400/300']
      }
    ];
    setLands(mockLands);
  }, [user]);

  const landTypes = [
    { value: 'Residential', label: 'Residential' },
    { value: 'Commercial', label: 'Commercial' },
    { value: 'Agricultural', label: 'Agricultural' },
    { value: 'Industrial', label: 'Industrial' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'Location is required';
    }

    if (!formData.price || formData.price <= 0) {
      newErrors.price = 'Valid price is required';
    }

    if (!formData.area || formData.area <= 0) {
      newErrors.area = 'Valid area is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const newLand = {
      id: editingLand ? editingLand.id : Date.now().toString(),
      title: formData.title,
      location: formData.location,
      price: parseInt(formData.price),
      area: parseInt(formData.area),
      type: formData.type,
      status: 'pending',
      ownerName: user.name,
      description: formData.description,
      listedDate: editingLand ? editingLand.listedDate : new Date().toISOString().split('T')[0],
      verified: false,
      images: ['/api/placeholder/400/300']
    };

    if (editingLand) {
      setLands(prev => prev.map(land => land.id === editingLand.id ? newLand : land));
    } else {
      setLands(prev => [newLand, ...prev]);
    }

    setShowAddModal(false);
    setEditingLand(null);
    setFormData({
      title: '',
      location: '',
      price: '',
      area: '',
      type: 'Residential',
      description: ''
    });
  };

  const handleEdit = (land) => {
    setEditingLand(land);
    setFormData({
      title: land.title,
      location: land.location,
      price: land.price.toString(),
      area: land.area.toString(),
      type: land.type,
      description: land.description
    });
    setShowAddModal(true);
  };

  const handleDelete = (landId) => {
    if (window.confirm('Are you sure you want to delete this land listing?')) {
      setLands(prev => prev.filter(land => land.id !== landId));
    }
  };

  const handleViewLand = (land) => {
    navigate(`/land/${land.id}`);
  };

  const stats = {
    totalLands: lands.length,
    verifiedLands: lands.filter(land => land.verified).length,
    pendingLands: lands.filter(land => land.status === 'pending').length,
    totalValue: lands.reduce((sum, land) => sum + land.price, 0)
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">My Land Properties</h1>
              <p className="text-gray-600">Manage your land listings and track performance</p>
            </div>
            <button
              onClick={() => {
                setEditingLand(null);
                setFormData({
                  title: '',
                  location: '',
                  price: '',
                  area: '',
                  type: 'Residential',
                  description: ''
                });
                setShowAddModal(true);
              }}
              className="btn btn-primary flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add New Land
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.totalLands}</p>
                <p className="text-gray-600">Total Listings</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.verifiedLands}</p>
                <p className="text-gray-600">Verified</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">${stats.totalValue.toLocaleString()}</p>
                <p className="text-gray-600">Total Value</p>
              </div>
            </div>
          </div>
        </div>

        {/* My Lands */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-800">
              My Land Listings ({lands.length})
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <TrendingUp className="w-4 h-4" />
              <span>Sorted by newest</span>
            </div>
          </div>
        </div>

        {/* Lands Grid */}
        {lands.length > 0 ? (
          <div className="grid grid-2 gap-6">
            {lands.map(land => (
              <div key={land.id} className="card hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-800">{land.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      land.status === 'verified' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {land.status}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleViewLand(land)}
                        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
                        title="View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEdit(land)}
                        className="p-2 text-gray-400 hover:text-green-600 transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(land.id)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{land.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    <span className="font-semibold text-lg">${land.price.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>Listed: {new Date(land.listedDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                    {land.area} sq ft
                  </span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                    {land.type}
                  </span>
                </div>

                <p className="text-gray-600 text-sm line-clamp-2">{land.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No land listings yet</h3>
            <p className="text-gray-500 mb-6">Start by adding your first land property</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn btn-primary"
            >
              Add Your First Land
            </button>
          </div>
        )}

        {/* Add/Edit Land Modal */}
        <Modal
          isOpen={showAddModal}
          onClose={() => {
            setShowAddModal(false);
            setEditingLand(null);
            setFormData({
              title: '',
              location: '',
              price: '',
              area: '',
              type: 'Residential',
              description: ''
            });
          }}
          title={editingLand ? 'Edit Land Property' : 'Add New Land Property'}
          size="lg"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-2 gap-4">
              <FormField
                label="Property Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter property title"
                required
                error={errors.title}
              />

              <FormField
                label="Land Type"
                type="select"
                name="type"
                value={formData.type}
                onChange={handleChange}
                options={landTypes}
                required
              />
            </div>

            <FormField
              label="Location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter full address"
              required
              error={errors.location}
            />

            <div className="grid grid-2 gap-4">
              <FormField
                label="Price (USD)"
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Enter price"
                required
                error={errors.price}
              />

              <FormField
                label="Area (sq ft)"
                type="number"
                name="area"
                value={formData.area}
                onChange={handleChange}
                placeholder="Enter area"
                required
                error={errors.area}
              />
            </div>

            <FormField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the property..."
              required
              textarea
              rows={4}
              error={errors.description}
            />

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="btn btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary flex-1"
              >
                {editingLand ? 'Update Property' : 'Add Property'}
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
};

export default SellerDashboard;
