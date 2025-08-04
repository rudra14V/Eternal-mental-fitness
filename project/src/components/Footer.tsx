import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Brain } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Brain className="h-8 w-8 text-purple-400" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Eternal
              </span>
            </div>
            <p className="text-gray-300 text-sm">
              Transforming mental wellness through innovative sessions, consultancies, and community support.
            </p>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-gray-300">+91 7207710369</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-gray-300">imv25126636@gmail.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-purple-400 mt-1" />
                <div className="text-sm text-gray-300">
                  <p>Mental Wellness Center</p>
                  <p>Innovation District</p>
                  <p>Tech City, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <a href="/about" className="block text-sm text-gray-300 hover:text-purple-400 transition-colors">About Us</a>
              <a href="/services" className="block text-sm text-gray-300 hover:text-purple-400 transition-colors">Services</a>
              <a href="/contact" className="block text-sm text-gray-300 hover:text-purple-400 transition-colors">Contact</a>
              <a href="/login" className="block text-sm text-gray-300 hover:text-purple-400 transition-colors">Login</a>
            </div>
          </div>

          {/* Team */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold mb-4">Our Team</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  SV
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-200">Sai Vivash</p>
                  <p className="text-xs text-gray-400">Founder</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-pink-600 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  M
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-200">Maulya</p>
                  <p className="text-xs text-gray-400">Co-Founder</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  A
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-200">Aniket</p>
                  <p className="text-xs text-gray-400">Co-Founder</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © 2025 Eternal Mental Fitness Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;