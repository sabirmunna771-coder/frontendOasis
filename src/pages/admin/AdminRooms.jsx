import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Image as ImageIcon, CheckCircle2 } from 'lucide-react';

export default function AdminRooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentRoom, setCurrentRoom] = useState(null); // null means adding new

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    amenities: '', // comma separated initially
    image: null,
    gallery: [],
  });

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/rooms');
      const data = await res.json();
      setRooms(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleOpenModal = (room = null) => {
    if (room) {
      setCurrentRoom(room);
      setFormData({
        title: room.title,
        description: room.description,
        price: room.price,
        amenities: room.amenities && Array.isArray(room.amenities) ? room.amenities.join(', ') : '',
        image: null,
        gallery: []
      });
    } else {
      setCurrentRoom(null);
      setFormData({ title: '', description: '', price: '', amenities: '', image: null, gallery: [] });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => setIsModalOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('price', formData.price);
    
    // Convert comma separated string to JSON array string safely
    const amenitiesArr = formData.amenities.split(',').map(a => a.trim()).filter(a => a);
    data.append('amenities', JSON.stringify(amenitiesArr));

    if (formData.image) {
      data.append('image', formData.image);
    }
    
    if (formData.gallery && formData.gallery.length > 0) {
      Array.from(formData.gallery).forEach(file => {
        data.append('gallery', file);
      });
    }

    const url = currentRoom 
      ? `http://localhost:5000/api/rooms/${currentRoom.id}`
      : 'http://localhost:5000/api/rooms';
    
    const method = currentRoom ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: data
      });
      if (res.ok) {
        fetchRooms();
        handleCloseModal();
      } else {
        alert('Failed to save room.');
      }
    } catch (error) {
      console.error(error);
      alert('Error saving room.');
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm('Are you sure you want to permanently delete this room?')) return;
    const token = localStorage.getItem('adminToken');
    try {
      const res = await fetch(`http://localhost:5000/api/rooms/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if(res.ok) fetchRooms();
    } catch(err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto animate-fadeIn">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-serif text-[#084236] mb-1">Room Management</h2>
          <p className="text-gray-500 text-sm">Add, edit, or remove accommodations available at the resort.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()} 
          className="bg-[#084236] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-[#06332a] hover:shadow-lg transition-all"
        >
          <Plus size={20} /> 
          Add New Room
        </button>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-3xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500">
            <div className="animate-spin w-8 h-8 border-4 border-theme-gold border-t-transparent rounded-full mx-auto mb-4"></div>
            Loading accommodations...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse whitespace-nowrap">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="p-5 font-bold text-gray-500 uppercase text-xs tracking-wider">Room Details</th>
                  <th className="p-5 font-bold text-gray-500 uppercase text-xs tracking-wider">Pricing</th>
                  <th className="p-5 font-bold text-gray-500 uppercase text-xs tracking-wider">Media</th>
                  <th className="p-5 font-bold text-gray-500 uppercase text-xs tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {rooms.map(room => (
                  <tr key={room.id} className="hover:bg-gray-50/80 transition-colors group">
                    <td className="p-5">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-12 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0 border border-gray-200">
                          {room.image ? (
                            <img src={`http://localhost:5000${room.image}`} alt={room.title} className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon className="w-full h-full p-3 text-gray-300" />
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-gray-800 text-base mb-0.5">{room.title}</p>
                          <p className="text-xs text-gray-500 flex items-center gap-1">
                            <CheckCircle2 size={12} className="text-theme-gold" />
                            {room.amenities && Array.isArray(room.amenities) ? `${room.amenities.length} Amenities` : 'No Amenities'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-50 border border-green-100 text-green-700 font-bold text-sm">
                        Rs. {room.price}
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1.5 rounded-lg w-max">
                        <ImageIcon size={14} />
                        {room.gallery && Array.isArray(room.gallery) ? room.gallery.length : 0} Gallery
                      </div>
                    </td>
                    <td className="p-5 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleOpenModal(room)} className="text-blue-600 hover:text-white hover:bg-blue-600 bg-blue-50 p-2.5 rounded-xl transition-colors border border-blue-100" title="Edit Room">
                          <Edit2 size={18} />
                        </button>
                        <button onClick={() => handleDelete(room.id)} className="text-red-600 hover:text-white hover:bg-red-600 bg-red-50 p-2.5 rounded-xl transition-colors border border-red-100" title="Delete Room">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {rooms.length === 0 && (
                  <tr>
                    <td colSpan="4" className="p-16 text-center">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <BedDouble size={32} />
                      </div>
                      <p className="text-gray-500 font-medium text-lg mb-2">No rooms listed yet.</p>
                      <button onClick={() => handleOpenModal()} className="text-theme-gold hover:text-[#084236] font-bold text-sm">Click here to add your first room</button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#084236]/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden">
            
            <div className="flex justify-between items-center p-6 sm:p-8 border-b border-gray-100 bg-white">
              <div>
                <h3 className="text-2xl font-serif text-[#084236]">{currentRoom ? 'Edit Room Listing' : 'Create New Room'}</h3>
                <p className="text-gray-500 text-sm mt-1">Fill in the details below to update your inventory.</p>
              </div>
              <button onClick={handleCloseModal} className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 text-xs uppercase tracking-widest font-bold mb-2">Room Title <span className="text-red-500">*</span></label>
                  <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-theme-gold/50 focus:border-theme-gold outline-none text-black transition-all" placeholder="e.g. Luxury King Suite" />
                </div>
                
                <div>
                  <label className="block text-gray-700 text-xs uppercase tracking-widest font-bold mb-2">Price per Night (Rs.) <span className="text-red-500">*</span></label>
                  <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-theme-gold/50 focus:border-theme-gold outline-none text-black transition-all" placeholder="e.g. 25000" />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 text-xs uppercase tracking-widest font-bold mb-2">Detailed Description <span className="text-red-500">*</span></label>
                <textarea required rows="4" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-theme-gold/50 focus:border-theme-gold outline-none text-black transition-all resize-none" placeholder="Describe the room's atmosphere and features..."></textarea>
              </div>

              <div>
                <label className="block text-gray-700 text-xs uppercase tracking-widest font-bold mb-2">Included Amenities</label>
                <input type="text" placeholder="e.g. Free Wifi, King Size Bed, Breakfast" value={formData.amenities} onChange={e => setFormData({...formData, amenities: e.target.value})} className="w-full bg-gray-50 border border-gray-200 p-3.5 rounded-xl focus:bg-white focus:ring-2 focus:ring-theme-gold/50 focus:border-theme-gold outline-none text-black transition-all" />
                <p className="text-[11px] text-gray-400 mt-2 italic">Separate each amenity with a comma.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                <div>
                  <label className="block text-gray-700 text-xs uppercase tracking-widest font-bold mb-2">Primary Cover Image</label>
                  <div className="relative border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 rounded-xl p-4 text-center transition-colors">
                    <input type="file" accept="image/*" onChange={e => setFormData({...formData, image: e.target.files[0]})} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    <ImageIcon size={24} className="mx-auto text-gray-400 mb-2" />
                    <span className="text-xs font-bold text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">Choose File</span>
                  </div>
                  {currentRoom && currentRoom.image && <p className="text-[10px] text-green-600 mt-2 font-bold flex items-center gap-1"><CheckCircle2 size={12}/> Cover image active</p>}
                </div>

                <div>
                  <label className="block text-gray-700 text-xs uppercase tracking-widest font-bold mb-2">Gallery Uploads</label>
                  <div className="relative border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100 rounded-xl p-4 text-center transition-colors">
                    <input type="file" multiple accept="image/*" onChange={e => setFormData({...formData, gallery: e.target.files})} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    <Images size={24} className="mx-auto text-gray-400 mb-2" />
                    <span className="text-xs font-bold text-gray-600 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">Select Multiple</span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-2 leading-tight">Note: Uploading new files will overwrite the existing gallery.</p>
                  {currentRoom && currentRoom.gallery && currentRoom.gallery.length > 0 && (
                    <p className="text-[10px] text-green-600 mt-1 font-bold flex items-center gap-1"><CheckCircle2 size={12}/> {currentRoom.gallery.length} Images stored</p>
                  )}
                </div>
              </div>

              <div className="pt-6 mt-4 border-t border-gray-100 flex justify-end gap-3 sticky bottom-0 bg-white">
                <button type="button" onClick={handleCloseModal} className="px-6 py-3.5 rounded-xl font-bold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors">Cancel</button>
                <button type="submit" className="px-8 py-3.5 rounded-xl font-bold text-white bg-[#084236] hover:bg-[#06332a] shadow-lg shadow-[#084236]/30 transition-all">{currentRoom ? 'Save Changes' : 'Publish Room'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
