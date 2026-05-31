import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function RoomDetails() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(null);
  
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const minCheckOut = checkIn 
    ? new Date(new Date(checkIn).getTime() + 86400000).toISOString().split('T')[0] 
    : new Date(Date.now() + 86400000).toISOString().split('T')[0];

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/rooms/${id}`);
        if(res.ok) {
          const data = await res.json();
          setRoom(data);
          setActiveImage(data.image); // Set initial active image
        }
      } catch (error) {
        console.error('Error fetching room details:', error);
      }
      setLoading(false);
    };
    fetchRoom();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen pt-32 text-center">Loading room details...</div>;
  }

  if (!room) {
    return <div className="min-h-screen pt-32 text-center">Room not found</div>;
  }

  const allImages = [room.image, ...(room.gallery || [])].filter(Boolean);

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-gray-50 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Image Gallery Section */}
        <div className="mb-12">
          {/* Main Large Image */}
          <div className="w-full h-[40vh] md:h-[60vh] rounded-2xl overflow-hidden shadow-lg mb-4">
            <img 
              src={`http://localhost:5000${activeImage}`} 
              alt={room.title} 
              className="w-full h-full object-cover transition-opacity duration-500" 
              onError={(e) => { e.target.src = '/src/assets/images/room1.jpeg'; }}
            />
          </div>
          
          {/* Thumbnail Strip */}
          <div className="flex gap-4 overflow-x-auto pb-2">
            {allImages.map((img, index) => (
              <button 
                key={index} 
                onClick={() => setActiveImage(img)}
                className={`flex-shrink-0 w-24 h-24 md:w-32 md:h-32 rounded-xl overflow-hidden border-2 transition-all duration-300 ${activeImage === img ? 'border-theme-gold scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`}
              >
                <img src={`http://localhost:5000${img}`} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" onError={(e) => { e.target.src = '/src/assets/images/room1.jpeg'; }} />
              </button>
            ))}
          </div>
        </div>

        {/* Details Section */}
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="lg:w-2/3">
            <h1 className="text-4xl md:text-5xl font-serif text-[#084236] mb-4">{room.title}</h1>
            <div className="w-16 h-1 bg-theme-gold mb-8"></div>
            
            <p className="text-gray-800 mb-10 leading-relaxed text-lg">{room.description}</p>
            
            <h3 className="text-2xl font-serif text-[#084236] mb-6 border-b border-gray-200 pb-3">Room Amenities</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {room.amenities && room.amenities.map((amenity, index) => (
                <li key={index} className="text-gray-800 flex items-center bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                  <span className="w-2 h-2 rounded-full bg-theme-gold mr-3"></span> 
                  <span className="font-medium text-sm">{amenity}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Booking Widget */}
          <div className="lg:w-1/3">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 sticky top-32">
              <div className="text-4xl font-serif text-[#084236] mb-6 flex items-end">
                Rs. {room.price} <span className="text-sm font-sans text-gray-500 uppercase tracking-widest ml-2 mb-1">/ night</span>
              </div>
              
              <div className="space-y-5 mb-8">
                <div>
                  <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Check In</label>
                  <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} min={today} className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-xl focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 transition-colors cursor-pointer" />
                </div>
                <div>
                  <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Check Out</label>
                  <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} min={minCheckOut} className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-xl focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 transition-colors cursor-pointer" />
                </div>
              </div>

              <Link 
                to={`/checkout?room=${room.id}`}
                className="block w-full text-center bg-theme-gold hover:bg-[#a88320] text-[#084236] font-bold uppercase tracking-widest py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-1"
              >
                Reserve Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}