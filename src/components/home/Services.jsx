import React from 'react';
import { ChefHat, Tent, Coffee, Flame } from 'lucide-react'; 

const services = [
  { icon: ChefHat, title: 'Room Service', description: 'Indulge in culinary excellence from the comfort of your suite. Our dedicated team is available to deliver exquisite meals.' },
  { icon: Tent, title: 'Private Balconies', description: 'Step outside to breathtaking views. Each private balcony is thoughtfully designed as your personal sanctuary.' },
  { icon: Coffee, title: 'Complimentary Breakfast', description: 'Awaken your senses with our artisanal breakfast spread. Enjoy a curated selection of fresh, local ingredients.' },
  { icon: Flame, title: 'Premium Heating Systems', description: 'Experience ultimate comfort. All rooms and washrooms are equipped with state-of-the-art heating systems.' },
];

export default function Services() {
  return (
    // FIXED: Reduced top/bottom padding for mobile (pt-20, pb-28)
    <section className="relative bg-[#ffffff] pt-20 md:pt-28 pb-28 md:pb-40 z-20">
      
      {/* SVG size adjusted for mobile */}
      <div className="absolute top-0 left-0 w-full overflow-hidden -translate-y-[99%] pointer-events-none">
        <svg viewBox="0 0 1440 120" className="w-full h-10 md:h-24 lg:h-32 fill-[#ffffff] block" preserveAspectRatio="none">
          <path d="M0,120 L1440,120 L1440,0 L900,0 C800,0 780,100 720,100 C660,100 640,0 540,0 L0,0 Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          <div className="lg:col-span-5 space-y-5 md:space-y-6 animate-slideUp text-center lg:text-left">
            <span className="inline-block bg-gray-100 text-gray-500 rounded-full px-4 py-1.5 md:px-5 md:py-2 text-[10px] md:text-[11px] font-bold tracking-[0.15em] uppercase border border-gray-200">
              Premium Amenities
            </span>
            {/* FIXED: Reduced font sizes on mobile */}
            <h2 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-serif text-theme-green leading-[1.15]">
              We Provide <span className="text-theme-gold italic">Luxurious</span> Services To All Visitors
            </h2> 
            <p className="text-gray-500 max-w-lg mx-auto lg:mx-0 leading-relaxed text-sm md:text-lg pt-2 md:pt-4">
              Every aspect of your stay at Oasis Resort is designed for unparalleled comfort.
            </p>
            <div className="pt-4 md:pt-6">
               <button className="bg-theme-gold hover:bg-theme-goldHover text-theme-green font-semibold px-6 py-3 md:px-8 md:py-3.5 rounded-full uppercase tracking-wider text-xs md:text-sm transition-all duration-300">
                 Explore All Amenities
               </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 animate-slideUp delay-200">
            {services.map((service, index) => (
              <div key={index} className="group flex flex-col items-center sm:items-start sm:flex-row gap-4 md:gap-6 p-4 rounded-2xl transition-all duration-500 hover:bg-gray-50 hover:-translate-y-1 border border-transparent text-center sm:text-left">
                <div className="flex-shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-full bg-theme-green flex items-center justify-center text-white transition-transform duration-500 group-hover:scale-105">
                  <service.icon size={24} strokeWidth={1.5} />
                </div>
                <div className="flex flex-col pt-1 items-center sm:items-start">
                  <h3 className="text-xl md:text-2xl font-serif text-theme-green mb-2 md:mb-3">{service.title}</h3>
                  <div className="flex mb-3 md:mb-4">
                    <div className="h-[2px] w-6 md:w-8 bg-theme-green"></div>
                    <div className="h-[2px] w-4 md:w-6 bg-theme-gold"></div>
                  </div>
                  <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}