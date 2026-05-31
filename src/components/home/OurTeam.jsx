import React from 'react';
import { Star } from 'lucide-react';
import team1 from '../../assets/images/IMG_1778.JPG.jpeg';
import team2 from '../../assets/images/IMG_2002.JPG.jpeg';
import team3 from '../../assets/images/IMG_2003.JPG.jpeg';
import team4 from '../../assets/images/30891B32-C7D8-4E32-A59B-228447EAD3DC.JPG.jpeg';

const OurTeam = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Michael Carter',
      position: 'General Manager',
      rating: 4.8,
      image: team1,
    },
    {
      id: 2,
      name: 'Sarah Jenkins',
      position: 'Head of Hospitality',
      rating: 4.8,
      image: team2,
    },
    {
      id: 3,
      name: 'David Rossi',
      position: 'Executive Chef',
      rating: 4.9,
      image: team3,
    },
    {
      id: 4,
      name: 'Elena Rostova',
      position: 'Guest Experience Director',
      rating: 4.9,
      image: team4,
    },
  ];

  return (
    <section className="relative bg-white py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-20 animate-slideUp">
          <span className="inline-block bg-theme-gold/10 text-theme-green rounded-full px-6 py-2 text-[11px] font-bold tracking-[0.2em] uppercase mb-4 border border-theme-gold/30">
            Our Staff
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-theme-green mb-4">
            Meet Our Expert Hotel Guide
          </h2>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
            Our dedicated team of professionals is committed to providing you with exceptional service and unforgettable experiences.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              className="group animate-slideUp"
            >
              {/* Card Container */}
              <div className="flex flex-col h-full">
                {/* Image with Rating Badge */}
                <div className="relative mb-4 overflow-hidden rounded-2xl aspect-square group">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Rating Badge */}
                  <div className="absolute top-4 left-4 bg-theme-gold/95 backdrop-blur-sm rounded-lg px-3 py-1.5 flex items-center gap-1.5 shadow-lg">
                    <Star size={16} className="text-white fill-white" />
                    <span className="text-white font-bold text-sm">{member.rating}</span>
                  </div>

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-theme-green/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <div className="flex flex-col items-center text-center">
                  <h3 className="text-xl md:text-2xl font-serif text-theme-green mb-2 group-hover:text-theme-gold transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base font-medium tracking-wide">
                    {member.position}
                  </p>
                </div>

                {/* Divider on hover */}
                <div className="w-12 h-[2px] bg-theme-gold mt-3 mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Optional: CTA Button */}
        <div className="text-center mt-16 md:mt-20 animate-slideUp">
          <button className="bg-theme-green hover:bg-theme-green/90 text-white font-bold text-sm md:text-base px-8 md:px-10 py-3 md:py-3.5 rounded-full uppercase tracking-widest transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
            Meet More Staff
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
