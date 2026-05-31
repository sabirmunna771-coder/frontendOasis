import React from 'react';
import { Link } from 'react-router-dom';
import { Wifi, Tv, Bath, Phone, BedDouble, Coffee, ShowerHead, Car } from 'lucide-react';

export default function RoomCard({ id, title, description, price, image }) {
  const amenitiesList = [
    { icon: Wifi, label: 'Free Wifi' },
    { icon: BedDouble, label: 'King Size Bed' },
    { icon: Tv, label: '32 inc TV' },
    { icon: Coffee, label: 'Breakfast' },
    { icon: Bath, label: 'Bath' },
    { icon: ShowerHead, label: 'Shower' },
    { icon: Phone, label: 'Telephone' },
    { icon: Car, label: 'Parking' },
  ];

  return (
    <div className="group flex flex-col md:flex-row bg-[#0a382e] rounded-2xl overflow-hidden shadow-[0_5px_20px_rgba(0,0,0,0.3)] border border-white/10 transition-all duration-300 hover:border-[#c59b27]/50">

      {/* Left Image Section 
        FIX: Added fixed height (h-[250px] on mobile, md:h-[300px] on desktop) 
        and fixed width (md:w-[350px]) to force all images to be identical in size!
      */}
      <div className="w-full md:w-[350px] h-[250px] md:h-[300px] flex-shrink-0 p-3">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover rounded-xl shadow-md"
        />
      </div>

      {/* Right Content Section */}
      <div className="flex-1 p-4 md:p-5 md:px-8 flex flex-col justify-between">

        {/* Top: Title & Description */}
        <div>
          <h3 className="text-xl md:text-2xl font-serif text-white">{title}</h3>
          <div className="w-8 h-[2px] bg-[#c59b27] mt-2 mb-3"></div>
          <p className="text-gray-300 text-[11px] md:text-xs leading-relaxed mb-4 md:mb-5 line-clamp-2 md:line-clamp-3">
            {description}
          </p>
        </div>

        {/* Middle: 2-Column Amenities Grid */}
        <div className="grid grid-cols-2 gap-y-2 md:gap-y-3 gap-x-2 md:gap-x-4 mb-4 md:mb-6">
          {amenitiesList.map((item, index) => (
            <div key={index} className="flex items-center text-white text-[10px] md:text-[11px] font-medium tracking-wide">
              <item.icon size={14} className="text-[#c59b27] mr-1.5 md:mr-2" strokeWidth={2} />
              {item.label}
            </div>
          ))}
        </div>

        {/* Bottom: Price & Button */}
        <div className="mt-auto pt-3 md:pt-4 border-t border-white/10 flex justify-between items-center">
          <h4 className="text-theme-gold font-serif text-2xl md:text-3xl mb-1 group-hover:-translate-y-1 transition-transform duration-300">
            Rs. {price}<span className="text-[10px] md:text-xs font-sans text-gray-300 tracking-wide">/Night</span>
          </h4>

          <Link
            to={`/rooms/${id}`}
            className="bg-[#c59b27] hover:bg-[#a88320] text-[#0a382e] font-bold text-[10px] md:text-[11px] px-4 md:px-6 py-2 md:py-2.5 rounded-full uppercase tracking-widest transition-colors shadow-md"
          >
            Room Details
          </Link>
        </div>

      </div>
    </div>
  );
}