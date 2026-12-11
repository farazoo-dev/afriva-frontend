import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, ShoppingBag } from 'lucide-react';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';

// USING THE EXACT IMAGES YOU MENTIONED
const INITIAL_WISHLIST = [
  { id: 1, name: "Vertical Striped Shirt", price: 212, rating: 5.0, image: "/images/style-casual.png" },
  { id: 2, name: "Courage Graphic T-shirt", price: 145, rating: 4.0, image: "/images/style-formal.png" },
  { id: 3, name: "Loose Fit Bermuda Shorts", price: 80, rating: 3.0, image: "/images/style-party.png" },
  { id: 4, name: "Faded Skinny Jeans", price: 210, rating: 4.5, image: "/images/style-gym.png" },
  { id: 5, name: "Vertical Striped Shirt", price: 212, rating: 5.0, image: "/images/style-casual.png" },
  { id: 6, name: "Courage Graphic T-shirt", price: 145, rating: 4.0, image: "/images/style-formal.png" },
];

const Wishlist = () => {
  // Start with an empty array to see the empty state immediately.
  // Change this to INITIAL_WISHLIST if you want to see the items again.
  const [wishlistItems, setWishlistItems] = useState(INITIAL_WISHLIST); 

  const removeItem = (id) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="w-full max-w-[1280px] mx-auto px-4 lg:px-8 py-6 flex-1">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-[28px] md:text-[40px] font-black text-black">
            Wishlist <span className="text-[20px] md:text-[24px] text-gray-500 font-normal">({wishlistItems.length})</span>
          </h1>
          {wishlistItems.length > 0 && (
            <button className="border border-gray-300 rounded-full px-4 py-2 md:px-6 md:py-3 text-[12px] md:text-[15px] font-medium hover:bg-gray-50 transition-colors">
              Move All To Bag
            </button>
          )}
        </div>

        {/* Conditional Rendering: Empty State vs Grid */}
        {wishlistItems.length === 0 ? (
          
          /* EMPTY STATE (Matching your second screenshot) */
          <div className="flex flex-col items-center justify-center py-20 text-center">
            {/* Large Black Bag Icon */}
            <div className="mb-6">
               <ShoppingBag size={80} className="text-black" strokeWidth={1.5} />
            </div>
            
            <h2 className="text-[24px] md:text-[28px] font-bold text-black mb-3">
              Your Wishlist is Empty!
            </h2>
            <p className="text-[14px] md:text-[16px] text-gray-500 mb-8 max-w-md">
              No favorites yet? Start exploring and find something you love! ✨<br/>
              Add some sparkle now! 🚀
            </p>
            
            <Link 
              to="/shop" 
              className="bg-[#7ac143] text-white font-bold py-3.5 px-12 rounded-full hover:bg-[#68a837] transition-colors flex items-center"
            >
              Shop Now <span className="ml-2">→</span>
            </Link>
          </div>

        ) : (
          
          /* PRODUCT GRID */
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 mb-16">
            {wishlistItems.map((product) => (
              <div key={product.id} className="group relative">
                
                {/* Image Container */}
                <div className="bg-[#f0eeed] rounded-[16px] md:rounded-[20px] overflow-hidden aspect-[3/4] mb-3 md:mb-4 relative p-4">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" 
                  />
                  {/* Heart Button */}
                  <button 
                    onClick={() => removeItem(product.id)}
                    className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors"
                  >
                    <Heart size={16} className="fill-red-500 text-red-500" />
                  </button>
                </div>

                {/* Details */}
                <h3 className="font-bold text-[14px] md:text-[16px] text-black mb-1 truncate">{product.name}</h3>
                <div className="flex items-center space-x-1 mb-1">
                  {[0, 1, 2, 3, 4].map((i) => {
                    const fill = Math.max(0, Math.min(1, product.rating - i));
                    return (
                      <span key={i} className="relative inline-block w-[12px] h-[12px] md:w-[14px] md:h-[14px]">
                        <Star size={12} className="absolute inset-0 fill-gray-200 text-gray-200 md:hidden" />
                        <Star size={14} className="absolute inset-0 fill-gray-200 text-gray-200 hidden md:block" />
                        <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                          <Star size={12} className="fill-[#ffc633] text-[#ffc633] md:hidden" />
                          <Star size={14} className="fill-[#ffc633] text-[#ffc633] hidden md:block" />
                        </span>
                      </span>
                    );
                  })}
                  <span className="text-[11px] md:text-[12px] text-gray-500 ml-1">{product.rating}/5</span>
                </div>
                <p className="text-[18px] md:text-[20px] font-bold text-black">${product.price}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default Wishlist;