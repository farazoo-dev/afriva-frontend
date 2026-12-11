import React from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay (Dark background when open) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 z-40 transition-opacity"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar Panel */}
      <div 
        className={`fixed top-0 left-0 h-full w-[300px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-black transition-colors p-1"
          >
            <X size={24} />
          </button>
          
          {/* User Profile */}
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200 mb-1">
              <img 
                src="/images/avatar-girl.webp.png" 
                alt="User" 
                className="w-full h-full object-cover" 
              />
            </div>
            <span className="text-[11px] font-bold text-[#1a1a1a]">Sam Wheeler</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 flex flex-col items-center pt-10 space-y-6 relative">
          <Link 
            to="/home" 
            onClick={onClose}
            className="flex items-center text-[22px] font-bold text-[#1a1a1a] hover:text-[#7ac143] transition-colors"
          >
            New Arrivals <ArrowRight className="ml-2 text-[#7ac143]" size={22} />
          </Link>
          
          <Link 
            to="/home" 
            onClick={onClose}
            className="flex items-center text-[22px] font-bold text-[#1a1a1a] hover:text-[#7ac143] transition-colors"
          >
            Brands <ArrowRight className="ml-2 text-[#7ac143]" size={22} />
          </Link>

          {/* Faded Background Logo */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none w-full flex justify-center">
            <img 
              src="/images/afriva-logo.webp" 
              alt="Afriva Background" 
              className="w-[200px] object-contain"
            />
          </div>
        </div>

        {/* Logout Button */}
        <div className="p-8 text-center">
          <Link 
            to="/login" 
            className="text-[18px] font-bold text-red-600 hover:text-red-700 transition-colors"
          >
            Logout
          </Link>
        </div>
      </div>
    </>
  );
};

export default Sidebar;