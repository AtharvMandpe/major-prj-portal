import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, FileText, CheckCircle, ArrowRight, Home, MapPin, DollarSign } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: <Shield className="w-8 h-8 text-blue-600" />,
      title: "Secure & Tamper-Proof",
      description: "Blockchain technology ensures land records cannot be altered or forged"
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "Transparent Ownership",
      description: "Complete ownership history visible to all parties with public verification"
    },
    {
      icon: <FileText className="w-8 h-8 text-purple-600" />,
      title: "Digital Land Assets",
      description: "Each land parcel registered as a unique digital asset with secure ID"
    }
  ];

  const userTypes = [
    {
      role: 'buyer',
      title: 'Land Buyers',
      description: 'Browse and purchase verified land properties',
      icon: <Users className="w-12 h-12 text-blue-600" />,
      features: ['View all available lands', 'Purchase verified properties', 'Track ownership history', 'Secure transactions']
    },
    {
      role: 'seller',
      title: 'Land Sellers',
      description: 'List and manage your land properties',
      icon: <FileText className="w-12 h-12 text-green-600" />,
      features: ['List your properties', 'Manage land details', 'Track sales history', 'Receive payments']
    },
    {
      role: 'inspector',
      title: 'Land Inspectors',
      description: 'Verify and approve land transactions',
      icon: <Shield className="w-12 h-12 text-purple-600" />,
      features: ['Verify land authenticity', 'Approve transactions', 'Manage disputes', 'Government oversight']
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white">
        <div className="container py-20">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold text-gray-800 mb-6">
              Blockchain-Based Land Ownership System
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Secure, transparent, and tamper-proof land registration and ownership transfer system. 
              Eliminate fraud, disputes, and corruption in land records.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn btn-primary">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/lands" className="btn btn-outline">
                View Properties
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Key Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our blockchain-based system provides security and transparency 
              for land ownership and transfer processes.
            </p>
          </div>
          
          <div className="grid grid-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="card text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              User Types
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Whether you're buying, selling, or verifying land properties, 
              our system provides the tools you need.
            </p>
          </div>
          
          <div className="grid grid-3 gap-6">
            {userTypes.map((userType, index) => (
              <div key={index} className="card">
                <div className="text-center mb-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    {userType.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{userType.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{userType.description}</p>
                </div>
                <ul className="space-y-2 mb-6">
                  {userType.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-gray-600 text-sm">
                      <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  to={`/register?role=${userType.role}`}
                  className="btn btn-primary w-full"
                >
                  Register as {userType.title}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="container text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white mb-8 max-w-2xl mx-auto opacity-90">
            Join our platform for secure, transparent land transactions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn bg-white text-primary hover:bg-gray-100">
              Get Started
            </Link>
            <Link to="/login" className="btn border border-white text-white hover:bg-white hover:text-primary">
              Sign In
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
