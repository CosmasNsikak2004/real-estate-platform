import React from 'react';
import { Home, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <Home className="h-8 w-8 text-blue-400 mr-2" />
              <span className="text-2xl font-bold">EstateFind</span>
            </div>
            <p className="text-gray-400 mb-6">
              Your trusted partner in finding the perfect home. We make real estate simple, transparent, and accessible.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Buy Properties</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Sell Properties</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Rent Properties</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Property Management</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Market Reports</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Home Valuation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Mortgage Calculator</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Property Inspection</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Legal Services</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Investment Advice</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-center">
                <MapPin className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-400">123 Real Estate Ave, Seattle, WA 98101</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-400">(206) 555-0100</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-400">info@estatefind.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 EstateFind. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
};