import React, { useState, useEffect } from 'react';
import { Upload, X, Trash2 } from 'lucide-react';

export default function AdminSettings() {
  const [images, setImages] = useState([]);
  const [filesToUpload, setFilesToUpload] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHeroSettings = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/settings/hero');
      let data = await res.json();
      
      // Handle case where MySQL returns a JSON string instead of an array
      if (typeof data === 'string') {
        try { data = JSON.parse(data); } catch(e) {}
      }

      setImages(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching hero settings:', error);
      setImages([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchHeroSettings();
  }, []);

  const handleFileChange = (e) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFilesToUpload([...filesToUpload, ...newFiles]);
    }
  };

  const removeFileToUpload = (index) => {
    const updated = [...filesToUpload];
    updated.splice(index, 1);
    setFilesToUpload(updated);
  };

  const removeExistingImage = (index) => {
    const updated = [...images];
    updated.splice(index, 1);
    setImages(updated);
  };

  const handleSave = async () => {
    const token = localStorage.getItem('adminToken');
    const data = new FormData();
    
    // Add existing images as a JSON string so we don't lose them
    data.append('existingImages', JSON.stringify(images));

    // Append new files
    filesToUpload.forEach(file => {
      data.append('images', file);
    });

    try {
      const res = await fetch('http://localhost:5000/api/settings/hero', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: data
      });
      if (res.ok) {
        alert('Hero settings saved successfully!');
        setFilesToUpload([]);
        fetchHeroSettings();
      } else {
        alert('Failed to save settings.');
      }
    } catch (err) {
      console.error(err);
      alert('Error saving settings.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-serif text-[#084236]">Website Settings</h2>
        <button 
          onClick={handleSave} 
          className="bg-theme-gold text-[#084236] px-8 py-3 rounded-xl font-bold hover:bg-[#a88320] transition-colors shadow-md"
        >
          Save Changes
        </button>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Hero Section Slider Images</h3>
        <p className="text-gray-500 mb-6 text-sm">Upload beautiful images to display on the homepage slider. The recommended size is 1920x1080.</p>
        
        {/* Upload Area */}
        <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center bg-gray-50 mb-8 hover:bg-gray-100 transition-colors cursor-pointer relative">
          <input 
            type="file" 
            multiple 
            accept="image/*"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <Upload size={40} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 font-bold">Click to upload new images</p>
          <p className="text-gray-400 text-xs mt-2">JPG, PNG or WEBP (Max 5MB per image)</p>
        </div>

        {/* Pending Uploads */}
        {filesToUpload.length > 0 && (
          <div className="mb-8">
            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Pending Uploads</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {filesToUpload.map((file, i) => (
                <div key={i} className="relative rounded-xl overflow-hidden shadow-sm border border-theme-gold group aspect-video">
                  <img src={URL.createObjectURL(file)} alt="Preview" className="w-full h-full object-cover" />
                  <button onClick={() => removeFileToUpload(i)} className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <X size={16} />
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 bg-theme-gold text-white text-[10px] font-bold text-center py-1 uppercase tracking-widest">
                    New Upload
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Existing Images */}
        <div>
          <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Current Active Images</h4>
          {loading ? <p>Loading...</p> : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {images.map((img, i) => (
                <div key={i} className="relative rounded-xl overflow-hidden shadow-sm border border-gray-200 group aspect-video">
                  <img src={`http://localhost:5000${img}`} alt={`Hero ${i}`} className="w-full h-full object-cover" />
                  <button onClick={() => removeExistingImage(i)} className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              {images.length === 0 && <p className="text-gray-400 col-span-4 text-sm">No images currently set.</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
