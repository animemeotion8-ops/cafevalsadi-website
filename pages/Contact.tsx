import React, { useState } from 'react';
import { Phone, MapPin, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    purpose: 'Order',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! We will get back to you shortly.');
    setFormData({ name: '', phone: '', purpose: 'Order', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-brand-teal text-white py-16 text-center px-4">
         <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4">Get In Touch</h1>
         <p className="text-lg opacity-80">We are always ready to serve you.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 pb-20">
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Contact Info Cards */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-brand-orange">
               <div className="space-y-8">
                  <div className="flex items-start gap-4">
                     <MapPin className="text-brand-orange shrink-0 mt-1" size={24} />
                     <div>
                        <h3 className="font-bold text-xl text-gray-900 mb-1">Visit Us</h3>
                        <p className="text-gray-600">
                          Near Shanti Niketan Jain Temple,<br/>
                          Saibaba Mandir Road, Tithal,<br/>
                          Valsad, Gujarat 396030
                        </p>
                     </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <Phone className="text-brand-orange shrink-0 mt-1" size={24} />
                     <div>
                        <h3 className="font-bold text-xl text-gray-900 mb-1">Call Us</h3>
                        <p className="text-gray-600 text-lg font-medium">083203 52220</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <Clock className="text-brand-orange shrink-0 mt-1" size={24} />
                     <div>
                        <h3 className="font-bold text-xl text-gray-900 mb-1">Opening Hours</h3>
                        <p className="text-gray-600">Daily: 11:00 AM - 11:00 PM</p>
                     </div>
                  </div>
               </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-xl border-t-4 border-brand-yellow">
               <h2 className="font-bold text-2xl mb-6 text-gray-800">Send us a message</h2>
               <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-1">
                     <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                     <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-brand-teal outline-none transition-colors"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                     />
                  </div>
                  <div className="md:col-span-1">
                     <label className="block text-sm font-bold text-gray-700 mb-2">Phone</label>
                     <input 
                        type="tel" 
                        required
                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-brand-teal outline-none transition-colors"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                     />
                  </div>
                  <div className="md:col-span-2">
                     <label className="block text-sm font-bold text-gray-700 mb-2">Purpose</label>
                     <select 
                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-brand-teal outline-none transition-colors"
                        value={formData.purpose}
                        onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                     >
                        <option value="Order">Food Order</option>
                        <option value="Turf Booking">Turf Booking</option>
                        <option value="Inquiry">General Inquiry</option>
                        <option value="Feedback">Feedback</option>
                     </select>
                  </div>
                  <div className="md:col-span-2">
                     <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                     <textarea 
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-brand-teal outline-none transition-colors"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                     ></textarea>
                  </div>
                  <div className="md:col-span-2">
                     <button type="submit" className="w-full md:w-auto px-8 py-3 bg-brand-teal text-white font-bold rounded-full hover:bg-brand-orange transition-colors shadow-lg">
                        Send Message
                     </button>
                  </div>
               </form>
            </div>
         </div>

         {/* Map Embed */}
         <div className="mt-12 rounded-2xl overflow-hidden shadow-lg h-96 border-4 border-white">
            <iframe 
               width="100%" 
               height="100%" 
               frameBorder="0" 
               scrolling="no" 
               marginHeight={0} 
               marginWidth={0} 
               src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Cafe%20Valsadi%20Tithal%20Valsad+(Cafe%20Valsadi)&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
            >
            </iframe>
         </div>
      </div>
    </div>
  );
};

export default Contact;