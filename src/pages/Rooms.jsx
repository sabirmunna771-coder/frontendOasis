import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/rooms');
        const data = await res.json();
        setRooms(data);
      } catch (error) {
        console.error('Error fetching rooms:', error);
      }
      setLoading(false);
    };

    fetchRooms();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center pt-32"><p>Loading rooms...</p></div>;
  }

  return (
    <div className="bg-[#fcfbf9] min-h-screen pt-24 md:pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20 animate-slideUp">
          <span className="inline-block bg-[#084236]/10 text-[#084236] rounded-full px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
            Our Accommodations
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-[#084236]">Rooms & Suites</h1>
          <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg">Discover our range of premium accommodations designed to offer the ultimate comfort and luxury in the heart of Skardu.</p>
        </div>

        <div className="space-y-16 lg:space-y-24">
          {rooms.map((room, index) => (
            <div 
              key={room.id} 
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-0 lg:gap-12 group animate-slideUp items-center`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              
              {/* Image Section */}
              <div className="w-full lg:w-1/2 overflow-hidden rounded-3xl shadow-xl relative h-[400px] lg:h-[500px]">
                <img 
                  src={`http://localhost:5000${room.image}`} 
                  alt={room.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => { e.target.src = '/src/assets/images/room1.jpeg'; }} // Fallback
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm text-[#084236] font-bold px-4 py-2 rounded-xl text-sm shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  Rs. {room.price} / night
                </div>
              </div>

              {/* Content Section */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center bg-white lg:bg-transparent p-8 lg:p-0 rounded-b-3xl lg:rounded-none shadow-xl lg:shadow-none -mt-10 lg:mt-0 relative z-10">
                <div className="lg:pl-8 xl:pl-12">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-px bg-theme-gold transition-all duration-500 group-hover:w-24"></div>
                    <span className="text-theme-gold uppercase tracking-[0.2em] text-[10px] font-bold">Premium</span>
                  </div>
                  
                  <h2 className="text-3xl lg:text-4xl xl:text-5xl font-serif text-[#084236] mb-6 transition-colors duration-300 group-hover:text-theme-gold">
                    {room.title}
                  </h2>
                  
                  <p className="text-gray-500 leading-relaxed mb-8 text-sm lg:text-base">
                    {room.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-10">
                    {room.amenities && room.amenities.slice(0, 4).map((amenity, i) => (
                      <div key={i} className="flex items-center text-xs lg:text-sm text-gray-600 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-theme-gold mr-3"></span>
                        {amenity}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <Link 
                      to={`/rooms/${room.id}`}
                      className="inline-block bg-[#084236] text-white font-bold text-[10px] md:text-xs px-8 py-3.5 md:py-4 rounded-full uppercase tracking-widest hover:bg-theme-gold transition-colors shadow-md hover:shadow-lg"
                    >
                      Room Details
                    </Link>
                    <Link 
                      to={`/checkout?room=${room.id}`}
                      className="inline-block border border-[#084236] text-[#084236] font-bold text-[10px] md:text-xs px-8 py-3.5 md:py-4 rounded-full uppercase tracking-widest hover:bg-[#084236] hover:text-white transition-colors"
                    >
                      Reserve Now
                    </Link>
                  </div>
                </div>
              </div>

            </div>
          ))}
          {rooms.length === 0 && <p className="text-center text-gray-500 text-xl">No rooms available at the moment.</p>}
        </div>

      </div>
    </div>
  );
}
