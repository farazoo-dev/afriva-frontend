import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronLeft, ChevronRight, SlidersHorizontal, Check, Heart, X } from 'lucide-react';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';
import { Star } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

const PRODUCTS = [
  { id: 1, name: "Gradient Graphic T-shirt", price: 145, rating: 3.5, image: "/images/related-gradient-tee.png", category: "T-shirts", color: "#FFFFFF", size: "Large" },
  { id: 2, name: "Polo with Tipping Details", price: 180, rating: 4.5, image: "/images/related-polo-maroon.png", category: "T-shirts", color: "#000000", size: "Large" },
  { id: 3, name: "Black Striped T-shirt", price: 120, rating: 5.0, image: "/images/related-black-striped.png", category: "T-shirts", color: "#000000", size: "Medium" },
  { id: 4, name: "Skinny Fit Jeans", price: 240, rating: 3.5, image: "/images/jeans-skinny.webp.png", category: "Jeans", color: "#063AF5", size: "Large" },
  { id: 5, name: "Checkered Shirt", price: 180, rating: 4.5, image: "/images/shirt-checkered.webp.png", category: "Shirts", color: "#F50606", size: "Medium" },
  { id: 6, name: "Sleeve Striped T-shirt", price: 130, rating: 4.5, image: "/images/tshirt-striped.webp.png", category: "T-shirts", color: "#F57906", size: "Large" },
  { id: 7, name: "Vertical Striped Shirt", price: 212, rating: 5.0, image: "/images/style-casual.png", category: "Shirts", color: "#00C12B", size: "X-Large" },
  { id: 8, name: "Courage Graphic T-shirt", price: 145, rating: 4.0, image: "/images/style-formal.png", category: "T-shirts", color: "#F57906", size: "Large" },
  { id: 9, name: "Loose Fit Bermuda Shorts", price: 80, rating: 3.0, image: "/images/style-party.png", category: "Shorts", color: "#063AF5", size: "Small" },
];

const COLORS = ['#00C12B', '#F50606', '#F5DD06', '#F57906', '#06CAF5', '#063AF5', '#7D06F5', '#F506A4', '#FFFFFF', '#000000'];
const SIZES = ['X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large'];

