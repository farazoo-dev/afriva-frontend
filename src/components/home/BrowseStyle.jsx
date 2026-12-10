import React from 'react';

const BrowseStyle = () => {
  return (
    <section className="w-full py-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
      <div className="bg-[#f0f0f0] rounded-[40px] p-6 lg:p-16 w-full">
        
        <h2 className="text-[32px] sm:text-[48px] font-black text-center text-[#1a1a1a] mb-10">
          BROWSE BY DRESS STYLE
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 h-auto md:h-[600px]">
          
          {/* 1. Casual */}
          <div className="relative bg-white rounded-[20px] overflow-hidden group cursor-pointer h-[250px] md:h-full md:col-span-1">
            {/* Text stays on top left */}
            <h3 className="absolute top-6 left-6 text-[24px] font-bold text-[#1a1a1a] z-30">Casual</h3>
            {/* Image is pinned to the right side and sized to fit */}
            <img 
              src="/images/dress-casual.png" 
              alt="Casual" 
              className="absolute right-0 top-0 h-full w-[80%] object-cover object-left group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* 2. Formal */}
          <div className="relative bg-white rounded-[20px] overflow-hidden group cursor-pointer h-[250px] md:h-full md:col-span-2">
            <h3 className="absolute top-6 left-6 text-[24px] font-bold text-[#1a1a1a] z-30">Formal</h3>
            <img 
              src="/images/dress-formal.png" 
              alt="Formal" 
              className="absolute right-0 top-0 h-full w-[70%] object-cover object-left group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* 3. Party */}
          <div className="relative bg-white rounded-[20px] overflow-hidden group cursor-pointer h-[250px] md:h-full md:col-span-2">
            <h3 className="absolute top-6 left-6 text-[24px] font-bold text-[#1a1a1a] z-30">Party</h3>
            <img 
              src="/images/dress-party.png" 
              alt="Party" 
              className="absolute right-0 top-0 h-full w-[70%] object-cover object-left group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* 4. Gym */}
          <div className="relative bg-white rounded-[20px] overflow-hidden group cursor-pointer h-[250px] md:h-full md:col-span-1">
            <h3 className="absolute top-6 left-6 text-[24px] font-bold text-[#1a1a1a] z-30">Gym</h3>
            <img 
              src="/images/dress-gym.png" 
              alt="Gym" 
              className="absolute right-0 top-0 h-full w-[80%] object-cover object-left group-hover:scale-105 transition-transform duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default BrowseStyle;