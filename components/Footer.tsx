"use client";

import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Guest House Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-green-400">Mountain View Guest House</h3>
            <p className="text-gray-300 leading-relaxed">
              A peaceful retreat in nature's embrace, offering comfort, tranquility, and warm hospitality.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-green-600 p-2 rounded-full hover:bg-green-700 transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" className="bg-green-600 p-2 rounded-full hover:bg-green-700 transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="bg-green-600 p-2 rounded-full hover:bg-green-700 transition-colors">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Home</a></li>
              <li><a href="#rooms" className="text-gray-300 hover:text-green-400 transition-colors">Rooms</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-green-400 transition-colors">About</a></li>
              <li><a href="#gallery" className="text-gray-300 hover:text-green-400 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-green-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Free WiFi</li>
              <li>Room Service</li>
              <li>Free Parking</li>
              <li>Garden Access</li>
              <li>Mountain Views</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={16} className="text-green-400" />
                <span className="text-gray-300 text-sm">123 Mountain View Road, Nature Valley</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-green-400" />
                <span className="text-gray-300 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-green-400" />
                <span className="text-gray-300 text-sm">info@guesthouse.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} Mountain View Guest House. All rights reserved. 
            <span className="ml-2">Made with ❤️ for our guests</span>
          </p>
        </div>
      </div>
    </footer>
  );
}