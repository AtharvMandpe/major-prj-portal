import React from 'react';
import { MapPin, DollarSign, Calendar, User, Shield, Eye } from 'lucide-react';

const LandCard = ({ land, onView, onBuy, onVerify, userRole, isOwner = false }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'disputed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800">{land.title}</h3>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(land.status)}`}>
          {land.status}
        </span>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{land.location}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <DollarSign className="w-4 h-4" />
          <span className="font-semibold text-lg">{formatPrice(land.price)}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <User className="w-4 h-4" />
          <span>Owner: {land.ownerName}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>Listed: {formatDate(land.listedDate)}</span>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-600 text-sm line-clamp-2">{land.description}</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
          {land.area} sq ft
        </span>
        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
          {land.type}
        </span>
        {land.verified && (
          <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded flex items-center gap-1">
            <Shield className="w-3 h-3" />
            Verified
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onView(land)}
          className="btn btn-outline flex-1 flex items-center justify-center gap-2"
        >
          <Eye className="w-4 h-4" />
          View Details
        </button>
        
        {userRole === 'buyer' && !isOwner && land.status === 'verified' && (
          <button
            onClick={() => onBuy(land)}
            className="btn btn-primary flex-1"
          >
            Buy Land
          </button>
        )}
        
        {userRole === 'inspector' && land.status === 'pending' && (
          <button
            onClick={() => onVerify(land)}
            className="btn btn-success flex-1"
          >
            Verify
          </button>
        )}
      </div>
    </div>
  );
};

export default LandCard;