const Shop = () => {
  const [priceRange, setPriceRange] = useState(200);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { toggleWishlist, isInWishlist } = useShop();

  const filteredProducts = PRODUCTS.filter(p => {
    if (selectedCategory && p.category !== selectedCategory) return false;
    if (selectedSize && p.size !== selectedSize) return false;
    if (selectedColor && p.color !== selectedColor) return false;
    if (p.price > priceRange) return false;
    return true;
  });

  const filterContent = (
    <>
      <div className="space-y-3 text-[14px] text-gray-500 mb-6">
        {['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans'].map((item) => (
          <button key={item} onClick={() => setSelectedCategory(selectedCategory === item ? '' : item)} className={`w-full flex justify-between items-center ${selectedCategory === item ? 'text-[#7ac143] font-bold' : 'hover:text-black'}`}>
            <span>{item}</span><ChevronRight size={16} />
          </button>
        ))}
      </div>
      <hr className="border-gray-200 mb-6" />
      <div className="mb-6">
        <h3 className="text-[16px] font-bold text-black mb-4">Price</h3>
        <input type="range" min="50" max="300" value={priceRange} onChange={(e) => setPriceRange(e.target.value)} className="w-full accent-black" />
        <div className="flex justify-between text-[12px] text-gray-500 mt-2"><span>$50</span><span>${priceRange}</span></div>
      </div>
      <hr className="border-gray-200 mb-6" />
      <div className="mb-6">
        <h3 className="text-[16px] font-bold text-black mb-4">Colors</h3>
        <div className="grid grid-cols-5 gap-3">
          {COLORS.map((color) => (
            <button key={color} onClick={() => setSelectedColor(selectedColor === color ? '' : color)} style={{ backgroundColor: color }} className={`w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center ${color === '#FFFFFF' ? 'border-gray-300' : ''} ${selectedColor === color ? 'ring-2 ring-black' : ''}`}>
              {selectedColor === color && <Check size={14} className={color === '#FFFFFF' || color === '#F5DD06' ? 'text-black' : 'text-white'} />}
            </button>
          ))}
        </div>
      </div>
      <hr className="border-gray-200 mb-6" />
      <div className="mb-6">
        <h3 className="text-[16px] font-bold text-black mb-4">Size</h3>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <button key={size} onClick={() => setSelectedSize(selectedSize === size ? '' : size)} className={`px-4 py-1.5 rounded-full text-[12px] font-medium ${selectedSize === size ? 'bg-black text-white' : 'bg-[#f0f0f0] text-gray-600'}`}>
              {size}
            </button>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />
      <main className="w-full max-w-[1280px] mx-auto px-4 lg:px-8 py-6">
        <div className="text-[13px] text-gray-500 flex items-center space-x-2 mb-6">
          <Link to="/home" className="hover:text-black">Home</Link><span>›</span><span className="text-black font-medium">Casual</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="hidden lg:block w-[280px] shrink-0 border border-gray-200 rounded-[20px] p-6 h-fit">
            <div className="flex justify-between items-center pb-4 border-b border-gray-200 mb-4">
              <h2 className="text-[18px] font-bold text-black">Filters</h2>
              <SlidersHorizontal size={18} className="text-gray-400" />
            </div>
            {filterContent}
            <button onClick={() => setIsFilterOpen(false)} className="w-full bg-[#7ac143] text-white font-bold py-3 rounded-full hover:bg-[#68a837]">Apply Filter</button>
          </aside>

          <div className="flex-1">
            <div className="flex justify-between items-center mb-6 lg:hidden">
              <h1 className="text-[24px] font-bold text-black">Casual</h1>
              <div className="flex items-center gap-3">
                <span className="text-[13px] text-gray-500">Showing 1-{filteredProducts.length} of {filteredProducts.length}</span>
                <button onClick={() => setIsFilterOpen(true)} className="w-9 h-9 rounded-full bg-[#f0f0f0] flex items-center justify-center">
                  <SlidersHorizontal size={16} />
                </button>
              </div>
            </div>

            <div className="hidden lg:flex justify-between items-center mb-6">
              <h1 className="text-[28px] md:text-[32px] font-bold text-black">Casual</h1>
              <span className="text-[14px] text-gray-500">Showing {filteredProducts.length} Products</span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 mb-4">No products match your filters.</p>
                <button onClick={() => { setSelectedCategory(''); setSelectedSize(''); setSelectedColor(''); setPriceRange(300); }} className="text-[#7ac143] font-bold">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8">
                {filteredProducts.map((product) => (
                  <Link to="/product" key={product.id} className="group cursor-pointer">
                    <div className="bg-[#f0eeed] rounded-[20px] overflow-hidden aspect-[3/4] mb-4 relative p-4">
                      <img src={product.image} alt={product.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform" />
                      <button onClick={(e) => { e.preventDefault(); toggleWishlist(product); }} className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                        <Heart size={16} className={isInWishlist(product.id) ? "fill-red-500 text-red-500" : "text-gray-500"} />
                      </button>
                    </div>
                    <h3 className="font-bold text-[15px] md:text-[18px] text-black mb-1 truncate">{product.name}</h3>
                    <div className="flex items-center space-x-1 mb-1">
                      <Star size={14} className="fill-[#ffc633] text-[#ffc633]" />
                      <span className="text-[12px] text-gray-500">{product.rating}/5</span>
                    </div>
                    <p className="text-[20px] font-bold text-black">${product.price}</p>
                  </Link>
                ))}
              </div>
            )}

            <div className="flex justify-between items-center border-t border-gray-200 pt-6 mt-10">
              <button className="flex items-center text-[14px] font-medium text-gray-500"><ChevronLeft size={16} className="mr-1" /> Previous</button>
              <div className="flex items-center space-x-1">
                <button className="w-8 h-8 rounded bg-gray-100 font-medium">1</button>
                <button className="w-8 h-8 rounded text-gray-500">2</button>
                <span className="px-2 text-gray-400">...</span>
                <button className="w-8 h-8 rounded text-gray-500">10</button>
              </div>
              <button className="flex items-center text-[14px] font-medium text-black">Next <ChevronRight size={16} className="ml-1" /></button>
            </div>
          </div>
        </div>
      </main>

      {isFilterOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsFilterOpen(false)}></div>
          <div className="bg-white w-full max-h-[90vh] rounded-t-[24px] overflow-y-auto p-6 relative z-10">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-[20px] font-bold text-black">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)} className="text-gray-500"><X size={24} /></button>
            </div>
            {filterContent}
            <button onClick={() => setIsFilterOpen(false)} className="w-full bg-[#7ac143] text-white font-bold py-3.5 rounded-full mt-4">Apply Filter</button>
          </div>
        </div>
      )}

      <Newsletter />
      <Footer />
    </div>
  );
};

export default Shop;