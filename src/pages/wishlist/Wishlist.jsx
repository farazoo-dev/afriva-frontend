import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, ShoppingBag } from 'lucide-react';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';
import { useShop } from '../../context/ShopContext';

const Wishlist = () => {
  const { wishlist, toggleWishlist } = useShop();

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />
      <main className="w-full max-w-[1280px] mx-auto px-4 lg:px-8 py-6 flex-1">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-[28px] md:text-[40px] font-black text-black">
            Wishlist <span className="text-[20px] md:text-[24px] text-gray-500 font-normal">({wishlist.length})</span>
          </h1>
        </div>

        {wishlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <ShoppingBag size={80} className="text-black mb-6" strokeWidth={1.5} />
            <h2 className="text-[24px] font-bold text-black mb-3">Your Wishlist is Empty!</h2>
            <p className="text-gray-500 mb-8">No favorites yet? Start exploring!</p>
            <Link to="/shop" className="bg-[#7ac143] text-white font-bold py-3.5 px-12 rounded-full">Shop Now →</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 mb-16">
            {wishlist.map((product) => (
              <div key={product.id} className="group relative">
                <div className="bg-[#f0eeed] rounded-[16px] md:rounded-[20px] overflow-hidden aspect-[3/4] mb-3 md:mb-4 relative p-4">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform" />
                  <button onClick={() => toggleWishlist(product)} className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Heart size={16} className="fill-red-500 text-red-500" />
                  </button>
                </div>
                <h3 className="font-bold text-[14px] md:text-[16px] text-black mb-1 truncate">{product.name}</h3>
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