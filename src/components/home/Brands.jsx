import React from 'react';

const Brands = () => {
  // We are using text for now to match the design perfectly. 
  // Later, you can replace these spans with SVG logo images if you have them.
  const brandLogos = [
    "VERSACE",
    "ZARA",
    "GUCCI",
    "PRADA",
    "Calvin Klein"
  ];

  return (
    <section className="w-full bg-[#8b0000] py-6 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-[1280px] flex flex-wrap justify-center items-center gap-x-16 gap-y-6 px-6 lg:px-12">
        
        {brandLogos.map((brand, index) => (
          <span 
            key={index} 
            className="text-white text-[24px] sm:text-[32px] font-serif tracking-widest uppercase font-semibold"
          >
            {brand}
          </span>
        ))}

      </div>
    </section>
  );
};

export default Brands;