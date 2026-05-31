import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Menu, X } from 'lucide-react';

const InstagramIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
);
const FacebookIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);
const TwitterIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
);

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <div className="hidden lg:flex justify-between items-center px-8 py-2 bg-theme-green border-b border-theme-greenLight text-sm z-50 relative">
        <div className="flex items-center space-x-6 text-theme-text">
          <div className="flex items-center space-x-2">
            <MapPin size={16} className="text-theme-text" />
            <span>Katpana Desert, Skardu 16100, Pakistan</span>
          </div>
          <span className="text-theme-gold text-xs">●</span>
          <div className="flex items-center space-x-2">
            <Phone size={16} className="text-theme-text" />
            <span>+92 344 5537788</span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <a href="#" className="p-1.5 rounded-full bg-theme-greenLight hover:bg-theme-gold transition-colors text-white hover:text-theme-green"><InstagramIcon size={14} /></a>
          <a href="#" className="p-1.5 rounded-full bg-theme-greenLight hover:bg-theme-gold transition-colors text-white hover:text-theme-green"><FacebookIcon size={14} /></a>
          <a href="#" className="p-1.5 rounded-full bg-theme-greenLight hover:bg-theme-gold transition-colors text-white hover:text-theme-green"><TwitterIcon size={14} /></a>
        </div>
      </div>

      <header className="sticky top-0 w-full z-40 bg-theme-green shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex justify-between items-center h-20">

            <div className="lg:hidden flex-shrink-0">
              <img src="/src/assets/images/logo.png" alt="Oasis Logo" className="h-14 w-auto" onError={(e) => { e.target.style.display = 'none'; }} />

            </div>

            <div className="hidden lg:flex items-center flex-1 justify-end pr-24 space-x-8">
              <Link to="/" className="text-theme-text hover:text-theme-gold flex items-center text-[15px] font-medium transition-colors">Home</Link>
              <Link to="/rooms" className="text-theme-text hover:text-theme-gold flex items-center text-[15px] font-medium transition-colors">Rooms</Link>
              <Link to="/about" className="text-theme-text hover:text-theme-gold flex items-center text-[15px] font-medium transition-colors">About</Link>
            </div>

            {/* FIXED: Made banner narrower (w-32) and shorter (h-28). Adjusted logo height. */}
            <div className="hidden lg:flex absolute left-1/2 top-0 -translate-x-1/2 flex-col items-center justify-center bg-theme-gold w-32 h-28 rounded-b-[2rem] shadow-2xl z-50">
              <img src="/src/assets/images/logo.png" alt="Oasis Logo" className="h-14 w-auto mb-1" onError={(e) => { e.target.style.display = 'none'; }} />
            </div>

            <div className="hidden lg:flex items-center flex-1 justify-start pl-24 space-x-8">
              <Link to="/activities" className="text-theme-text hover:text-theme-gold flex items-center text-[15px] font-medium transition-colors">Activities</Link>
              <Link to="/contact" className="text-theme-text hover:text-theme-gold text-[15px] font-medium transition-colors">Contact Us</Link>
              <div className="pl-4">
                <Link to="/checkout" className="bg-theme-gold hover:bg-theme-goldHover text-theme-green font-semibold px-6 py-2.5 rounded-full transition-all duration-300">Book Now</Link>
              </div>
            </div>

            <div className="flex lg:hidden items-center">
              <button onClick={() => setIsMobileMenuOpen(true)} className="text-theme-text hover:text-theme-gold p-2 focus:outline-none"><Menu size={28} /></button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu omitted for brevity, but remains unchanged */}
      {isMobileMenuOpen && <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden transition-opacity" onClick={closeMenu} />}
      <div className={`fixed inset-y-0 right-0 w-72 bg-theme-green shadow-2xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between p-6 border-b border-theme-greenLight">
          <span className="text-xl font-serif text-theme-gold uppercase">Menu</span>
          <button onClick={closeMenu} className="text-theme-muted hover:text-theme-gold transition-colors"><X size={24} /></button>
        </div>
        <div className="flex flex-col flex-grow px-6 py-8 space-y-6 overflow-y-auto">
          <Link to="/" onClick={closeMenu} className="text-lg text-theme-text hover:text-theme-gold transition-colors border-b border-theme-greenLight pb-2">Home</Link>
          <Link to="/rooms" onClick={closeMenu} className="text-lg text-theme-text hover:text-theme-gold transition-colors border-b border-theme-greenLight pb-2">Rooms</Link>
          <Link to="/about" onClick={closeMenu} className="text-lg text-theme-text hover:text-theme-gold transition-colors border-b border-theme-greenLight pb-2">About</Link>
          <Link to="/activities" onClick={closeMenu} className="text-lg text-theme-text hover:text-theme-gold transition-colors border-b border-theme-greenLight pb-2">Activities</Link>
          <Link to="/contact" onClick={closeMenu} className="text-lg text-theme-text hover:text-theme-gold transition-colors border-b border-theme-greenLight pb-2">Contact</Link>
          <Link to="/checkout" onClick={closeMenu} className="block w-full text-center bg-theme-gold hover:bg-theme-goldHover text-theme-green font-bold py-3 rounded-full mb-6 transition-colors mt-4">Book Now</Link>
        </div>
      </div>
    </>
  );
}