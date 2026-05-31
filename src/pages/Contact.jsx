import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen pt-24 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 animate-slideUp">
          <span className="inline-block bg-[#084236]/10 text-[#084236] rounded-full px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#084236]">Contact Us</h1>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">We're here to assist you with your booking, answer any questions, and ensure your stay at Oasis Resort is nothing short of perfect.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8 animate-slideUp" style={{ animationDelay: '100ms' }}>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start group hover:border-theme-gold transition-colors duration-300">
              <div className="w-12 h-12 rounded-full bg-[#084236]/5 flex items-center justify-center text-[#084236] mr-5 group-hover:bg-theme-gold group-hover:text-white transition-colors duration-300">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-serif text-[#084236] mb-2">Location</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Katpana Desert, Near Katpana Lake<br/>Skardu, Gilgit-Baltistan<br/>Pakistan</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start group hover:border-theme-gold transition-colors duration-300">
              <div className="w-12 h-12 rounded-full bg-[#084236]/5 flex items-center justify-center text-[#084236] mr-5 group-hover:bg-theme-gold group-hover:text-white transition-colors duration-300">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xl font-serif text-[#084236] mb-2">Phone</h3>
                <p className="text-gray-500 text-sm mb-1">+92 300 1234567</p>
                <p className="text-gray-500 text-sm">+92 581 5456789</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start group hover:border-theme-gold transition-colors duration-300">
              <div className="w-12 h-12 rounded-full bg-[#084236]/5 flex items-center justify-center text-[#084236] mr-5 group-hover:bg-theme-gold group-hover:text-white transition-colors duration-300">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-xl font-serif text-[#084236] mb-2">Email</h3>
                <p className="text-gray-500 text-sm mb-1">info@oasisresortskardu.com</p>
                <p className="text-gray-500 text-sm">bookings@oasisresortskardu.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 animate-slideUp" style={{ animationDelay: '200ms' }}>
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
              <h2 className="text-3xl font-serif text-[#084236] mb-8">Send Us a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-600 text-sm font-medium mb-2">Your Name</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-theme-gold focus:ring-1 focus:ring-theme-gold transition-colors" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-gray-600 text-sm font-medium mb-2">Email Address</label>
                    <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-theme-gold focus:ring-1 focus:ring-theme-gold transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-600 text-sm font-medium mb-2">Subject</label>
                  <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-theme-gold focus:ring-1 focus:ring-theme-gold transition-colors" placeholder="How can we help?" />
                </div>
                <div>
                  <label className="block text-gray-600 text-sm font-medium mb-2">Message</label>
                  <textarea rows="5" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:outline-none focus:border-theme-gold focus:ring-1 focus:ring-theme-gold transition-colors resize-none" placeholder="Write your message here..."></textarea>
                </div>
                <button type="button" className="bg-theme-gold hover:bg-[#a88320] text-[#084236] font-bold text-sm px-10 py-4 rounded-xl uppercase tracking-widest transition-all shadow-md hover:shadow-lg hover:-translate-y-1 w-full md:w-auto">
                  Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
