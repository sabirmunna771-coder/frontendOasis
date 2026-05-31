import React from 'react';
import { FaInstagram, FaFacebookF, FaTwitter, FaPinterestP, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaPaperPlane } from 'react-icons/fa';
import { Md360 } from 'react-icons/md';

const Footer = () => {
  return (
    <div className="font-sans flex flex-col mt-20">

      {/* Top Gold Subscription Bar */}
      <div className="bg-[#c59b27] py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-end items-center">
            <div className="lg:w-2/3 xl:w-7/12 w-full flex flex-col md:flex-row items-center gap-6">
              <h3 className="font-serif text-[#1a1a1a] font-semibold text-2xl md:text-3xl m-0 text-center md:text-left whitespace-nowrap">
                Subscribe to Receive Latest Offers
              </h3>
              <div className="flex w-full mt-4 md:mt-0">
                <input
                  type="email"
                  className="w-full bg-[#02473e] text-white px-5 py-3 rounded-l-md outline-none placeholder-gray-300"
                  placeholder="Enter your email"
                />
                <button className="bg-[#02473e] text-white px-6 py-3 rounded-r-md hover:bg-[#03594e] transition-colors">
                  <FaPaperPlane />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dark Footer Area */}
      <footer className="bg-[#1f1f1f] text-white pt-16 lg:pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-8">

            {/* Overlapping Left Card */}
            <div className="w-full lg:w-1/3">
              <div className="bg-[#262626] p-8 md:p-10 rounded-2xl lg:-mt-36 relative z-20 shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
                <div className="text-center mb-6">
                  <h3 className="font-serif text-white tracking-widest text-2xl">OASIS RESORT</h3>
                </div>
                <p className="text-gray-400 text-sm leading-loose mb-8">
                  Nestled in the stunning Katpana Desert, Oasis Resort offers a unique luxury escape. Experience breathtaking mountain views, comfortable huts, glass-fronted pods, and unforgettable stargazing away from the city lights.
                </p>

                {/* Social Icons */}
                <div className="flex gap-3 mb-8">
                  <a href="#" className="w-10 h-10 rounded-full bg-[#0d7c66] text-white flex items-center justify-center hover:bg-theme-gold transition-colors"><FaInstagram size={16} /></a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#0d7c66] text-white flex items-center justify-center hover:bg-theme-gold transition-colors"><FaFacebookF size={16} /></a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#0d7c66] text-white flex items-center justify-center hover:bg-theme-gold transition-colors"><FaTwitter size={16} /></a>
                  <a href="#" className="w-10 h-10 rounded-full bg-[#0d7c66] text-white flex items-center justify-center hover:bg-theme-gold transition-colors"><FaPinterestP size={16} /></a>
                </div>

                {/* 360 View Button */}
                <button className="w-full bg-[#1a1a1a] text-white py-3.5 border border-[#333] rounded-lg flex items-center justify-center gap-3 hover:bg-theme-gold transition-colors">
                  <Md360 size={24} /> 360° View The Hotel
                </button>
              </div>
            </div>

            {/* Links Columns */}
            <div className="w-full lg:w-2/3 flex flex-col md:flex-row gap-12 lg:gap-8 justify-between mt-0 lg:mt-4">
              
              {/* Quick Links */}
              <div className="flex-1">
                <h5 className="font-serif font-semibold text-xl mb-6">
                  Quick Links
                  <div className="w-8 h-0.5 bg-[#c59b27] mt-3"></div>
                </h5>
                <ul className="space-y-4">
                  <li><a href="#" className="text-gray-400 hover:text-theme-gold transition-colors text-sm">Home</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-theme-gold transition-colors text-sm">About Us</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-theme-gold transition-colors text-sm">Services</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-theme-gold transition-colors text-sm">Book An Appointment</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-theme-gold transition-colors text-sm">FAQ</a></li>
                </ul>
              </div>

              {/* Explore Links */}
              <div className="flex-1">
                <h5 className="font-serif font-semibold text-xl mb-6">
                  Explore
                  <div className="w-8 h-0.5 bg-[#c59b27] mt-3"></div>
                </h5>
                <ul className="space-y-4">
                  <li><a href="#" className="text-gray-400 hover:text-theme-gold transition-colors text-sm">Offers</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-theme-gold transition-colors text-sm">Rooms</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-theme-gold transition-colors text-sm">Gallery</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-theme-gold transition-colors text-sm">Testimonials</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-theme-gold transition-colors text-sm">Restaurant</a></li>
                </ul>
              </div>

              {/* Get In Touch */}
              <div className="flex-1 lg:flex-[1.5]">
                <h5 className="font-serif font-semibold text-xl mb-6">
                  Get In Touch
                  <div className="w-8 h-0.5 bg-[#c59b27] mt-3"></div>
                </h5>
                <ul className="space-y-5">
                  <li className="flex gap-4 items-start text-gray-400 text-sm">
                    <FaMapMarkerAlt className="mt-1 flex-shrink-0" size={16} />
                    <span>Katpana Desert, Skardu 16100, Pakistan</span>
                  </li>
                  <li className="flex gap-4 items-start text-gray-400 text-sm">
                    <FaEnvelope className="mt-1 flex-shrink-0" size={16} />
                    <span>info@oasisresortskardu.com</span>
                  </li>
                  <li className="flex gap-4 items-start text-gray-400 text-sm">
                    <FaPhoneAlt className="mt-1 flex-shrink-0" size={16} />
                    <span>+92 344 5537788</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>

          {/* Bottom Bar: Copyright & Links */}
          <div className="mt-16 pt-6 border-t border-[#333] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
            <p className="m-0 text-center md:text-left">
              © Copyright {new Date().getFullYear()} Oasis Resort All Rights Reserved
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-theme-gold transition-colors">Terms and Conditions</a>
              <span className="text-[#c59b27]">•</span>
              <a href="#" className="hover:text-theme-gold transition-colors">Privacy Policy</a>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default Footer;