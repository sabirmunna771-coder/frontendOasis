import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function WebsiteLayout() {
  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {/* The Outlet is where our page content (like Home) will be injected */}
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
}