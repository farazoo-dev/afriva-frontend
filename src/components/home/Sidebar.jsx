import React from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/40 z-40" onClick={onClose}></div>}
      <div className={`fixed top-0 left-0 h-full w-[300px] bg-white z-50 shadow-2xl transform transition-transform duration-300 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <button onClick={onClose} className="text-gray-500"><X size={24} /></button>
          <div className="flex flex-col items-center">
            <div className="w-8 h-8 rounded-full overflow-hidden mb-1">
              <img src="/images/avatar-girl.webp.png" alt="User" className="w-full h-full object-cover" />
            </div>
            <span className="text-[11px] font-bold">Sam Wheeler</span>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center pt-10 space-y-5 relative overflow-y-auto">
          <Link to="/home" onClick={onClose} className="text-[20px] font-bold text-[#1a1a1a] hover:text-[#7ac143] flex items-center">Home <ArrowRight className="ml-2 text-[#7ac143]" size={20} /></Link>
          <Link to="/shop" onClick={onClose} className="text-[20px] font-bold text-[#1a1a1a] hover:text-[#7ac143] flex items-center">New Arrivals <ArrowRight className="ml-2 text-[#7ac143]" size={20} /></Link>
          <Link to="/brands" onClick={onClose} className="text-[20px] font-bold text-[#1a1a1a] hover:text-[#7ac143] flex items-center">Brands <ArrowRight className="ml-2 text-[#7ac143]" size={20} /></Link>
          <Link to="/wishlist" onClick={onClose} className="text-[20px] font-bold text-[#1a1a1a] hover:text-[#7ac143] flex items-center">Wishlist <ArrowRight className="ml-2 text-[#7ac143]" size={20} /></Link>
          <Link to="/cart" onClick={onClose} className="text-[20px] font-bold text-[#1a1a1a] hover:text-[#7ac143] flex items-center">Cart <ArrowRight className="ml-2 text-[#7ac143]" size={20} /></Link>
          <Link to="/notifications" onClick={onClose} className="text-[20px] font-bold text-[#1a1a1a] hover:text-[#7ac143] flex items-center">Notifications <ArrowRight className="ml-2 text-[#7ac143]" size={20} /></Link>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none w-full flex justify-center">
            <img src="/images/afriva-logo.webp" alt="Afriva" className="w-[200px]" />
          </div>
        </div>

        <div className="p-8 text-center">
          <Link to="/login" onClick={onClose} className="text-[18px] font-bold text-red-600">Logout</Link>
        </div>
      </div>
    </>
  );
};

export default Sidebar;