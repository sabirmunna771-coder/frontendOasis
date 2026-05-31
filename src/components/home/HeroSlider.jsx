import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; 
import hero1 from '../../assets/images/hero1.png';
import hero2 from '../../assets/images/hero2.png';

const fallbackImages = [
  { url: hero1, title: 'Oasis Resort Skardu' },
  { url: hero2, title: 'Luxury Skardu Stays' },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [images, setImages] = useState(fallbackImages);

  useEffect(() => {
    const fetchHeroImages = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/settings/hero');
        let data = await res.json();
        
        if (typeof data === 'string') {
          try { data = JSON.parse(data); } catch(e) {}
        }

        if (Array.isArray(data) && data.length > 0) {
          const apiImages = data.map(img => ({ url: `http://localhost:5000${img}`, title: 'Oasis Resort' }));
          setImages(apiImages);
        }
      } catch (error) {
        console.error('Error fetching hero images:', error);
      }
    };
    fetchHeroImages();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % images.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    // z-10 puts this at the bottom of the stack
    <section className="relative h-screen w-full overflow-hidden bg-theme-green z-10">
      {images.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-40' : 'opacity-0'}`}
          style={{ backgroundImage: `url(${image.url})` }}
        />
      ))}

      <div className="relative z-30 flex flex-col items-center justify-center h-full text-center px-4 pb-48 pt-28">
        <p className="text-theme-muted uppercase tracking-[0.3em] text-xs mb-4 animate-fadeIn">
          Welcome to Northern Pakistan
        </p>
        <h1 className="text-5xl md:text-7xl text-theme-text font-serif max-w-4xl leading-tight mb-8 animate-fadeIn delay-200">
          Book Your Dream Luxurious <span className="italic text-theme-gold">Hotel</span> With Oasis Resort
        </h1>
        <p className="text-theme-muted max-w-xl text-lg mb-4 animate-fadeIn delay-400">
          All our hotel luxury accommodations in Pakistan are unique in structure, from exquisite personal service to unmatched natural beauty.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 mt-8 animate-fadeIn delay-600">
          <Link to="/rooms" className="border border-theme-gold text-theme-gold hover:bg-theme-gold hover:text-theme-green px-10 py-4 uppercase tracking-wider text-sm transition-all duration-300">
            Discover Room
          </Link>
          <Link to="/checkout" className="bg-theme-gold hover:bg-theme-goldHover text-theme-green font-semibold px-10 py-4 rounded-full uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center">
            Book Now
          </Link>
        </div>
      </div>
      {/* SVG removed from here! */}
    </section>
  );
}