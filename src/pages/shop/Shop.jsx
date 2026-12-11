import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight, SlidersHorizontal, Check, X } from 'lucide-react';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';
import { Star } from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: "Gradient Graphic T-shirt", price: 145, rating: 3.5, image: "/images/related-gradient-tee.png" },
  { id: 2, name: "Polo with Tipping Details", price: 180, rating: 4.5, image: "/images/related-polo-maroon.png" },
  { id: 3, name: "Black Striped T-shirt", price: 120, rating: 5.0, image: "/images/related-black-striped.png" },
  { id: 4, name: "Skinny Fit Jeans", price: 240, rating: 3.5, image: "/images/jeans-skinny.webp.png" },
  { id: 5, name: "Checkered Shirt", price: 180, rating: 4.5, image: "/images/shirt-checkered.webp.png" },
  { id: 6, name: "Sleeve Striped T-shirt", price: 130, rating: 4.5, image: "/images/tshirt-striped.webp.png" },
  { id: 7, name: "Vertical Striped Shirt", price: 212, rating: 5.0, image: "/images/style-casual.png" },
  { id: 8, name: "Courage Graphic T-shirt", price: 145, rating: 4.0, image: "/images/style-formal.png" },
  { id: 9, name: "Loose Fit Bermuda Shorts", price: 80, rating: 3.0, image: "/images/style-party.png" },
];

const COLORS = ['#00C12B', '#F50606', '#F5DD06', '#F57906', '#06CAF5', '#063AF5', '#7D06F5', '#F506A4', '#FFFFFF', '#000000'];
const SIZES = ['X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large'];

