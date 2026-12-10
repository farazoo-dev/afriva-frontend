import React from 'react';
import { Star } from 'lucide-react';

const ProductCard = ({ image, name, price, originalPrice, discount, rating }) => {
  return (
    <div className="flex flex-col group cursor-pointer">
      {/* Image Container */}
      <div className="w-full aspect-[4/5] bg-[#f0eeed] rounded-[20px] overflow-hidden mb-4 relative flex items-center justify-center p-4">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <h3 className="text-[16px] font-bold text-[#1a1a1a] mb-1">{name}</h3>
      
      {/* Rating */}
      <div className="flex items-center space-x-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={14} 
            className={i < Math.floor(rating) ? "fill-[#ffc633] text-[#ffc633]" : "fill-gray-200 text-gray-200"} 
          />
        ))}
        <span className="text-[12px] text-gray-500 ml-1">{rating}/5</span>
      </div>

      {/* Price */}
      <div className="flex items-center space-x-2">
        <span className="text-[20px] font-bold text-[#1a1a1a]">${price}</span>
        {originalPrice && (
          <>
            <span className="text-[20px] font-bold text-gray-400 line-through">${originalPrice}</span>
            <span className="bg-[#ffe5e5] text-[#ff3333] text-[12px] font-medium px-2 py-0.5 rounded-full">
              -{discount}%
            </span>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductCard;