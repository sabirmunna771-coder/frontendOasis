import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { roomsData } from '../data/roomsData';

export default function Checkout() {
  const location = useLocation();
  const [selectedRoom, setSelectedRoom] = useState(roomsData[0]);
  
  // WhatsApp Number (You can easily change this later)
  const WHATSAPP_NUMBER = "+1234567890"; 
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    rooms: '1',
    adults: '2',
    children: '0',
    specialRequests: ''
  });

  const today = new Date().toISOString().split('T')[0];
  const minCheckOut = formData.checkIn 
    ? new Date(new Date(formData.checkIn).getTime() + 86400000).toISOString().split('T')[0] 
    : new Date(Date.now() + 86400000).toISOString().split('T')[0];

  useEffect(() => {
    // Check if a room was passed in the URL (e.g., ?room=deluxe-king)
    const params = new URLSearchParams(location.search);
    const roomId = params.get('room');
    if (roomId) {
      const room = roomsData.find(r => r.id === roomId);
      if (room) setSelectedRoom(room);
    }
  }, [location]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = (e) => {
    e.preventDefault();
    
    // Validate basic required fields
    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.checkIn || !formData.checkOut) {
      alert("Please fill in all required fields (Name, Phone, Check In/Out dates).");
      return;
    }

    // Construct the WhatsApp message
    const message = `*New Booking Request - Oasis Resort Skardu*
    
*Guest Details:*
Name: ${formData.firstName} ${formData.lastName}
Phone: ${formData.phone}
Email: ${formData.email}

*Booking Details:*
Room: ${selectedRoom.title}
Check In: ${formData.checkIn}
Check Out: ${formData.checkOut}
Rooms: ${formData.rooms}
Guests: ${formData.adults} Adults, ${formData.children} Children

*Special Requests:*
${formData.specialRequests || 'None'}

Please confirm availability and let me know the next steps.`;

    // Encode and redirect
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="pt-24 md:pt-32 min-h-screen bg-gray-50 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <span className="inline-block bg-[#084236]/10 text-[#084236] rounded-full px-6 py-2 text-[10px] font-bold tracking-[0.2em] uppercase mb-4">
            Reservation
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-[#084236] mb-4">Complete Your Booking</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Please provide your details. Your request will be sent directly to our team via WhatsApp for instant confirmation.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Form Section */}
          <div className="lg:w-2/3">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
              <h3 className="text-2xl font-serif text-[#084236] border-b border-gray-100 pb-4 mb-6">Guest Information</h3>
              
              <form onSubmit={handleBooking} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">First Name *</label>
                    <input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full bg-gray-50 text-gray-800 border border-gray-200 focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 rounded-xl transition-colors" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Last Name *</label>
                    <input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full bg-gray-50 text-gray-800 border border-gray-200 focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 rounded-xl transition-colors" placeholder="Doe" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-gray-50 text-gray-800 border border-gray-200 focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 rounded-xl transition-colors" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Phone Number *</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-gray-50 text-gray-800 border border-gray-200 focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 rounded-xl transition-colors" placeholder="+92 300 1234567" />
                  </div>
                </div>

                <h3 className="text-2xl font-serif text-[#084236] border-b border-gray-100 pb-4 mb-6 mt-10">Stay Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Check In *</label>
                    <input required type="date" name="checkIn" value={formData.checkIn} onChange={handleChange} min={today} className="w-full bg-gray-50 text-gray-800 border border-gray-200 focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 rounded-xl transition-colors cursor-pointer" />
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Check Out *</label>
                    <input required type="date" name="checkOut" value={formData.checkOut} onChange={handleChange} min={minCheckOut} className="w-full bg-gray-50 text-gray-800 border border-gray-200 focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 rounded-xl transition-colors cursor-pointer" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Rooms</label>
                    <select name="rooms" value={formData.rooms} onChange={handleChange} className="w-full bg-gray-50 text-gray-800 border border-gray-200 focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 rounded-xl transition-colors cursor-pointer">
                      {[1, 2, 3, 4, 5, 6].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Room' : 'Rooms'}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Adults</label>
                    <select name="adults" value={formData.adults} onChange={handleChange} className="w-full bg-gray-50 text-gray-800 border border-gray-200 focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 rounded-xl transition-colors cursor-pointer">
                      <option value="1">1 Adult</option>
                      <option value="2">2 Adults</option>
                      <option value="3">3 Adults</option>
                      <option value="4">4 Adults</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Children</label>
                    <select name="children" value={formData.children} onChange={handleChange} className="w-full bg-gray-50 text-gray-800 border border-gray-200 focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 rounded-xl transition-colors cursor-pointer">
                      <option value="0">0 Children</option>
                      <option value="1">1 Child</option>
                      <option value="2">2 Children</option>
                      <option value="3">3 Children</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-500 text-xs uppercase tracking-wider mb-2 font-bold">Special Requests</label>
                  <textarea name="specialRequests" value={formData.specialRequests} onChange={handleChange} rows="3" className="w-full bg-gray-50 text-gray-800 border border-gray-200 focus:border-theme-gold focus:ring-1 focus:ring-theme-gold outline-none p-3.5 rounded-xl transition-colors resize-none" placeholder="Any special requirements?"></textarea>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold uppercase tracking-widest py-4 rounded-xl transition-all duration-300 shadow-md flex items-center justify-center text-sm"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-3"><path d="M11.42 21.815a1.004 1.004 0 0 0 1.16 0C16.483 18.828 21 14.127 21 8.5h-2c0 4.536-3.642 8.432-7.58 11.192C7.483 16.932 3.842 13.036 3.842 8.5h-2c0 5.627 4.517 10.328 8.418 13.315h.001A9.957 9.957 0 0 0 11.42 21.815z"/><path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" opacity=".3"/></svg>
                    Book via WhatsApp
                  </button>
                  <p className="text-center text-xs text-gray-400 mt-4">You will be redirected to WhatsApp to confirm your booking directly with our team.</p>
                </div>
              </form>

            </div>
          </div>

          {/* Booking Summary Widget */}
          <div className="lg:w-1/3">
            <div className="bg-[#084236] p-8 rounded-2xl shadow-xl border border-white/10 sticky top-32 text-white">
              <h3 className="text-xl font-serif text-theme-gold border-b border-white/20 pb-4 mb-6">Booking Summary</h3>
              
              <div className="mb-6 rounded-xl overflow-hidden h-40">
                <img src={selectedRoom.image} alt={selectedRoom.title} className="w-full h-full object-cover" />
              </div>
              
              <h4 className="text-2xl font-serif mb-2">{selectedRoom.title}</h4>
              <p className="text-gray-300 text-sm mb-6 pb-6 border-b border-white/20">{selectedRoom.description.substring(0, 80)}...</p>
              
              <div className="flex justify-between items-center mb-4 text-sm">
                <span className="text-gray-300">Rate per night</span>
                <span className="font-bold">Rs. {selectedRoom.price}</span>
              </div>
              
              <div className="mt-8 pt-6 border-t border-white/20">
                <Link to="/#rooms" className="text-theme-gold hover:text-white text-sm transition-colors flex items-center justify-center uppercase tracking-widest font-bold">
                  Change Room
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}