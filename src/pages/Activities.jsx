import React from 'react';
import ServicesGrid from '../components/home/ServicesGrid';

export default function Activities() {
  return (
    <div className="bg-[#fcfbf9] min-h-screen pt-24 md:pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4">
        <div className="text-center animate-slideUp">
          <span className="inline-block bg-[#084236]/10 text-[#084236] rounded-full px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase mb-4 transition-transform hover:scale-105 cursor-default">
            Things to do
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-[#084236] hover:text-theme-gold transition-colors duration-500">Resort Activities</h1>
          <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">Discover a range of premium activities designed to make your stay in Skardu unforgettable.</p>
        </div>
      </div>

      {/* ServicesGrid already has extreme hover animations internally */}
      <div className="-mt-8 group">
        <ServicesGrid />
      </div>
      
      {/* Footer spacing */}
      <div className="h-12 bg-theme-green mt-16 shadow-[0_-20px_50px_rgba(8,66,54,0.1)] opacity-10"></div>
    </div>
  );
}
