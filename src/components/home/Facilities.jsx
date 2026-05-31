import React from 'react';
import { ConciergeBell, Bed, Utensils, Car, Users, Briefcase } from 'lucide-react';

const facilitiesData = [
  {
    icon: ConciergeBell,
    title: 'Basic Facilities',
    items: [
      'Reception/Front Desk',
      'Room Service',
      'Housekeeping',
      'Complimentary Wi-Fi'
    ]
  },
  {
    icon: Bed,
    title: 'Room Amenities',
    items: [
      'Comfortable Bedding',
      'Washroom Jacuzzi',
      'Heating System',
      'In-Room Telephone'
    ]
  },
  {
    icon: Utensils,
    title: 'Dining Options',
    items: [
      'Resort Restaurant',
      'Cafe & Lounge',
      'Complimentary Breakfast',
      '24/7 Room Service'
    ]
  },
  {
    icon: Car,
    title: 'Parking & Outdoors',
    items: [
      'Private Parking',
      'Private Balconies',
      'Running Hot Water',
      'Open To Sky Jacuzzi (Soon)'
    ]
  },
  {
    icon: Users,
    title: 'Family Facilities',
    items: [
      'Kids Play Area',
      'Babysitting Services',
      'Family Suites',
      'Game Zone'
    ]
  },
  {
    icon: Briefcase,
    title: 'Additional Services',
    items: [
      'Concierge Desk',
      'Laundry & Dry Cleaning',
      'Shuttle Service',
      '24/7 Power Backup'
    ]
  }
];

export default function Facilities() {
  return (
    <section className="bg-white py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 animate-slideUp">
          <span className="inline-block bg-gray-50 text-gray-500 rounded-full px-5 py-2 text-[10px] font-bold tracking-[0.2em] uppercase border border-gray-200 mb-4 shadow-sm transition-colors duration-300 hover:bg-theme-green hover:text-white cursor-default">
            Facilities
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-theme-green leading-tight">
            Resorts Services
          </h2>
        </div>

        {/* 3x2 Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {facilitiesData.map((facility, index) => (
            <div 
              key={index} 
              // Staggered entrance animation delay based on card index
              style={{ animationDelay: `${index * 100}ms` }}
              // Added "group" and hover lifting effects
              className="group bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.08)] hover:-translate-y-2 hover:border-theme-gold/30 transition-all duration-500 animate-slideUp"
            >
              {/* Icon Container - Scales, turns gold, and adds shadow on hover */}
              <div className="w-16 h-16 rounded-full bg-theme-green/5 flex items-center justify-center text-theme-green mb-6 transition-all duration-500 group-hover:scale-110 group-hover:bg-theme-gold/10 group-hover:text-theme-gold group-hover:shadow-md">
                <facility.icon size={28} strokeWidth={1.5} className="transition-transform duration-500 group-hover:-rotate-12" />
              </div>
              
              {/* Card Title - Turns gold on hover */}
              <h3 className="text-xl font-serif text-theme-green mb-3 transition-colors duration-300 group-hover:text-theme-gold">
                {facility.title}
              </h3>
              
              {/* Decorative Underline - Expands and swaps colors on hover */}
              <div className="flex mb-6">
                <div className="h-[2px] w-6 bg-theme-green transition-all duration-500 group-hover:w-8 group-hover:bg-theme-gold"></div>
                <div className="h-[2px] w-4 bg-theme-gold transition-all duration-500 group-hover:w-6 group-hover:bg-theme-green"></div>
              </div>
              
              {/* Square Bullet List */}
              <ul className="space-y-3">
                {facility.items.map((item, idx) => (
                  // List item slides slightly to the right when you hover directly over it
                  <li key={idx} className="flex items-center text-gray-500 text-sm font-medium transition-all duration-300 hover:text-theme-green hover:translate-x-1 cursor-default">
                    {/* Bullet points scale up and rotate 45deg into diamonds when the main card is hovered */}
                    <span className="w-1.5 h-1.5 bg-theme-gold mr-3 flex-shrink-0 transition-transform duration-500 group-hover:scale-[1.5] group-hover:rotate-45"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}