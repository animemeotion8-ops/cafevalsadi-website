import React from 'react';
import { Facebook, Instagram, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-brand-teal text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-display font-bold text-3xl mb-4 text-brand-yellow">Café Valsadi</h3>
            <p className="text-gray-200 mb-6 leading-relaxed">
              Valsad’s favorite youth spot. Fresh vibes, great food, and the best turf in town.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-orange transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-brand-orange transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-6 text-brand-neon">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/menu" className="text-gray-200 hover:text-brand-yellow transition-colors">Our Menu</Link></li>
              <li><Link to="/turf" className="text-gray-200 hover:text-brand-yellow transition-colors">Book Turf</Link></li>
              <li><Link to="/about" className="text-gray-200 hover:text-brand-yellow transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-200 hover:text-brand-yellow transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-6 text-brand-neon">Features</h4>
            <ul className="space-y-3 text-gray-200">
              <li>Open-Air Seating</li>
              <li>Free Parking</li>
              <li>Multi-Cuisine</li>
              <li>Sports Turf</li>
              <li>Live Screening</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-6 text-brand-neon">Visit Us</h4>
            <div className="flex items-start space-x-3 mb-4 text-gray-200">
              <MapPin className="mt-1 flex-shrink-0 text-brand-yellow" size={20} />
              <p>Near Shanti Niketan Jain Temple, Saibaba Mandir Road, Tithal, Valsad, Gujarat 396030</p>
            </div>
            <div className="flex items-center space-x-3 text-gray-200">
              <Phone className="flex-shrink-0 text-brand-yellow" size={20} />
              <p>083203 52220</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Café Valsadi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;