import React from 'react';
import { Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="w-full bg-[#f7f7f7] flex flex-col lg:flex-row items-center justify-between px-6 lg:px-20 lg:py-0 min-h-[500px] overflow-hidden relative">
      
      {/* Left Side: Text Content */}
      <div className="w-full lg:w-1/2 flex flex-col items-start z-10 py-10 lg:py-20">
        
        <h1 className="text-[36px] sm:text-[48px] lg:text-[64px] font-black text-[#1a1a1a] leading-[1.1] tracking-tight mb-4 lg:mb-6">
          FIND CLOTHES <br />
          THAT MATCHES <br />
          YOUR STYLE
        </h1>
        
        <p className="text-[13px] lg:text-[14px] text-gray-500 max-w-[400px] mb-6 lg:mb-8 leading-relaxed">
          Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
        </p>

        <button className="bg-[#7ac143] text-white font-bold py-3 px-10 rounded-full hover:bg-[#68a837] transition-colors mb-8 lg:mb-12 w-full sm:w-auto">
          Shop Now
        </button>

        {/* Stats Section */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-8 border-t border-gray-200 pt-6 w-full max-w-[500px]">
          <div>
            <h3 className="text-xl lg:text-2xl font-black text-[#1a1a1a]">200+</h3>
            <p className="text-[10px] lg:text-[12px] text-gray-500">International Brands</p>
          </div>
          <div className="hidden sm:block h-10 w-[1px] bg-gray-300"></div>
          <div>
            <h3 className="text-xl lg:text-2xl font-black text-[#1a1a1a]">2,000+</h3>
            <p className="text-[10px] lg:text-[12px] text-gray-500">High-Quality Products</p>
          </div>
          <div className="hidden sm:block h-10 w-[1px] bg-gray-300"></div>
          <div>
            <h3 className="text-xl lg:text-2xl font-black text-[#1a1a1a]">30,000+</h3>
            <p className="text-[10px] lg:text-[12px] text-gray-500">Happy Customers</p>
          </div>
        </div>
      </div>

      {/* Right Side: Image */}
      <div className="w-full lg:w-1/2 relative flex justify-center items-center mt-4 lg:mt-0">
        
        {/* Image Container */}
        <div className="relative w-full max-w-[500px] h-[350px] sm:h-[450px] lg:h-[600px] flex items-center justify-center">
           <img 
            src="/images/couple-hero.webp.jpg" 
            alt="Fashion Couple" 
            // Changed to object-contain to ensure the whole image fits
            className="w-full h-full object-contain"
          />
        </div>
        
        {/* Decorative Stars - Positioned absolute to the container */}
        <Sparkles className="absolute top-10 left-0 lg:top-20 lg:left-10 text-black w-6 h-6 lg:w-8 lg:h-8" fill="black" />
        <Sparkles className="absolute bottom-10 right-0 lg:bottom-20 lg:right-10 text-black w-8 h-8 lg:w-12 lg:h-12" fill="black" />
      </div>

    </section>
  );
};

export default Hero;