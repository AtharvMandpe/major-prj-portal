import React from 'react';
import { Home, Shield, FileText, Users, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container py-8">
        <div className="grid grid-3 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <Home className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold">BlockLand</span>
            </div>
            <p className="text-gray-400 text-sm mb-3">
              Secure, transparent, and tamper-proof land ownership and transfer system.
            </p>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <MapPin className="w-4 h-4" />
              <span>123 Blockchain Street, Digital City</span>
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-3">User Types</h3>
            <ul className="space-y-1">
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Users className="w-4 h-4" />
                <span>Buyers</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <FileText className="w-4 h-4" />
                <span>Sellers</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400 text-sm">
                <Shield className="w-4 h-4" />
                <span>Land Inspectors</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-3">Contact</h3>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Mail className="w-4 h-4" />
                <span>info@blockland.com</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; 2024 BlockLand. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
