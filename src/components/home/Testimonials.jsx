import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Sarah M.",
      text: "I'm blown away by the quality and style of the clothes I received from Afriva. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
      rating: 5
    },
    {
      id: 2,
      name: "Alex K.",
      text: "Finding clothes that align with my personal style used to be a challenge until I discovered Afriva. The range of options they offer is truly remarkable.",
      rating: 5
    },
    {
      id: 3,
      name: "James L.",
      text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Afriva. The selection of clothes is not only diverse but also on-point.",
      rating: 5
    }
  ];

  return (
    <section className="w-full py-16 px-6 lg:px-20 max-w-[1440px] mx-auto border-t border-gray-100 mt-10">
      {/* Header with Arrows */}
      <div className="flex justify-between items-end mb-10">
        <h2 className="text-[32px] sm:text-[48px] font-black text-[#1a1a1a]">
          OUR HAPPY CUSTOMERS
        </h2>
        <div className="hidden sm:flex space-x-3">
          <button className="p-2 text-gray-400 hover:text-black transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button className="p-2 text-black hover:text-[#7ac143] transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>

      {/* Review Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {reviews.map((review) => (
          <div 
            key={review.id} 
            className="border border-gray-200 rounded-[20px] p-6 lg:p-8 flex flex-col justify-start hover:shadow-md transition-shadow bg-white"
          >
            {/* Stars */}
            <div className="flex space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={18} 
                  className={i < review.rating ? "fill-[#ffc633] text-[#ffc633]" : "fill-gray-200 text-gray-200"} 
                />
              ))}
            </div>

            {/* Name */}
            <div className="flex items-center mb-2">
              <h3 className="text-[18px] font-bold text-[#1a1a1a] mr-2">{review.name}</h3>
              <CheckCircle2 size={16} className="text-[#7ac143]" fill="#7ac143" color="white" />
            </div>

            {/* Text */}
            <p className="text-[14px] text-gray-500 leading-relaxed">
              "{review.text}"
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;