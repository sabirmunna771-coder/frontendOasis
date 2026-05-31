import React from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, BedDouble, Calendar, Image as ImageIcon, LogOut, UserCircle, Globe, ChevronRight } from 'lucide-react';

export default function AdminLayout() {
  const token = localStorage.getItem('adminToken');
  const location = useLocation();

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    window.location.href = '/admin/login';
  };

  const menuItems = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Room Management', path: '/admin/rooms', icon: BedDouble },
    { name: 'Activities & Tours', path: '/admin/activities', icon: Calendar },
    { name: 'Website Settings', path: '/admin/settings', icon: ImageIcon },
  ];

  return (
    <div className="flex h-screen bg-[#f4f7f6] font-sans selection:bg-theme-gold selection:text-[#084236]">
      
      {/* Sidebar */}
      <div className="w-72 bg-[#084236] text-white flex flex-col shadow-2xl relative z-20">
        {/* Logo Area */}
        <div className="h-20 flex items-center px-8 border-b border-white/10 bg-black/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-theme-gold flex items-center justify-center text-[#084236] font-serif font-bold text-xl shadow-lg">
              O
            </div>
            <div>
              <h2 className="text-xl font-serif text-theme-gold leading-tight">Oasis</h2>
              <p className="text-[10px] tracking-widest uppercase text-gray-300 font-medium">Admin Portal</p>
            </div>
          </div>
        </div>
        
        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-6 px-4">
          <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Main Menu</p>
          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300 group ${
                    isActive 
                      ? 'bg-theme-gold text-[#084236] shadow-md font-bold' 
                      : 'text-gray-300 hover:bg-white/10 hover:text-white font-medium'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} className={isActive ? 'text-[#084236]' : 'text-gray-400 group-hover:text-theme-gold transition-colors'} />
                    {item.name}
                  </div>
                  {isActive && <ChevronRight size={16} className="text-[#084236]" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User / Logout Area */}
        <div className="p-4 border-t border-white/10 bg-black/10">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <UserCircle size={32} className="text-theme-gold" />
            <div>
              <p className="text-sm font-bold">Admin User</p>
              <p className="text-xs text-gray-400">admin@oasis.com</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 text-red-400 hover:bg-red-500/20 hover:text-red-300 rounded-xl transition-colors font-bold text-sm"
          >
            <LogOut size={18} />
            Secure Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* Header */}
        <header className="h-20 bg-white shadow-sm z-10 px-8 flex justify-between items-center border-b border-gray-200">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
              {menuItems.find(i => i.path === location.pathname)?.name || 'Dashboard'}
            </h1>
          </div>
          <div className="flex items-center gap-6">
            <Link 
              to="/" 
              target="_blank" 
              className="flex items-center gap-2 text-sm text-[#084236] font-bold bg-[#084236]/5 hover:bg-[#084236]/10 px-4 py-2 rounded-full transition-colors"
            >
              <Globe size={16} />
              View Live Website
            </Link>
          </div>
        </header>

        {/* Main Scrolling Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-8 relative">
          {/* Subtle background decorative element */}
          <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-gray-100 to-transparent -z-10"></div>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
