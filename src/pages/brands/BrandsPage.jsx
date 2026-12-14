import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';

const BRANDS = [
  "VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein",
  "NIKE", "ADIDAS", "H&M", "UNIQLO", "LEVI'S",
  "DOLCE & GABBANA", "BURBERRY", "CHANEL", "DIOR", "ARMANI"
];

const BrandsPage = () => {
  const [selectedBrand, setSelectedBrand] = useState(null);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />
      <main className="w-full max-w-[1280px] mx-auto px-4 lg:px-8 py-6 flex-1">
        <h1 className="text-[32px] md:text-[40px] font-black text-black mb-8">Brands</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 mb-16">
          {BRANDS.map((brand) => (
            <div
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`border rounded-[16px] p-6 flex items-center justify-center cursor-pointer transition-all ${
                selectedBrand === brand ? 'border-[#7ac143] bg-[#eaf5e1] shadow-md' : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
              }`}
            >
              <span className="text-[16px] font-serif tracking-widest uppercase font-semibold text-[#1a1a1a]">{brand}</span>
            </div>
          ))}
        </div>

        {selectedBrand && (
          <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8 mb-16">
            <h2 className="text-[24px] font-bold text-black mb-4">{selectedBrand} Products</h2>
            <p className="text-gray-500 mb-6">Showing products from {selectedBrand}. More coming soon.</p>
            <Link to="/shop" className="inline-block bg-[#7ac143] text-white font-bold px-6 py-2.5 rounded-full hover:bg-[#68a837]">Browse All Products</Link>
          </div>
        )}
      </main>
      <Newsletter />
      <Footer />
    </div>
  );
};

export default BrandsPage;