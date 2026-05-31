import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function ActivityDetails() {
  const { id } = useParams();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    participants: '1'
  });

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/activities/${id}`);
        if(res.ok) {
          const data = await res.json();
          setActivity(data);
          setActiveImage(data.image);
        }
      } catch (error) {
        console.error('Error fetching activity details:', error);
      }
      setLoading(false);
    };
    fetchActivity();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert("Please fill in Name, Phone, and Date.");
      return;
    }

    const WHATSAPP_NUMBER = "+1234567890";
    const message = `*Activity Booking Request*
    
Name: ${formData.name}
Phone: ${formData.phone}

*Activity Details:*
Activity: ${activity.title}
Date: ${formData.date}
Participants: ${formData.participants}

Please confirm availability.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  if (loading) {
    return <div className="min-h-screen pt-32 text-center">Loading activity details...</div>;
  }

  if (!activity) {
    return <div className="min-h-screen pt-32 text-center">Activity not found</div>;
  }

  const allImages = [activity.image, ...(activity.gallery || [])].filter(Boolean);

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-gray-50 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Image Gallery */}
        <div className="mb-12">
          <div className="w-full h-[40vh] md:h-[60vh] rounded-2xl overflow-hidden shadow-lg mb-4">
            <img 
              src={`http://localhost:5000${activeImage}`} 
              alt={activity.title} 
              className="w-full h-full object-cover transition-opacity duration-500" 
              onError={(e) => { e.target.src = '/src/assets/images/room1.jpeg'; }}
            />
          </div>
          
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

        {/* Details & Booking */}
        <div className="flex flex-col lg:flex-row gap-12">
          
          <div className="lg:w-2/3">
            <h1 className="text-4xl md:text-5xl font-serif text-[#084236] mb-4">{activity.title}</h1>
            <div className="w-16 h-1 bg-theme-gold mb-8"></div>
            <p className="text-gray-800 mb-10 leading-relaxed text-lg whitespace-pre-wrap">{activity.description}</p>
          </div>

          {/* Booking Form */}
          <div className="lg:w-1/3">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 sticky top-32">
              <div className="text-4xl font-serif text-[#084236] mb-6 flex items-end">
                Rs. {activity.price} <span className="text-sm font-sans text-gray-500 uppercase tracking-widest ml-2 mb-1">/ person</span>
              </div>
              
              <form onSubmit={handleBooking} className="space-y-5 mb-6">
                <div>
                  <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Name *</label>
                  <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-xl focus:border-theme-gold outline-none p-3.5 transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Phone *</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-xl focus:border-theme-gold outline-none p-3.5 transition-colors" placeholder="+92 300 1234567" />
                </div>
                <div>
                  <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Date *</label>
                  <input required type="date" name="date" value={formData.date} onChange={handleChange} min={today} className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-xl focus:border-theme-gold outline-none p-3.5 transition-colors cursor-pointer" />
                </div>
                <div>
                  <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Participants</label>
                  <select name="participants" value={formData.participants} onChange={handleChange} className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-xl focus:border-theme-gold outline-none p-3.5 transition-colors cursor-pointer">
                    {[1,2,3,4,5,6,7,8,9,10].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>

                <div className="pt-2">
                  <button type="submit" className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold uppercase tracking-widest py-4 rounded-xl transition-all duration-300 shadow-md">
                    Book via WhatsApp
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
