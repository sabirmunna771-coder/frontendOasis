import React, { useState, useEffect, useRef } from 'react';
import factImg from '../../assets/images/frontview.jpeg';

const StatCounter = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let current = 0;
    const interval = setInterval(() => {
      current += Math.ceil(target / 50);
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(current);
      }
    }, 40);
    return () => clearInterval(interval);
  }, [isVisible, target]);

  return (
    <span ref={ref} className="inline-block">
      {count}<span className="text-theme-gold">{suffix}</span>
    </span>
  );
};

export default function KeyFacts() {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* items-stretch ensures image and content block match heights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch">
          
          {/* Left side - Image */}
          <div className="relative overflow-hidden group animate-fadeIn h-[400px] lg:h-auto">
            <img
              src={factImg}
              alt="Hotel Architecture"
              onLoad={() => setImageLoaded(true)}
              className={`w-full h-full object-cover transform transition-all duration-1000 ${
                imageLoaded ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
              } group-hover:scale-105`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-theme-green/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>

          {/* Right side - Content */}
          <div className="bg-theme-green px-8 md:px-12 py-12 md:py-16 lg:px-16 lg:py-20 flex flex-col justify-center h-full">
            <div className="relative z-10">
              <span className="inline-block text-[11px] font-bold tracking-[0.15em] uppercase text-theme-gold mb-4 animate-slideUp">
                Our Key Facts
              </span>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-6 leading-tight animate-slideUp" style={{ animationDelay: '0.1s' }}>
                The Royal Gem In The Heart Of Skardu
              </h2>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 animate-slideUp" style={{ animationDelay: '0.2s' }}>
                Oasis Resort Skardu is a modern, upscale destination passionate about crafting unforgettable moments. We recognize that small gestures make a big difference to our guests.
              </p>

              <button className="bg-theme-gold hover:bg-theme-goldHover text-theme-green font-bold text-sm px-8 py-3 rounded-full uppercase tracking-wider transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 mb-12 animate-slideUp" style={{ animationDelay: '0.3s' }}>
                Check Availability
              </button>

              <div className="grid grid-cols-2 gap-8">
                <div className="animate-slideUp" style={{ animationDelay: '0.4s' }}>
                  <h3 className="text-4xl font-serif text-white mb-2"><StatCounter target={150} suffix="+" /></h3>
                  <p className="text-gray-400 text-sm">Happy Customers</p>
                </div>
                <div className="animate-slideUp" style={{ animationDelay: '0.5s' }}>
                  <h3 className="text-4xl font-serif text-white mb-2"><StatCounter target={42} suffix="+" /></h3>
                  <p className="text-gray-400 text-sm">Special Suites</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}