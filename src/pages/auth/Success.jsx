import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';

const Success = () => {
  return (
    <main className="min-h-screen bg-[#e5e5e5] px-4 py-6 flex flex-col items-center">
      
      {/* Top Left Text */}
      <div className="w-full max-w-[1280px] mb-4">
        <p className="text-[14px] text-[#666666]">Successfully</p>
      </div>

      {/* Main White Box */}
      <section className="w-full max-w-[1280px] bg-white rounded-[24px] overflow-hidden shadow-xl flex flex-col lg:flex-row min-h-[700px]">
        
        {/* LEFT SIDE: Content */}
        <div className="flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-center items-center text-center">
          <div className="w-full max-w-[400px] flex flex-col items-center">
            
            {/* Logo (Pushed to top left of its container) */}
            <div className="w-full flex justify-start mb-16">
              <img 
                src="/images/afriva-logo.webp" 
                alt="Afriva Logo" 
                className="h-auto w-[100px] object-contain" 
              />
            </div>

            {/* Success Icon */}
            <div className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center mb-6 shadow-sm">
              <div className="w-6 h-6 rounded-full bg-[#7ac143] flex items-center justify-center text-white">
                <Check size={14} strokeWidth={3} />
              </div>
            </div>

            {/* Headings */}
            <h1 className="text-[28px] font-bold text-[#1a1a1a] leading-tight mb-4">
              Successfully
            </h1>
            <p className="text-[14px] text-[#666666] mb-10 leading-relaxed max-w-[320px]">
              Your account has been successfully created and activated. Please check your email for confirmation
            </p>

            {/* Go to Homepage Link */}
            <Link 
              to="/" 
              className="flex items-center text-[13px] font-bold text-[#1a1a1a] hover:text-[#7ac143] transition-colors"
            >
              <ArrowLeft size={16} className="mr-2" />
              Go to Homepage
            </Link>

          </div>
        </div>

        {/* RIGHT SIDE: Image */}
        <div className="hidden lg:block lg:w-1/2 p-4">
          <div className="w-full h-full rounded-[16px] overflow-hidden relative">
            <img 
              src="/images/store-success.webp.jpg" 
              alt="Store interior" 
              className="w-full h-full object-cover"
            />
            
            {/* Carousel Dots */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-white opacity-50"></span>
              <span className="w-2 h-2 rounded-full bg-white opacity-50"></span>
              <span className="w-2 h-2 rounded-full bg-white opacity-50"></span>
              <span className="w-2 h-2 rounded-full bg-white"></span>
            </div>
          </div>
        </div>

      </section>
    </main>
  );
};

export default Success;