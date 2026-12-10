import React from 'react';
import ProductCard from './ProductCard';

const TopSelling = () => {
  // Data for the Top Selling products using YOUR filenames
  const products = [
    { id: 1, name: "Vertical Striped Shirt", price: 212, originalPrice: 232, discount: 20, rating: 5, image: "/images/style-casual.png" },
    { id: 2, name: "Courage Graphic T-shirt", price: 145, rating: 4, image: "/images/style-formal.png" },
    { id: 3, name: "Loose Fit Bermuda Shorts", price: 80, rating: 3, image: "/images/style-party.png" },
    { id: 4, name: "Faded Skinny Jeans", price: 210, rating: 4.5, image: "/images/style-gym.png" }
  ];

  return (
    <section className="w-full py-16 px-6 lg:px-20 max-w-[1440px] mx-auto border-t border-gray-100">
      <h2 className="text-[32px] sm:text-[48px] font-black text-center text-[#1a1a1a] mb-12">
        TOP SELLING
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-8 mb-12">
        {products.map(product => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>

      <div className="flex justify-center">
        <button className="border border-gray-200 text-[#1a1a1a] font-medium py-3 px-12 rounded-full hover:bg-gray-50 transition-colors">
          View All
        </button>
      </div>
    </section>
  );
};

export default TopSelling;