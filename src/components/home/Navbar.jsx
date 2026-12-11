import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, Bell, ShoppingCart, User, LogOut } from 'lucide-react';
import Sidebar from './Sidebar';

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      {/* 1. TOP BLACK BANNER */}
      <div className="w-full bg-black text-white text-[11px] md:text-[13px] py-2 flex justify-center items-center px-4 text-center">
        <span className="text-gray-300 mr-1">Sign up and get 20% off to your first order.</span>
        <Link to="/signup" className="font-bold underline hover:text-gray-300 transition-colors ml-1">
          Sign Up Now
        </Link>
      </div>

      {/* 2. MAIN NAVBAR */}
      <nav className="w-full bg-white border-b border-gray-100 py-4 px-4 lg:px-12 flex items-center justify-between relative z-50">
        
        {/* Left: Menu Icon, Logo & Links */}
        <div className="flex items-center space-x-6 lg:space-x-8">
          
          {/* Mobile Hamburger Menu */}
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden text-gray-700"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          {/* Afriva Logo */}
          <Link to="/home">
          <img src="/images/afriva-logo.webp" alt="Afriva" className="h-6 md:h-7 lg:h-8 object-contain" />
          </Link>
          
          {/* Desktop Links */}
          <div className="hidden lg:flex space-x-6 text-[14px] font-medium text-gray-700">
            <Link to="/shop" className="hover:text-[#7ac143]">New Arrivals</Link>
            <Link to="/shop" className="hover:text-[#7ac143]">Brands</Link>
          </div>
        </div>

        {/* Middle: Search Bar (Hidden on Mobile) */}
        <div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Search for products..." 
            className="w-full bg-[#f3f4f6] border-none rounded-full py-2.5 pl-10 pr-4 text-[14px] focus:outline-none focus:ring-1 focus:ring-[#7ac143]"
          />
        </div>

        {/* Right: Icons & Profile */}
        <div className="flex items-center space-x-3 md:space-x-4 lg:space-x-5 text-gray-700">
          
          {/* Mobile Search Icon */}
          <button className="md:hidden hover:text-[#7ac143]">
            <Search size={20} />
          </button>
          
          <button className="hidden sm:block hover:text-[#7ac143]">
            <Heart size={20} />
          </button>
          <button className="hidden sm:block hover:text-[#7ac143]">
            <Bell size={20} />
          </button>
          
          {/* Cart Icon linked to /cart */}
          <Link to="/cart" className="hover:text-[#7ac143]">
            <ShoppingCart size={20} />
          </Link>
          
          {/* Profile Avatar & Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-8 h-8 rounded-full overflow-hidden border border-gray-200 focus:outline-none"
            >
              <img 
                src="/images/avatar-girl.webp.png" 
                alt="User" 
                className="w-full h-full object-cover" 
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2 z-50">
                <Link 
                  to="/profile" 
                  className="flex items-center px-4 py-2 text-[13px] text-gray-700 hover:bg-gray-50"
                >
                  <User size={16} className="mr-2 text-gray-500" /> My Account
                </Link>
                <Link 
                  to="/login" 
                  className="flex items-center px-4 py-2 text-[13px] text-red-600 hover:bg-red-50"
                >
                  <LogOut size={16} className="mr-2" /> Logout
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* 3. SIDEBAR COMPONENT */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
};

export default Navbar;