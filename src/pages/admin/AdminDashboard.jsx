import React, { useState, useEffect } from 'react';
import { BedDouble, Calendar, Images, Users, ArrowUpRight, Clock, Activity as ActivityIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ rooms: 0, activities: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [roomsRes, activitiesRes] = await Promise.all([
          fetch('http://localhost:5000/api/rooms'),
          fetch('http://localhost:5000/api/activities')
        ]);
        const rooms = await roomsRes.json();
        const activities = await activitiesRes.json();
        
        setStats({
          rooms: Array.isArray(rooms) ? rooms.length : 0,
          activities: Array.isArray(activities) ? activities.length : 0,
        });
      } catch (err) {}
    };
    fetchStats();
  }, []);

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fadeIn">
      
      {/* Welcome Banner */}
      <div className="bg-[#084236] rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between">
        <div className="relative z-10">
          <p className="text-theme-gold font-bold tracking-widest text-xs uppercase mb-2">{today}</p>
          <h2 className="text-3xl md:text-4xl font-serif mb-4">Welcome back, Admin!</h2>
          <p className="text-gray-300 max-w-xl text-sm leading-relaxed">
            Here is what's happening at Oasis Resort today. Manage your properties, update activities, and oversee website settings from your command center.
          </p>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-theme-gold rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute right-32 bottom-0 w-48 h-48 bg-white rounded-full mix-blend-overlay filter blur-2xl opacity-10 translate-y-1/2"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stat Cards */}
        <div className="bg-white p-6 rounded-2xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
              <BedDouble size={24} />
            </div>
            <span className="flex items-center text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-md">
              Live
            </span>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-1">{stats.rooms}</h3>
            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total Rooms</p>
          </div>
          <Link to="/admin/rooms" className="absolute inset-0 z-10"></Link>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-orange-50 text-orange-600 p-3 rounded-xl">
              <Calendar size={24} />
            </div>
            <span className="flex items-center text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-md">
              Live
            </span>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-gray-800 mb-1">{stats.activities}</h3>
            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Activities</p>
          </div>
          <Link to="/admin/activities" className="absolute inset-0 z-10"></Link>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col justify-between relative overflow-hidden group">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-purple-50 text-purple-600 p-3 rounded-xl">
              <Images size={24} />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">Hero Slider</h3>
            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Manage Media</p>
          </div>
          <Link to="/admin/settings" className="absolute inset-0 z-10"></Link>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
        </div>

        <div className="bg-gray-50 p-6 rounded-2xl shadow-inner border border-gray-200 flex flex-col justify-between relative overflow-hidden opacity-70">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-gray-200 text-gray-500 p-3 rounded-xl">
              <Users size={24} />
            </div>
            <span className="flex items-center text-[10px] font-bold text-gray-500 bg-gray-200 px-2 py-1 rounded-md uppercase tracking-widest">
              Soon
            </span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">Bookings</h3>
            <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Analytics & Logs</p>
          </div>
        </div>
      </div>

      {/* Quick Actions Panel */}
      <div className="bg-white rounded-3xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 mt-8">
        <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
          <h3 className="text-xl font-bold text-[#084236] flex items-center gap-2">
            <ActivityIcon size={20} className="text-theme-gold" />
            Quick Actions
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link to="/admin/rooms" className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-theme-gold hover:bg-theme-gold/5 transition-all group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-theme-gold group-hover:text-white transition-colors">
                <BedDouble size={20} />
              </div>
              <div>
                <p className="font-bold text-gray-800">Add New Room</p>
                <p className="text-xs text-gray-500">Create a new listing</p>
              </div>
            </div>
            <ArrowUpRight size={20} className="text-gray-400 group-hover:text-theme-gold" />
          </Link>
          
          <Link to="/admin/settings" className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-theme-gold hover:bg-theme-gold/5 transition-all group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 group-hover:bg-theme-gold group-hover:text-white transition-colors">
                <Images size={20} />
              </div>
              <div>
                <p className="font-bold text-gray-800">Update Hero Images</p>
                <p className="text-xs text-gray-500">Change homepage slider</p>
              </div>
            </div>
            <ArrowUpRight size={20} className="text-gray-400 group-hover:text-theme-gold" />
          </Link>
        </div>
      </div>

    </div>
  );
}
