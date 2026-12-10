import React from 'react';
import ProductCard from './ProductCard';

const NewArrivals = () => {
  // We will replace these image paths with your actual exported images later!
  const products = [
    { id: 1, name: "T-shirt with Tape Details", price: 120, rating: 4.5, image: "/images/tshirt-tape.webp.png" },
    { id: 2, name: "Skinny Fit Jeans", price: 240, originalPrice: 260, discount: 20, rating: 3.5, image: "/images/jeans-skinny.webp.png" },
    { id: 3, name: "Checkered Shirt", price: 180, rating: 4.5, image: "/images/shirt-checkered.webp.png" },
    { id: 4, name: "Sleeve Striped T-shirt", price: 130, originalPrice: 160, discount: 30, rating: 4.5, image: "/images/tshirt-striped.webp.png" }
  ];

  return (
    <section className="w-full py-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
      <h2 className="text-[32px] sm:text-[48px] font-black text-center text-[#1a1a1a] mb-12">
        NEW ARRIVALS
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

export default NewArrivals;