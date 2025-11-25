import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Quote } from 'lucide-react';
import { FEATURES, REVIEWS, FAQS } from '../constants';

const Home = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-brand-teal">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20">
            <div className="absolute -top-20 -left-20 w-96 h-96 bg-brand-yellow rounded-full blur-3xl mix-blend-multiply filter animate-pulse"></div>
            <div className="absolute top-1/2 -right-20 w-80 h-80 bg-brand-orange rounded-full blur-3xl mix-blend-multiply filter"></div>
            <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-brand-neon rounded-full blur-3xl mix-blend-multiply filter"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block py-1 px-3 rounded-full bg-brand-neon/20 text-brand-neon border border-brand-neon/50 font-bold text-sm mb-6 tracking-wide">
              VALSAD'S HOTTEST SPOT
            </span>
            <h1 className="font-display font-bold text-5xl md:text-7xl text-white leading-tight mb-6">
              Fresh Vibes. <br/>
              <span className="text-brand-yellow">Great Food.</span> <br/>
              Open-Air Hangouts.
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Valsad’s favorite youth spot for delicious food, chill ambience, and the only café with a TURF facility for sports lovers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/menu" className="px-8 py-4 bg-brand-yellow hover:bg-yellow-400 text-brand-teal font-extrabold rounded-full transition-all hover:scale-105 shadow-lg shadow-brand-yellow/30 flex items-center justify-center gap-2">
                Order Now <ArrowRight size={20} />
              </Link>
              <Link to="/turf" className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-brand-teal transition-all flex items-center justify-center">
                Book Turf Slot
              </Link>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-md md:max-w-full relative">
            <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 rotate-3 hover:rotate-0 transition-all duration-500">
              <img 
                src="https://picsum.photos/seed/cafevalsadi2/800/800" 
                alt="Cafe Valsadi Vibe" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-teal/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-bold text-2xl">Open Air</p>
                <p className="text-brand-yellow">Experience the breeze</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-gray-900 mb-4">Why Choose Us?</h2>
            <div className="w-24 h-1 bg-brand-orange mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-gray-50 hover:bg-brand-light hover:shadow-xl transition-all duration-300 border border-transparent hover:border-brand-orange/20 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 text-brand-orange shadow-md group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-xl mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display font-bold text-4xl text-gray-900 mb-2">Our Favorites</h2>
              <p className="text-gray-600">What everyone is talking about</p>
            </div>
            <Link to="/menu" className="hidden md:flex items-center gap-2 text-brand-orange font-bold hover:text-brand-teal transition-colors">
              View Full Menu <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Combos', img: 'https://picsum.photos/seed/food1/400/400' },
              { name: 'Pizza', img: 'https://picsum.photos/seed/pizza/400/400' },
              { name: 'Burgers', img: 'https://picsum.photos/seed/burger/400/400' },
              { name: 'Turf', img: 'https://picsum.photos/seed/football/400/400' }
            ].map((cat, idx) => (
              <div key={idx} className="relative group overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer">
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 text-white font-bold text-xl md:text-2xl">{cat.name}</h3>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/menu" className="inline-flex items-center gap-2 text-brand-orange font-bold">
              View Full Menu <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Preview */}
      <section className="py-20 bg-brand-teal text-white overflow-hidden relative">
         <div className="absolute top-0 right-0 p-20 opacity-10">
            <Quote size={200} />
         </div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <h2 className="font-display font-bold text-4xl mb-12 text-center">What They Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {REVIEWS.slice(0, 3).map((review, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-white/20 transition-colors">
                  <div className="flex gap-1 mb-4 text-brand-yellow">
                    {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                  </div>
                  <p className="mb-6 italic text-lg opacity-90">"{review.text}"</p>
                  <div className="font-bold text-brand-neon">— {review.name}</div>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
               <Link to="/testimonials" className="inline-block px-8 py-3 rounded-full bg-white text-brand-teal font-bold hover:bg-brand-yellow transition-colors">
                 Read More Reviews
               </Link>
            </div>
         </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="font-display font-bold text-3xl text-center mb-12">Frequently Asked Questions</h2>
           <div className="space-y-4">
             {FAQS.map((faq, idx) => (
               <div key={idx} className="bg-brand-light rounded-2xl p-6">
                 <h3 className="font-bold text-lg text-brand-teal mb-2 flex items-center gap-2">
                   <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
                   {faq.question}
                 </h3>
                 <p className="text-gray-600 ml-4">{faq.answer}</p>
               </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;