import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Users, 
  FileText,
  AlertTriangle,
  BarChart3,
  Clock
} from 'lucide-react';
import Modal from '../components/Modal';

const InspectorDashboard = ({ user }) => {
  const navigate = useNavigate();
  const [pendingLands, setPendingLands] = useState([]);
  const [pendingBuyers, setPendingBuyers] = useState([]);
  const [selectedLand, setSelectedLand] = useState(null);
  const [selectedBuyer, setSelectedBuyer] = useState(null);
  const [showLandModal, setShowLandModal] = useState(false);
  const [showBuyerModal, setShowBuyerModal] = useState(false);

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const mockPendingLands = [
      {
        id: '1',
        title: 'Residential Property Downtown',
        location: '123 Main Street, Downtown',
        price: 350000,
        area: 2000,
        type: 'Residential',
        status: 'pending',
        ownerName: 'John Smith',
        description: 'Beautiful residential property in downtown area.',
        listedDate: '2024-01-15',
        verified: false,
        images: ['/api/placeholder/400/300'],
        documents: ['Property Deed', 'Survey Report', 'Tax Certificate'],
        inspectionNotes: ''
      },
      {
        id: '2',
        title: 'Commercial Office Space',
        location: '456 Business Ave, Financial District',
        price: 750000,
        area: 5000,
        type: 'Commercial',
        status: 'pending',
        ownerName: 'Sarah Johnson',
        description: 'Prime commercial space for offices.',
        listedDate: '2024-01-10',
        verified: false,
        images: ['/api/placeholder/400/300'],
        documents: ['Commercial License', 'Zoning Certificate', 'Building Plans'],
        inspectionNotes: ''
      }
    ];

    const mockPendingBuyers = [
      {
        id: '1',
        name: 'Mike Wilson',
        email: 'mike.wilson@email.com',
        phone: '+1-555-0123',
        address: '789 Oak Street, City',
        organization: '',
        status: 'pending',
        verificationDocuments: ['ID Copy', 'Income Certificate', 'Bank Statement'],
        registrationDate: '2024-01-20'
      },
      {
        id: '2',
        name: 'Lisa Brown',
        email: 'lisa.brown@email.com',
        phone: '+1-555-0456',
        address: '321 Pine Avenue, City',
        organization: '',
        status: 'pending',
        verificationDocuments: ['ID Copy', 'Income Certificate', 'Bank Statement'],
        registrationDate: '2024-01-18'
      }
    ];

    setPendingLands(mockPendingLands);
    setPendingBuyers(mockPendingBuyers);
  }, []);

  const handleVerifyLand = (landId, approved) => {
    setPendingLands(prev => 
      prev.map(land => 
        land.id === landId 
          ? { ...land, status: approved ? 'verified' : 'rejected', verified: approved }
          : land
      )
    );
    
    if (approved) {
      alert('Land property has been verified and approved!');
    } else {
      alert('Land property has been rejected. Please review the requirements.');
    }
  };

  const handleVerifyBuyer = (buyerId, approved) => {
    setPendingBuyers(prev => 
      prev.map(buyer => 
        buyer.id === buyerId 
          ? { ...buyer, status: approved ? 'verified' : 'rejected' }
          : buyer
      )
    );
    
    if (approved) {
      alert('Buyer has been verified and approved!');
    } else {
      alert('Buyer verification has been rejected. Please review the documents.');
    }
  };

  const handleViewLand = (land) => {
    setSelectedLand(land);
    setShowLandModal(true);
  };

  const handleViewBuyer = (buyer) => {
    setSelectedBuyer(buyer);
    setShowBuyerModal(true);
  };

  const stats = {
    pendingLands: pendingLands.length,
    pendingBuyers: pendingBuyers.length,
    verifiedToday: 0, // This would come from daily stats
    totalVerified: 15 // This would come from total stats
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
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Inspector Dashboard</h1>
          <p className="text-gray-600">Verify and approve land properties and buyer registrations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-3 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.pendingLands}</p>
                <p className="text-gray-600">Pending Lands</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.pendingBuyers}</p>
                <p className="text-gray-600">Pending Buyers</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stats.totalVerified}</p>
                <p className="text-gray-600">Total Verified</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pending Land Verifications */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Pending Land Verifications ({pendingLands.length})
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <AlertTriangle className="w-4 h-4" />
              <span>Requires immediate attention</span>
            </div>
          </div>

          {pendingLands.length > 0 ? (
            <div className="grid grid-2 gap-6">
              {pendingLands.map(land => (
                <div key={land.id} className="card border-l-4 border-l-yellow-500">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{land.title}</h3>
                    <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                      Pending Review
                    </span>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <FileText className="w-4 h-4" />
                      <span>Owner: {land.ownerName}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <span className="font-semibold">${land.price.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Required Documents:</p>
                    <div className="flex flex-wrap gap-2">
                      {land.documents.map((doc, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                          {doc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewLand(land)}
                      className="btn btn-outline flex-1 flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      Review Details
                    </button>
                    <button
                      onClick={() => handleVerifyLand(land.id, true)}
                      className="btn btn-success flex-1 flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleVerifyLand(land.id, false)}
                      className="btn btn-danger flex-1 flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No pending land verifications</h3>
              <p className="text-gray-500">All land properties have been reviewed</p>
            </div>
          )}
        </div>

        {/* Pending Buyer Verifications */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Pending Buyer Verifications ({pendingBuyers.length})
          </h2>

          {pendingBuyers.length > 0 ? (
            <div className="grid grid-2 gap-6">
              {pendingBuyers.map(buyer => (
                <div key={buyer.id} className="card border-l-4 border-l-blue-500">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{buyer.name}</h3>
                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                      Pending Verification
                    </span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <p className="text-gray-600">{buyer.email}</p>
                    <p className="text-gray-600">{buyer.phone}</p>
                    <p className="text-gray-600">{buyer.address}</p>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Verification Documents:</p>
                    <div className="flex flex-wrap gap-2">
                      {buyer.verificationDocuments.map((doc, index) => (
                        <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                          {doc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewBuyer(buyer)}
                      className="btn btn-outline flex-1 flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      Review
                    </button>
                    <button
                      onClick={() => handleVerifyBuyer(buyer.id, true)}
                      className="btn btn-success flex-1 flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Verify
                    </button>
                    <button
                      onClick={() => handleVerifyBuyer(buyer.id, false)}
                      className="btn btn-danger flex-1 flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No pending buyer verifications</h3>
              <p className="text-gray-500">All buyers have been verified</p>
            </div>
          )}
        </div>

        {/* Land Details Modal */}
        <Modal
          isOpen={showLandModal}
          onClose={() => setShowLandModal(false)}
          title="Land Property Details"
          size="lg"
        >
          {selectedLand && (
            <div className="space-y-6">
              <div className="grid grid-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Property Information</h3>
                  <p className="text-gray-600">{selectedLand.title}</p>
                  <p className="text-gray-600">{selectedLand.location}</p>
                  <p className="text-gray-600">${selectedLand.price.toLocaleString()}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Owner Information</h3>
                  <p className="text-gray-600">{selectedLand.ownerName}</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
                <p className="text-gray-600">{selectedLand.description}</p>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Required Documents</h3>
                <div className="space-y-2">
                  {selectedLand.documents.map((doc, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-600">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* Buyer Details Modal */}
        <Modal
          isOpen={showBuyerModal}
          onClose={() => setShowBuyerModal(false)}
          title="Buyer Verification Details"
          size="lg"
        >
          {selectedBuyer && (
            <div className="space-y-6">
              <div className="grid grid-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Personal Information</h3>
                  <p className="text-gray-600">{selectedBuyer.name}</p>
                  <p className="text-gray-600">{selectedBuyer.email}</p>
                  <p className="text-gray-600">{selectedBuyer.phone}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Address</h3>
                  <p className="text-gray-600">{selectedBuyer.address}</p>
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Verification Documents</h3>
                <div className="space-y-2">
                  {selectedBuyer.verificationDocuments.map((doc, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-600">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default InspectorDashboard;
