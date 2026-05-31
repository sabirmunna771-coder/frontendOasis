import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ServicesGrid() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/activities');
        const data = await res.json();
        setServices(data);
      } catch (error) {
        console.error('Error fetching activities:', error);
      }
      setLoading(false);
    };

    fetchActivities();
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading activities...</div>;
  }

  return (
    <div className="bg-[#fcfbf9] py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block bg-[#084236]/10 text-[#084236] rounded-full px-5 py-1.5 text-[9px] font-bold tracking-[0.2em] uppercase mb-4 shadow-sm border border-[#084236]/5">
            Discover
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#084236]">Our Resort Services</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => (
            <div 
              key={service.id} 
              className="group relative h-[400px] md:h-[450px] rounded-2xl md:rounded-[2rem] overflow-hidden shadow-lg animate-slideUp"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <img 
                src={`http://localhost:5000${service.image}`} 
                alt={service.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                onError={(e) => { e.target.src = '/src/assets/images/room1.jpeg'; }} // fallback
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
              
              <div className="absolute inset-0 bg-[#084236]/80 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></div>
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="transform transition-transform duration-500 group-hover:-translate-y-10">
                  <div className="w-8 h-[2px] bg-theme-gold mb-4 transition-all duration-500 group-hover:w-12"></div>
                  <h3 className="text-2xl md:text-3xl font-serif text-white mb-3 drop-shadow-md">
                    {service.title}
                  </h3>
                  <div className="text-theme-gold font-bold mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    Rs. {service.price}
                  </div>
                  <p className="text-gray-200 text-[13px] md:text-sm leading-relaxed line-clamp-2 md:line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {service.description}
                  </p>
                </div>
                
                <div className="absolute bottom-8 left-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 translate-y-4 group-hover:translate-y-0 text-center">
                  <Link to={`/activities/${service.id}`} className="inline-block bg-theme-green text-white font-bold text-[10px] uppercase tracking-widest px-8 py-3 rounded-full hover:bg-theme-gold hover:text-theme-green transition-all duration-500 shadow-md">
                    Explore Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
          {services.length === 0 && <p className="text-center text-gray-500 col-span-3">No activities available yet.</p>}
        </div>

      </div>
    </div>
  );
}