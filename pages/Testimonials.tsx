import React from 'react';
import { REVIEWS } from '../constants';
import { Star, MessageCircle } from 'lucide-react';

const Testimonials = () => {
  return (
    <div className="min-h-screen bg-brand-light py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-brand-orange font-bold tracking-wider uppercase">Loved by Locals</span>
          <h1 className="font-display font-extrabold text-5xl text-gray-900 mt-2">Wall of Love</h1>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {REVIEWS.map((review, idx) => (
             <div key={idx} className="break-inside-avoid bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex justify-between items-start mb-4">
                   <div className="flex gap-1 text-brand-yellow">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={20} fill="currentColor" />
                      ))}
                   </div>
                   <MessageCircle size={24} className="text-brand-teal/20" />
                </div>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-gradient-to-br from-brand-orange to-brand-yellow rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {review.name.charAt(0)}
                   </div>
                   <div>
                      <h4 className="font-bold text-gray-900">{review.name}</h4>
                      {review.role && <p className="text-sm text-brand-teal font-medium">{review.role}</p>}
                   </div>
                </div>
             </div>
          ))}
        </div>

        <div className="mt-20 bg-brand-teal rounded-3xl p-12 text-center text-white">
           <h2 className="font-display font-bold text-3xl mb-4">Have you visited us?</h2>
           <p className="text-lg opacity-90 mb-8">We'd love to hear about your experience!</p>
           <button className="bg-white text-brand-teal font-bold py-3 px-8 rounded-full hover:bg-brand-neon hover:text-black transition-colors">
             Leave a Review
           </button>
        </div>

      </div>
    </div>
  );
};

export default Testimonials;