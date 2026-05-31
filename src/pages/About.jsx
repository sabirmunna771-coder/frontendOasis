import React from 'react';
import OurTeam from '../components/home/OurTeam';
import Testimonials from '../components/home/Testimonials';
import frontViewImg from '../assets/images/frontview.jpeg';

export default function About() {
  return (
    <div className="bg-[#fcfbf9] min-h-screen pt-24 md:pt-32">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-16 animate-slideUp">
          <span className="inline-block bg-[#084236]/10 text-[#084236] rounded-full px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase mb-4 transition-transform hover:scale-105 cursor-default">
            Our Story
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-[#084236]">About Oasis Resort</h1>
        </div>
        
        <div className="w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl mb-20 animate-fadeIn relative group cursor-pointer">
          <img 
            src={frontViewImg} 
            alt="Oasis Resort" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#084236]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute bottom-8 left-8 right-8 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 text-center md:text-left">
            <p className="text-sm md:text-lg font-serif italic max-w-3xl">"Where luxury meets the untamed beauty of the Katpana Desert."</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-gray-600 leading-relaxed text-lg animate-slideUp" style={{ animationDelay: '200ms' }}>
          <div className="group">
            <div className="w-12 h-1 bg-theme-gold mb-8 transition-all duration-500 group-hover:w-24"></div>
            <p className="mb-6 hover:text-gray-800 transition-colors duration-300">
              Nestled in the breathtaking landscape of the Katpana Desert, Oasis Resort Skardu stands as a testament to luxury harmonizing with nature. Established with a vision to provide world-class hospitality in one of the most stunning regions on Earth, we offer an unparalleled escape from the ordinary.
            </p>
            <p className="hover:text-gray-800 transition-colors duration-300">
              Our architecture blends traditional wooden craftsmanship with modern elegance, ensuring that every guest experiences the rich heritage of Skardu without compromising on contemporary comforts.
            </p>
          </div>
          <div className="group">
            <div className="w-12 h-1 bg-theme-gold mb-8 transition-all duration-500 group-hover:w-24 hidden md:block opacity-0"></div>
            <p className="mb-6 hover:text-gray-800 transition-colors duration-300 md:mt-9">
              At Oasis Resort, we believe that true luxury is defined by personalized service and unforgettable experiences. Whether you're stargazing from our Exclusive Deluxe rooms or enjoying a serene morning by our private lake views, every moment is curated for perfection.
            </p>
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform transition-transform duration-500 hover:-translate-y-2 mt-8">
              <p className="font-serif text-2xl text-[#084236] italic text-center">
                "To provide a sanctuary of luxury and peace, where the majesty of Skardu meets exceptional hospitality."
              </p>
            </div>
          </div>
        </div>
      </div>

      <OurTeam />
      <Testimonials />
    </div>
  );
}
