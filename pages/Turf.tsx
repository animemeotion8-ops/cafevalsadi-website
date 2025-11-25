import React, { useState } from 'react';
import { Trophy, Calendar, Clock, Sun, Users, Activity, CheckCircle } from 'lucide-react';
import { TURF_FAQS } from '../constants';

const Turf = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! We will call you to confirm your slot.');
    setFormData({ name: '', phone: '', date: '', time: '' });
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <div className="relative h-[60vh] w-full bg-black">
        <img 
          src="https://picsum.photos/seed/footballturf/1600/900" 
          alt="Turf Ground" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
           <span className="text-brand-neon font-bold tracking-widest uppercase mb-4 animate-bounce">Valsad's Only Combo</span>
           <h1 className="font-display font-extrabold text-6xl text-white mb-4">Play. Chill. Repeat.</h1>
           <p className="text-xl text-gray-200 max-w-2xl">
             Café Valsadi offers Valsad’s only café + turf combination — perfect for football, cricket & group games.
           </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          {/* Features */}
          <div>
            <h2 className="font-display font-bold text-4xl text-brand-teal mb-8">Turf Features</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Activity />, text: "Football Turf" },
                { icon: <Trophy />, text: "Cricket Area" },
                { icon: <Sun />, text: "Flood Lights" },
                { icon: <Users />, text: "Group Bookings" },
                { icon: <Clock />, text: "Hourly Packages" },
                { icon: <CheckCircle />, text: "Post-game Hangout" },
              ].map((feat, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                  <div className="text-brand-orange bg-brand-orange/10 p-2 rounded-full">
                    {feat.icon}
                  </div>
                  <span className="font-bold text-gray-700">{feat.text}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-12 bg-brand-teal/5 p-8 rounded-2xl border border-brand-teal/10">
               <h3 className="font-bold text-xl text-brand-teal mb-4">Why Book With Us?</h3>
               <p className="text-gray-600">Ideal for students, sports lovers & teams. After a sweating match, chill at our café with refreshing drinks and snacks immediately!</p>
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-brand-neon">
            <h3 className="font-display font-bold text-2xl text-gray-800 mb-6">Request A Slot</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Your Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none"
                  placeholder="For confirmation"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Date</label>
                  <input 
                    type="date" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Time</label>
                  <input 
                    type="time" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-teal focus:border-transparent outline-none"
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                  />
                </div>
              </div>
              <button type="submit" className="w-full bg-brand-teal text-white font-bold py-4 rounded-xl hover:bg-brand-orange transition-colors mt-4">
                Send Booking Request
              </button>
              <p className="text-xs text-center text-gray-400 mt-2">
                We will contact you to confirm availability.
              </p>
            </form>
          </div>
        </div>

        {/* Turf FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-bold text-3xl text-center mb-8">Turf Questions?</h2>
          <div className="space-y-4">
             {TURF_FAQS.map((faq, idx) => (
               <div key={idx} className="bg-white border border-gray-200 rounded-xl p-6">
                 <h3 className="font-bold text-lg text-brand-teal mb-2">{faq.question}</h3>
                 <p className="text-gray-600">{faq.answer}</p>
               </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Turf;