import React from 'react';

const Newsletter = () => {
  return (
    <section className="w-full px-6 lg:px-20 max-w-[1440px] mx-auto mt-16 mb-20">
      {/* Dark Blue Banner */}
      <div className="w-full bg-[#2b3f5c] rounded-[20px] p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Side: Text */}
        <div className="w-full md:w-1/2 mb-6 md:mb-0">
          <h2 className="text-[28px] sm:text-[36px] font-black text-white leading-tight uppercase">
            Stay up to date about <br className="hidden md:block" /> our latest offers
          </h2>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-[400px] flex flex-col space-y-3">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            </div>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="w-full bg-white rounded-full py-3 pl-12 pr-4 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#7ac143]"
            />
          </div>
          <button className="w-full bg-white text-[#1a1a1a] font-bold py-3 rounded-full hover:bg-gray-100 transition-colors">
            Subscribe to Newsletter
          </button>
        </div>

      </div>
    </section>
  );
};

export default Newsletter;