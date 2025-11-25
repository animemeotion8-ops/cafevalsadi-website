import React, { useState } from 'react';
import { Menu, X, Coffee } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Turf', path: '/turf' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-brand-orange/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
            <div className="bg-brand-orange text-white p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
              <Coffee size={28} strokeWidth={2.5} />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-brand-teal">
              Café<span className="text-brand-orange">Valsadi</span>
            </span>
          </Link>
          
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-base font-semibold transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'text-brand-orange'
                    : 'text-gray-600 hover:text-brand-teal'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/turf" 
              className="bg-brand-teal text-white px-6 py-2.5 rounded-full font-bold hover:bg-brand-orange transition-colors duration-300 shadow-lg shadow-brand-teal/20"
            >
              Book Turf
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-brand-orange focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-3 rounded-md text-base font-bold ${
                   isActive(link.path) 
                    ? 'text-brand-orange bg-brand-orange/10' 
                    : 'text-gray-600 hover:text-brand-teal hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
               to="/turf"
               onClick={() => setIsOpen(false)}
               className="block mt-4 text-center bg-brand-teal text-white px-3 py-3 rounded-full font-bold mx-3"
            >
              Book Turf
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;