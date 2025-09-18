import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  DollarSign, 
  User, 
  Phone, 
  Mail,
  Home,
  Square,
  FileText,
  CheckCircle,
  AlertTriangle,
  Share2,
  Heart,
  MessageCircle
} from 'lucide-react';
import Modal from '../components/Modal';

const LandDetailsPage = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [land, setLand] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);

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
        ownerEmail: 'john.smith@email.com',
        ownerPhone: '+1-555-0123',
        description: 'Beautiful modern villa with 3 bedrooms, 2 bathrooms, and a spacious garden. Perfect for families looking for luxury living in the heart of the city. This property features high-end finishes, energy-efficient appliances, and a private backyard perfect for entertaining.',
        listedDate: '2024-01-15',
        verified: true,
        images: ['/api/placeholder/800/600', '/api/placeholder/800/600', '/api/placeholder/800/600'],
        features: [
          '3 Bedrooms',
          '2 Bathrooms',
          'Spacious Garden',
          'Modern Kitchen',
          'Energy Efficient',
          'Private Parking',
          'Security System',
          'Near Schools'
        ],
        documents: [
          'Property Deed',
          'Survey Report',
          'Tax Certificate',
          'Insurance Policy',
          'Building Plans'
        ],
        history: [
          { date: '2024-01-15', event: 'Property listed for sale', type: 'listing' },
          { date: '2023-12-01', event: 'Property verified by inspector', type: 'verification' },
          { date: '2023-11-15', event: 'Previous owner transferred', type: 'transfer' }
        ]
      }
    ];

    const foundLand = mockLands.find(l => l.id === id);
    setLand(foundLand);
    setLoading(false);
  }, [id]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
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

  const handlePurchase = () => {
    if (!user) {
      alert('Please login to purchase this property');
      return;
    }
    setShowPurchaseModal(true);
  };

  const handleContactOwner = () => {
    if (!user) {
      alert('Please login to contact the owner');
      return;
    }
    setShowContactModal(true);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: land.title,
        text: land.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading property details...</p>
        </div>
      </div>
    );
  }

  if (!land) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Home className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-600 mb-2">Property Not Found</h2>
          <p className="text-gray-500 mb-6">The property you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/lands')}
            className="btn btn-primary"
          >
            Browse Properties
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Properties
        </button>

        <div className="grid grid-2 gap-8">
          {/* Main Content */}
          <div className="space-y-8">
            {/* Property Images */}
            <div className="card p-0 overflow-hidden">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                <img
                  src={land.images[0]}
                  alt={land.title}
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">{land.title}</h1>
                    <div className="flex items-center gap-2 text-gray-600 mb-2">
                      <MapPin className="w-5 h-5" />
                      <span>{land.location}</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(land.status)}`}>
                      {land.status}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsFavorited(!isFavorited)}
                      className={`p-2 rounded-lg transition-colors ${
                        isFavorited ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
                      }`}
                    >
                      <Heart className="w-5 h-5" />
                    </button>
                    <button
                      onClick={handleShare}
                      className="p-2 bg-gray-100 text-gray-600 hover:bg-blue-100 hover:text-blue-600 rounded-lg transition-colors"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-6 h-6 text-green-600" />
                    <span className="text-3xl font-bold text-gray-800">{formatPrice(land.price)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Square className="w-6 h-6 text-blue-600" />
                    <span className="text-xl text-gray-600">{land.area.toLocaleString()} sq ft</span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handlePurchase}
                    className="btn btn-primary flex-1 flex items-center justify-center gap-2"
                  >
                    <DollarSign className="w-5 h-5" />
                    Purchase Property
                  </button>
                  <button
                    onClick={handleContactOwner}
                    className="btn btn-outline flex-1 flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Contact Owner
                  </button>
                </div>
              </div>
            </div>

            {/* Property Description */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Description</h2>
              <p className="text-gray-600 leading-relaxed">{land.description}</p>
            </div>

            {/* Property Features */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Features & Amenities</h2>
              <div className="grid grid-2 gap-3">
                {land.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Property History */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Property History</h2>
              <div className="space-y-4">
                {land.history.map((event, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="text-gray-800 font-medium">{event.event}</p>
                      <p className="text-gray-500 text-sm">{formatDate(event.date)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Owner Information */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Owner Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-800">{land.ownerName}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-600">{land.ownerEmail}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-600">{land.ownerPhone}</span>
                </div>
              </div>
            </div>

            {/* Property Details */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Property Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="text-gray-800 font-medium">{land.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Area:</span>
                  <span className="text-gray-800 font-medium">{land.area.toLocaleString()} sq ft</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Listed:</span>
                  <span className="text-gray-800 font-medium">{formatDate(land.listedDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`px-2 py-1 rounded text-sm font-medium ${getStatusColor(land.status)}`}>
                    {land.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Verification Status */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Verification Status</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  {land.verified ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : (
                    <AlertTriangle className="w-6 h-6 text-yellow-600" />
                  )}
                  <span className={land.verified ? 'text-green-600' : 'text-yellow-600'}>
                    {land.verified ? 'Verified by Government' : 'Pending Verification'}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  {land.verified 
                    ? 'This property has been verified and approved by land inspectors.'
                    : 'This property is currently under review by land inspectors.'
                  }
                </div>
              </div>
            </div>

            {/* Required Documents */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Required Documents</h3>
              <div className="space-y-2">
                {land.documents.map((doc, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span className="text-gray-600 text-sm">{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Owner Modal */}
        <Modal
          isOpen={showContactModal}
          onClose={() => setShowContactModal(false)}
          title="Contact Property Owner"
        >
          <div className="space-y-4">
            <p className="text-gray-600">
              You are about to contact <strong>{land.ownerName}</strong> about the property <strong>{land.title}</strong>.
            </p>
            <div className="space-y-3">
              <div>
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Inquiry about property"
                  defaultValue={`Inquiry about ${land.title}`}
                />
              </div>
              <div>
                <label className="form-label">Message</label>
                <textarea
                  className="form-textarea"
                  rows={4}
                  placeholder="Write your message here..."
                />
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowContactModal(false)}
                className="btn btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Message sent to owner!');
                  setShowContactModal(false);
                }}
                className="btn btn-primary flex-1"
              >
                Send Message
              </button>
            </div>
          </div>
        </Modal>

        {/* Purchase Modal */}
        <Modal
          isOpen={showPurchaseModal}
          onClose={() => setShowPurchaseModal(false)}
          title="Purchase Property"
          size="lg"
        >
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{land.title}</h3>
              <p className="text-gray-600">{land.location}</p>
              <p className="text-3xl font-bold text-green-600 mt-4">{formatPrice(land.price)}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Purchase Terms</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Payment will be processed through secure blockchain transaction</li>
                <li>• Property ownership will be transferred immediately upon payment</li>
                <li>• All legal documents will be provided digitally</li>
                <li>• 30-day money-back guarantee if property doesn't match description</li>
              </ul>
            </div>

            <div className="space-y-4">
              <div>
                <label className="form-label">Payment Method</label>
                <select className="form-input">
                  <option>Blockchain Wallet</option>
                  <option>Bank Transfer</option>
                  <option>Cryptocurrency</option>
                </select>
              </div>
              <div>
                <label className="form-label">Special Instructions (Optional)</label>
                <textarea
                  className="form-textarea"
                  rows={3}
                  placeholder="Any special requests or instructions..."
                />
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowPurchaseModal(false)}
                className="btn btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Purchase initiated! You will be redirected to payment processing.');
                  setShowPurchaseModal(false);
                }}
                className="btn btn-primary flex-1"
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default LandDetailsPage;