const Shop = () => {
  const [priceRange, setPriceRange] = useState(200);
  const [selectedSize, setSelectedSize] = useState('Large');
  const [selectedColor, setSelectedColor] = useState('#000000');
  const [isFilterOpen, setIsFilterOpen] = useState(false); // <-- NEW STATE FOR MOBILE FILTER

  // We extract the filter content into a variable so we can reuse it for both Desktop and Mobile
  const filterContent = (
    <>
      {/* Categories */}
      <div className="space-y-3 text-[14px] text-gray-500 mb-6">
        {['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans'].map((item, i) => (
          <div key={i} className="flex justify-between items-center cursor-pointer hover:text-black">
            <span>{item}</span>
            <ChevronRight size={16} />
          </div>
        ))}
      </div>

      <hr className="border-gray-200 mb-6" />

      {/* Price */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[16px] font-bold text-black">Price</h3>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
        <input 
          type="range" 
          min="50" 
          max="200" 
          value={priceRange} 
          onChange={(e) => setPriceRange(e.target.value)}
          className="w-full accent-black"
        />
        <div className="flex justify-between text-[12px] text-gray-500 mt-2 font-medium">
          <span>$50</span>
          <span>${priceRange}</span>
        </div>
      </div>

      <hr className="border-gray-200 mb-6" />

      {/* Colors */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[16px] font-bold text-black">Colors</h3>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
        <div className="grid grid-cols-5 gap-3">
          {COLORS.map((color, i) => (
            <button 
              key={i}
              onClick={() => setSelectedColor(color)}
              style={{ backgroundColor: color }}
              className={`w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center ${color === '#FFFFFF' ? 'border-gray-300' : ''} ${selectedColor === color ? 'ring-1 ring-offset-2 ring-black' : ''}`}
            >
              {selectedColor === color && <Check size={14} className={color === '#FFFFFF' || color === '#F5DD06' ? 'text-black' : 'text-white'} />}
            </button>
          ))}
        </div>
      </div>

      <hr className="border-gray-200 mb-6" />

      {/* Size */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[16px] font-bold text-black">Size</h3>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <button 
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-4 py-1.5 rounded-full text-[12px] font-medium transition-colors ${
                selectedSize === size 
                  ? 'bg-black text-white' 
                  : 'bg-[#f0f0f0] text-gray-600 hover:bg-gray-200'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <hr className="border-gray-200 mb-6" />

      {/* Dress Style */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[16px] font-bold text-black">Dress Style</h3>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
        <div className="space-y-3 text-[14px] text-gray-500">
          {['Casual', 'Formal', 'Party', 'Gym'].map((style, i) => (
            <div key={i} className="flex justify-between items-center cursor-pointer hover:text-black">
              <span>{style}</span>
              <ChevronRight size={16} />
            </div>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="w-full max-w-[1280px] mx-auto px-4 lg:px-8 py-6">
        
        {/* Breadcrumb */}
        <div className="text-[13px] text-gray-500 flex items-center space-x-2 mb-6">
          <Link to="/home" className="hover:text-black">Home</Link>
          <span>›</span>
          <span className="text-black font-medium">Casual</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* ================= DESKTOP SIDEBAR FILTERS ================= */}
          <aside className="hidden lg:block w-[280px] shrink-0 border border-gray-200 rounded-[20px] p-6 h-fit">
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 mb-4">
              <h2 className="text-[18px] font-bold text-black">Filters</h2>
              <SlidersHorizontal size={18} className="text-gray-400" />
            </div>
            {filterContent}
            <button className="w-full bg-[#7ac143] text-white font-bold py-3 rounded-full hover:bg-[#68a837] transition-colors">
              Apply Filter
            </button>
          </aside>

          {/* ================= PRODUCT GRID ================= */}
          <div className="flex-1">
            
            {/* Mobile Header (Only visible on mobile) */}
            <div className="flex justify-between items-center mb-6 lg:hidden">
              <h1 className="text-[24px] font-bold text-black">Casual</h1>
              <div className="flex items-center gap-3">
                <span className="text-[13px] text-gray-500">Showing 1-10 of 100</span>
                <button 
                  onClick={() => setIsFilterOpen(true)}
                  className="w-9 h-9 rounded-full bg-[#f0f0f0] flex items-center justify-center"
                >
                  <SlidersHorizontal size={16} />
                </button>
              </div>
            </div>

            {/* Desktop Header (Hidden on mobile) */}
            <div className="hidden lg:flex justify-between items-center mb-6">
              <h1 className="text-[28px] md:text-[32px] font-bold text-black">Casual</h1>
              <div className="flex items-center text-[13px] md:text-[14px] text-gray-500 space-x-2">
                <span>Showing 1-10 of 100 Products</span>
                <div className="flex items-center space-x-1 ml-4">
                  <span>Sort by:</span>
                  <button className="flex items-center text-black font-semibold">
                    Most Popular <ChevronDown size={16} className="ml-1" />
                  </button>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8">
              {PRODUCTS.map((product) => (
                <Link to="/product" key={product.id} className="group cursor-pointer">
                  <div className="bg-[#f0eeed] rounded-[20px] overflow-hidden aspect-[3/4] mb-4 relative p-4">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" 
                    />
                  </div>
                  <h3 className="font-bold text-[15px] md:text-[18px] text-black mb-1 truncate">{product.name}</h3>
                  <div className="flex items-center space-x-1 mb-1">
                    {[0, 1, 2, 3, 4].map((i) => {
                      const fill = Math.max(0, Math.min(1, product.rating - i));
                      return (
                        <span key={i} className="relative inline-block w-[14px] h-[14px]">
                          <Star size={14} className="absolute inset-0 fill-gray-200 text-gray-200" />
                          <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                            <Star size={14} className="fill-[#ffc633] text-[#ffc633]" />
                          </span>
                        </span>
                      );
                    })}
                    <span className="text-[12px] text-gray-500 ml-1">{product.rating}/5</span>
                  </div>
                  <p className="text-[20px] font-bold text-black">${product.price}</p>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center border-t border-gray-200 pt-6 mt-10">
              <button className="flex items-center text-[14px] font-medium text-gray-500 hover:text-black">
                <ChevronLeft size={16} className="mr-1" /> Previous
              </button>
              <div className="flex items-center space-x-1">
                <button className="w-8 h-8 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100">1</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-gray-100 text-black font-medium">2</button>
                <button className="w-8 h-8 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100">3</button>
                <span className="px-2 text-gray-400">...</span>
                <button className="w-8 h-8 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100">8</button>
                <button className="w-8 h-8 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100">9</button>
                <button className="w-8 h-8 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100">10</button>
              </div>
              <button className="flex items-center text-[14px] font-medium text-black hover:text-gray-600">
                Next <ChevronRight size={16} className="ml-1" />
              </button>
            </div>

          </div>
        </div>
      </main>

      {/* ================= MOBILE FILTER MODAL ================= */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center lg:hidden">
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsFilterOpen(false)}></div>
          
          {/* Modal Panel */}
          <div className="bg-white w-full max-h-[90vh] rounded-t-[24px] overflow-y-auto p-6 relative z-10 animate-slide-up">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-[20px] font-bold text-black">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)} className="text-gray-500 p-1">
                <X size={24} />
              </button>
            </div>
            
            {/* Reuse the same filter content */}
            {filterContent}

            {/* Apply Button */}
            <div className="sticky bottom-0 bg-white pt-4 pb-2">
              <button 
                onClick={() => setIsFilterOpen(false)} 
                className="w-full bg-[#7ac143] text-white font-bold py-3.5 rounded-full hover:bg-[#68a837] transition-colors shadow-md"
              >
                Apply Filter
              </button>
            </div>
          </div>
        </div>
      )}

      <Newsletter />
      <Footer />
    </div>
  );
};

export default Shop;