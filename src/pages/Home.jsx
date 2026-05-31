import React from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/home/HeroSlider';
import Services from '../components/home/Services';
import RoomCard from '../components/website/RoomCard';
import Facilities from '../components/home/Facilities';
import ReservationVideo from '../components/home/ReservationVideo';
import PolicyFeatures from '../components/home/PolicyFeatures';
import KeyFacts from '../components/home/KeyFacts';
import ServicesGrid from '../components/home/ServicesGrid';
import BestOffers from '../components/home/BestOffers';
import OurTeam from '../components/home/OurTeam';
import Testimonials from '../components/home/Testimonials';

import { roomsData } from '../data/roomsData';

export default function Home() {
  return (
    <div className="bg-[#ffffff]">
      <HeroSlider />

      <Services />

      {/* The Sticky Rooms Section */}
      <section id="rooms" className="relative bg-[#084236] pt-40 md:pt-56 pb-40 md:pb-56 z-30 mt-10">

        {/* TOP SMOOTH WAVE */}
        <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none z-10 leading-none">
          <svg viewBox="0 0 1440 150" className="w-full h-[60px] md:h-[100px] lg:h-[150px] block" preserveAspectRatio="none">
            <path d="M0,0 L1440,0 L1440,60 C960,180 480,-30 0,60 Z" fill="#ffffff"></path>
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-40">

          {/* Section Header */}
          <div className="text-center mb-10 md:mb-16 animate-slideUp text-white">
            <span className="inline-block bg-[#06332a] text-gray-300 rounded-full px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase border border-white/5 mb-4 shadow-sm">
              Our Room & Suits
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif leading-tight">
              Check Our Comfortable<br />Luxury Hotel <span className="text-[#c59b27] italic">Rooms</span>
            </h2>
          </div>

          {/* STICKY OVERLAPPING CARDS */}
          <div className="relative w-full flex flex-col gap-[40vh] pb-[20vh]">
            {roomsData.map((room, index) => (
              <div
                key={room.id}
                className="sticky w-full transition-all duration-500"
                style={{
                  top: `calc(15vh + ${index * 25}px)`,
                  zIndex: 10 + index
                }}
              >
                <div className="shadow-[0_-20px_40px_rgba(0,0,0,0.6)] rounded-2xl bg-[#0a382e]">
                  <RoomCard {...room} />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-20 animate-slideUp">
            <p className="text-gray-300 text-[11px] md:text-xs max-w-2xl mx-auto leading-relaxed mb-4 md:mb-6">
              Our Oasis Resort luxury is more than just a word; it's a tradition. From exquisite design to personalized service, every detail is thoughtfully curated to create unforgettable experiences in the Katpana Desert.
            </p>
            <Link to="/rooms" className="inline-block bg-[#c59b27] hover:bg-[#a88320] text-[#084236] font-bold text-[10px] md:text-[11px] px-6 py-2.5 md:px-8 md:py-3 rounded-full uppercase tracking-widest transition-colors shadow-md">
              Browse All Rooms
            </Link>
          </div>
        </div>

        {/* BOTTOM SMOOTH WAVE */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none z-10 leading-none">
          <svg viewBox="0 0 1440 150" className="w-full h-[60px] md:h-[100px] lg:h-[150px] block" preserveAspectRatio="none">
            <path d="M0,150 L1440,150 L1440,90 C960,-30 480,180 0,90 Z" fill="#ffffff"></path>
          </svg>
        </div>

      </section>

      <Facilities />
      <ReservationVideo />
      <PolicyFeatures />
      <KeyFacts />
      <ServicesGrid />

      {/* YOUR NEW OFFERS SECTION IS RIGHT HERE! */}
      <BestOffers />

      <OurTeam />
      <Testimonials />

    </div>
  );
}