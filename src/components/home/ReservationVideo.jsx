import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, X, ChevronDown } from 'lucide-react';
import room4Img from '../../assets/images/room4.jpeg';

export default function ReservationVideo() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const minCheckOut = checkIn 
    ? new Date(new Date(checkIn).getTime() + 86400000).toISOString().split('T')[0] 
    : new Date(Date.now() + 86400000).toISOString().split('T')[0];

  return (
    <section className="relative w-full bg-white flex flex-col">
      
      {/* Booking Box 
        Uses negative margin (-mt-24) to pull the box UP into the white section above it,
        creating that premium overlapping card effect.
      */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 z-20 relative -mt-16 md:-mt-24">
        
        {/* Dark Green Container */}
        <div className="bg-theme-green rounded-[2rem] md:rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.25)] p-8 md:p-12 lg:p-16 border border-white/5">
          
          <div className="text-center mb-10">
            <span className="inline-block bg-[#084236] text-gray-300 rounded-full px-5 py-1.5 text-[9px] font-bold tracking-[0.2em] uppercase border border-white/5 mb-4 shadow-sm">
              Hotel Booking
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight">
              Reserve Your Seats
            </h2>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 items-end mb-10">
            {/* Check In */}
            <div className="flex flex-col">
              <label className="text-gray-300 text-[10px] md:text-xs font-bold tracking-[0.1em] mb-2 ml-1 uppercase">Check In</label>
              <div className="relative">
                <input 
                  type="date" 
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  min={today}
                  className="w-full bg-[#084236] text-white border border-white/10 rounded-xl px-4 py-3.5 text-sm md:text-xs font-medium focus:outline-none focus:border-theme-gold transition-colors [color-scheme:dark] cursor-pointer" 
                />
              </div>
            </div>
            
            {/* Check Out */}
            <div className="flex flex-col">
              <label className="text-gray-300 text-[10px] md:text-xs font-bold tracking-[0.1em] mb-2 ml-1 uppercase">Check Out</label>
              <div className="relative">
                <input 
                  type="date" 
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={minCheckOut}
                  className="w-full bg-[#084236] text-white border border-white/10 rounded-xl px-4 py-3.5 text-sm md:text-xs font-medium focus:outline-none focus:border-theme-gold transition-colors [color-scheme:dark] cursor-pointer" 
                />
              </div>
            </div>
            
            {/* Adults Dropdown */}
            <div className="flex flex-col">
              <label className="text-gray-300 text-[10px] md:text-xs font-bold tracking-[0.1em] mb-2 ml-1 uppercase">Adults</label>
              <div className="relative">
                <select className="w-full bg-[#084236] text-white border border-white/10 rounded-xl px-4 py-3.5 text-sm md:text-xs font-medium focus:outline-none focus:border-theme-gold transition-colors appearance-none cursor-pointer">
                  <option value="">Select Adults</option>
                  <option value="1">1 Adult</option>
                  <option value="2">2 Adults</option>
                  <option value="3">3 Adults</option>
                  <option value="4">4 Adults</option>
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-theme-gold pointer-events-none" />
              </div>
            </div>
            
            {/* Children Dropdown */}
            <div className="flex flex-col">
              <label className="text-gray-300 text-[10px] md:text-xs font-bold tracking-[0.1em] mb-2 ml-1 uppercase">Children</label>
              <div className="relative">
                <select className="w-full bg-[#084236] text-white border border-white/10 rounded-xl px-4 py-3.5 text-sm md:text-xs font-medium focus:outline-none focus:border-theme-gold transition-colors appearance-none cursor-pointer">
                  <option value="">Select Children</option>
                  <option value="0">0 Children</option>
                  <option value="1">1 Child</option>
                  <option value="2">2 Children</option>
                  <option value="3">3 Children</option>
                  <option value="4">4 Children</option>
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-theme-gold pointer-events-none" />
              </div>
            </div>
          </form>

          {/* Centered Submit Button */}
          <div className="text-center">
            <Link 
              to="/rooms" 
              className="inline-block bg-theme-gold hover:bg-theme-goldHover text-theme-green font-bold text-[11px] md:text-xs px-10 py-3.5 md:py-4 rounded-full uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Check Availability
            </Link>
          </div>

        </div>
      </div>

      {/* Video Background Section (Sits below and behind the booking box) */}
      <div className="relative w-full h-[550px] md:h-[750px] -mt-32 md:-mt-48 z-10">
        <img 
          src={room4Img} 
          alt="Luxury Hotel Room" 
          className="w-full h-full object-cover"
        />
        
        {/* Dark overlay to make the play button pop */}
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center pt-32 md:pt-48">
          
          {/* Animated Play Button */}
          <button 
            onClick={() => setIsVideoOpen(true)} 
            className="group relative w-20 h-20 md:w-28 md:h-28 bg-white rounded-full flex items-center justify-center text-theme-green hover:scale-110 transition-all duration-500 shadow-[0_0_40px_rgba(255,255,255,0.4)]"
          >
            {/* Ripple effect ring */}
            <div className="absolute inset-0 border-2 border-white rounded-full animate-ping opacity-40"></div>
            <Play size={36} className="ml-2 transition-transform duration-300 group-hover:scale-110" fill="currentColor" />
          </button>
        </div>
      </div>

      {/* Video Modal Overlay */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10 backdrop-blur-sm animate-fadeIn">
          <button 
            onClick={() => setIsVideoOpen(false)} 
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white/70 hover:text-theme-gold transition-colors z-50"
          >
            <X size={40} />
          </button>
          
          {/* Embedded YouTube Video */}
          <div className="w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] relative animate-slideUp">
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/f-Fku28RQWM?autoplay=1" 
              title="Hotel Video" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              className="absolute inset-0"
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}