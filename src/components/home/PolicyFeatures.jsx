import React from 'react';
import { ShieldCheck, CalendarClock, BedDouble } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Keeping You Safe',
    description: 'We prioritize your well-being with rigorous sanitation protocols and state-of-the-art security, ensuring complete peace of mind throughout your stay.'
  },
  {
    icon: CalendarClock,
    title: 'Cancellation With 24H',
    description: 'Life changes quickly. Enjoy the flexibility of our 24-hour cancellation policy, allowing you to book your dream getaway with absolute confidence.'
  },
  {
    icon: BedDouble,
    title: 'Full Room Amenities',
    description: 'Experience unparalleled comfort with our comprehensive room features, designed to provide everything you need for a truly luxurious and relaxing experience.'
  }
];

export default function PolicyFeatures() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              style={{ animationDelay: `${index * 150}ms` }}
              /* Added transition-all duration-700 and hover:bg-theme-green for color change */
              className="group bg-white p-10 rounded-3xl border border-gray-100 shadow-[0_5px_20px_rgba(0,0,0,0.03)] transition-all duration-700 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] hover:-translate-y-3 hover:bg-theme-green animate-slideUp"
            >
              {/* Icon - Turns Gold on hover */}
              <div className="w-20 h-20 rounded-full bg-theme-green/5 flex items-center justify-center text-theme-green mb-8 mx-auto transition-all duration-500 group-hover:bg-white/10 group-hover:text-theme-gold">
                <feature.icon size={36} strokeWidth={1.5} />
              </div>
              
              {/* Title - Turns White on hover */}
              <h3 className="text-2xl font-serif text-theme-green mb-4 text-center transition-colors duration-500 group-hover:text-white">
                {feature.title}
              </h3>
              
              {/* Divider - Changes to Gold/White */}
              <div className="w-12 h-[2px] bg-theme-gold mx-auto mb-6 transition-colors duration-500 group-hover:bg-white"></div>
              
              {/* Description - Turns light gray on hover */}
              <p className="text-gray-500 text-sm leading-relaxed text-center transition-colors duration-500 group-hover:text-gray-300">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}