import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';

const categories = Array.from(new Set(MENU_ITEMS.map(item => item.category)));

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <div className="min-h-screen bg-brand-light pb-20">
      {/* Menu Header */}
      <div className="bg-brand-yellow py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-display font-extrabold text-5xl text-brand-teal mb-4">Our Menu</h1>
          <p className="text-brand-teal/80 text-xl font-medium">Delicious multi-cuisine options for everyone.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        
        {/* Category Filter - Mobile Horizontal Scroll / Desktop Flex */}
        <div className="bg-white p-4 rounded-xl shadow-lg mb-12 flex overflow-x-auto gap-4 md:justify-center no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-6 py-3 rounded-full font-bold transition-all duration-300 ${
                activeCategory === cat 
                  ? 'bg-brand-orange text-white shadow-md transform scale-105' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
          {MENU_ITEMS.filter(item => item.category === activeCategory).map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-xl text-gray-800 group-hover:text-brand-orange transition-colors">{item.name}</h3>
                <span className="font-bold text-lg text-brand-teal bg-brand-light px-3 py-1 rounded-lg">
                  {item.price}
                </span>
              </div>
              <div className="flex gap-2 mt-3">
                 {item.isSpicy && (
                   <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded-md uppercase tracking-wide">Spicy</span>
                 )}
                 {/* Visual placeholder for Veg icon since all are veg */}
                 <span className="w-4 h-4 border border-green-600 p-0.5 flex items-center justify-center rounded-sm">
                   <div className="w-full h-full bg-green-600 rounded-full"></div>
                 </span>
              </div>
            </div>
          ))}
        </div>

        {/* Download Menu CTA (Visual) */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-4">Looking for the full PDF menu?</p>
          <button className="text-brand-teal font-bold underline decoration-2 underline-offset-4 hover:text-brand-orange transition-colors">
            Download Menu PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default Menu;