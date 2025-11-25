import React from 'react';
import { Heart, Music, Coffee, MapPin } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-brand-light pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-display font-extrabold text-5xl text-brand-teal mb-6">More Than Just A Café</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Café Valsadi was created to be a space for the youth of Valsad to relax, enjoy, and hang out in a trendy open-air setup.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
             <div className="absolute -top-4 -left-4 w-full h-full border-4 border-brand-orange rounded-3xl"></div>
             <img 
                src="https://picsum.photos/seed/cafeabout/800/600" 
                alt="Cafe Ambience" 
                className="rounded-3xl shadow-xl relative z-10 w-full"
             />
          </div>
          <div>
            <h2 className="font-display font-bold text-3xl text-brand-teal mb-6">Our Vibe & Values</h2>
            <p className="text-gray-700 mb-6 text-lg">
              Located near Shanti Niketan Jain Temple, we offer a unique combination of great food and a full-size TURF ground for sports lovers.
            </p>
            <div className="space-y-6">
               <div className="flex items-start gap-4">
                  <div className="bg-brand-yellow/20 p-3 rounded-full text-brand-teal">
                    <Music size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">The Ambience</h3>
                    <p className="text-gray-600">Fresh air, trendy lighting, upbeat music, and huge seating space designed for long conversations.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-brand-orange/20 p-3 rounded-full text-brand-orange">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">Our Values</h3>
                    <p className="text-gray-600">Fresh taste, great service, affordability, and building a strong youth community.</p>
                  </div>
               </div>
               <div className="flex items-start gap-4">
                  <div className="bg-brand-teal/20 p-3 rounded-full text-brand-teal">
                    <Coffee size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">Why People Love Us</h3>
                    <p className="text-gray-600">The unique Turf + Café combo, kids-friendly environment, and free parking make us the top choice.</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Location Highlight */}
        <div className="bg-brand-teal rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="relative z-10">
            <MapPin size={48} className="mx-auto mb-6 text-brand-yellow" />
            <h2 className="font-display font-bold text-3xl mb-4">Visit Us Today</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
              We are located near Shanti Niketan Jain Temple, Saibaba Mandir Road, Tithal, Valsad.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full font-bold">Free Parking</span>
              <span className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full font-bold">Open Air</span>
              <span className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-full font-bold">Pet Friendly</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;