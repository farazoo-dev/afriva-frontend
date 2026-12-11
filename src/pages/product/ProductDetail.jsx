import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Minus, Plus, Heart, ChevronDown, MoreHorizontal } from 'lucide-react';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';
import ProductCard from '../../components/home/ProductCard';

/* ------------------------------------------------------------------
   IMAGES: change the paths here only.
------------------------------------------------------------------- */
const IMAGES = {
  gallery: [
    '/images/product-olive-front.png',
    '/images/product-olive-back.png',
    '/images/product-olive-model.png',
  ],
  brandLogo: '/images/brand-logo.png',
  reviewPhotos: [
    '/images/review-1.jpg',
    '/images/review-2.jpg',
    '/images/review-3.jpg',
  ],
};

const COLORS = [
  { id: 'olive', hex: '#4f4a2e' },
  { id: 'green', hex: '#2f5249' },
  { id: 'navy', hex: '#2f3253' },
];

const SIZES = ['Small', 'Medium', 'Large', 'X-Large'];

const REVIEWS = [
  { id: 1, name: 'Samantha D.', rating: 4.5, date: 'August 14, 2023', text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt." },
  { id: 2, name: 'Alex M.', rating: 4, date: 'August 15, 2023', text: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.", photos: IMAGES.reviewPhotos },
  { id: 3, name: 'Ethan R.', rating: 3.5, date: 'August 16, 2023', text: "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt." },
  { id: 4, name: 'Liam K.', rating: 4, date: 'August 18, 2023', text: "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion." },
  { id: 5, name: 'Liam K.', rating: 4, date: 'August 18, 2023', text: "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion." },
  { id: 6, name: 'Olivia P.', rating: 5, date: 'August 20, 2023', text: 'Great quality and the print has not faded after several washes. Delivery was quick too. Highly recommended!' },
  { id: 7, name: 'Noah B.', rating: 4.5, date: 'August 22, 2023', text: 'Fits exactly as described. The olive colour looks even better in person.' },
];

const RELATED = [
  { id: 1, name: 'Polo with Contrast Trims', price: 212, rating: 4.0, image: '/images/related-polo-blue.png' },
  { id: 2, name: 'Gradient Graphic T-shirt', price: 145, rating: 3.5, image: '/images/related-gradient-tee.png' },
  { id: 3, name: 'Polo with Tipping Details', price: 180, rating: 4.5, image: '/images/related-polo-maroon.png' },
  { id: 4, name: 'Black Striped T-shirt', price: 120, rating: 5.0, image: '/images/related-black-striped.png' },
];

const Stars = ({ rating, size = 16 }) => (
  <div className="flex items-center gap-1">
    {[0, 1, 2, 3, 4].map((i) => {
      const fill = Math.max(0, Math.min(1, rating - i));
      return (
        <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
          <Star size={size} className="absolute inset-0 fill-gray-200 text-gray-200" />
          <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
            <Star size={size} className="fill-[#ffc633] text-[#ffc633]" />
          </span>
        </span>
      );
    })}
  </div>
);

const ReviewCard = ({ review }) => (
  <div className="border border-gray-200 rounded-[20px] p-5 md:p-6 bg-white w-full">
    <div className="flex items-start justify-between mb-3">
      <Stars rating={review.rating} size={20} />
      {review.photos && (
        <button type="button" className="text-gray-400 hover:text-black" aria-label="More options">
          <MoreHorizontal size={20} />
        </button>
      )}
    </div>
    <h4 className="font-bold text-[16px] md:text-[18px] text-[#1a1a1a] mb-2">{review.name}</h4>
    <p className="text-[14px] text-gray-500 leading-relaxed">"{review.text}"</p>
    {review.photos && (
      <div className="flex gap-3 mt-4">
        {review.photos.map((src, i) => (
          <img key={i} src={src} alt={`Review ${i}`} className="w-[60px] h-[60px] md:w-[70px] md:h-[70px] rounded-lg object-cover bg-[#f0eeed]" />
        ))}
      </div>
    )}
    <p className="text-[13px] md:text-[14px] text-gray-500 mt-6">Posted on {review.date}</p>
  </div>
);

const ProductDetail = () => {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('olive');
  const [selectedSize, setSelectedSize] = useState('Large');
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(true);
  const [sortBy, setSortBy] = useState('Latest');
  const [visibleReviews, setVisibleReviews] = useState(3); // Show 3 on mobile
  const [activeTab, setActiveTab] = useState('reviews'); // Default to reviews for this screenshot

  const shownReviews = REVIEWS.slice(0, visibleReviews);
  const leftColumn = shownReviews.filter((_, i) => i % 2 === 0);
  const rightColumn = shownReviews.filter((_, i) => i % 2 === 1);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="w-full max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Breadcrumb */}
        <div className="border-t border-gray-200 py-4 text-[13px] md:text-[14px] text-gray-500 flex items-center gap-2">
          <Link to="/home" className="hover:text-black">Home</Link>
          <span>›</span>
          <Link to="/home" className="hover:text-black">Shop</Link>
          <span>›</span>
          <Link to="/home" className="hover:text-black">Men</Link>
          <span>›</span>
          <span className="text-black">T-shirts</span>
        </div>

        {/* ===== Product section ===== */}
        <section className="flex flex-col lg:flex-row gap-8 lg:gap-10 mb-16">
          {/* Gallery */}
          <div className="w-full lg:w-[53%] flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-3 justify-center md:justify-start">
              {IMAGES.gallery.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`w-[88px] h-[96px] md:w-[110px] md:h-[120px] rounded-[16px] overflow-hidden bg-[#f0eeed] border-2 ${
                    activeImage === i ? 'border-black' : 'border-transparent'
                  }`}
                >
                  <img src={src} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <div className="relative flex-1 bg-[#f0eeed] rounded-[20px] overflow-hidden h-[380px] md:h-[500px]">
              <span className="absolute top-4 left-4 bg-[#7ac143] text-white text-[11px] font-bold px-3 py-1 rounded-full z-10">
                Top Seller
              </span>
              <img
                src={IMAGES.gallery[activeImage]}
                alt="One Life Graphic T-shirt"
                className="w-full h-full object-contain p-8"
              />
            </div>
          </div>

          {/* Info */}
          <div className="w-full lg:flex-1 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-[26px] md:text-[38px] font-bold text-[#1a1a1a] leading-tight">
                    One Life Graphic T-shirt
                  </h1>
                  <button
                    type="button"
                    onClick={() => setLiked(!liked)}
                    className="w-9 h-9 shrink-0 rounded-full bg-[#ffe5e5] flex items-center justify-center"
                  >
                    <Heart size={18} className={liked ? 'fill-red-500 text-red-500' : 'text-red-500'} />
                  </button>
                </div>

                <div className="flex items-center gap-3 mt-2">
                  <Stars rating={4.5} size={20} />
                  <span className="text-[14px] text-[#1a1a1a]">4.5/5</span>
                </div>

                <p className="text-[24px] md:text-[28px] font-bold text-[#1a1a1a] mt-3">$260</p>
              </div>

              <img
                src={IMAGES.brandLogo}
                alt="Zara"
                className="block h-8 md:h-12 mt-2 md:mt-10 object-contain" 
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
            /> 
            </div>

            <p className="text-[14px] md:text-[15px] text-gray-500 leading-relaxed mt-3 pb-5 border-b border-gray-200">
              This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.
            </p>

            {/* Colors */}
            <div className="py-5 border-b border-gray-200">
              <p className="text-[14px] md:text-[15px] text-gray-500 mb-3">Select Colors</p>
              <div className="flex gap-3">
                {COLORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedColor(c.id)}
                    style={{ backgroundColor: c.hex }}
                    className={`w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center ${
                      selectedColor === c.id ? 'ring-1 ring-offset-2 ring-gray-300' : ''
                    }`}
                  >
                    {selectedColor === c.id && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="py-5 border-b border-gray-200">
              <p className="text-[14px] md:text-[15px] text-gray-500 mb-3">Choose Size</p>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 md:px-6 py-2 md:py-2.5 rounded-full text-[13px] md:text-[15px] transition-colors ${
                      selectedSize === size
                        ? 'bg-[#8b0000] text-white'
                        : 'bg-[#f0f0f0] text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to cart */}
            <div className="pt-5 flex items-center gap-3 md:gap-4">
              <div className="flex items-center justify-between bg-[#f0f0f0] rounded-full px-4 md:px-5 py-2.5 md:py-3 w-[120px] md:w-[140px]">
                <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease">
                  <Minus size={16} />
                </button>
                <span className="text-[14px] md:text-[15px] font-medium">{quantity}</span>
                <button type="button" onClick={() => setQuantity(quantity + 1)} aria-label="Increase">
                  <Plus size={16} />
                </button>
              </div>

              <button
                type="button"
                className="flex-1 bg-[#7ac143] text-white font-bold py-2.5 md:py-3.5 rounded-full hover:bg-[#68a837] transition-colors text-[14px] md:text-[15px]"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </section>

        {/* ===== TABS SECTION ===== */}
        <section className="mb-16">
          {/* Tab Headers - Adjusted for mobile horizontal scroll */}
          <div className="flex border-b border-gray-200 w-full overflow-x-auto whitespace-nowrap scrollbar-hide">
            <button 
              onClick={() => setActiveTab('product-details')} 
              className={`flex-1 min-w-[120px] pb-4 text-[14px] md:text-[16px] font-medium text-center ${activeTab === 'product-details' ? 'text-black border-b-2 border-black' : 'text-gray-500 hover:text-black'}`}
            >
              Product Details
            </button>
            <button 
              onClick={() => setActiveTab('reviews')} 
              className={`flex-1 min-w-[120px] pb-4 text-[14px] md:text-[16px] font-medium text-center ${activeTab === 'reviews' ? 'text-black border-b-2 border-black' : 'text-gray-500 hover:text-black'}`}
            >
              Rating & Reviews
            </button>
            <button 
              onClick={() => setActiveTab('return-policy')} 
              className={`flex-1 min-w-[120px] pb-4 text-[14px] md:text-[16px] font-medium text-center ${activeTab === 'return-policy' ? 'text-black border-b-2 border-black' : 'text-gray-500 hover:text-black'}`}
            >
              Return Policy
            </button>
          </div>

          {/* Tab Content */}
          <div className="pt-6 md:pt-8">
            
            {activeTab === 'product-details' && (
              <div className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                <p>This graphic t-shirt is made from 100% organic cotton, ensuring breathability and comfort all day long. The print is eco-friendly and will not fade after washing.</p>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <h3 className="text-[20px] md:text-[22px] font-bold text-[#1a1a1a]">
                    All Reviews <span className="text-gray-400 text-[13px] md:text-[14px] font-normal">(451)</span>
                  </h3>

                  <div className="flex items-center gap-2 md:gap-3">
                    <button type="button" className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-[#f0f0f0] flex items-center justify-center hover:bg-gray-200">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" />
                      </svg>
                    </button>

                    <div className="relative">
                      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="appearance-none bg-[#f0f0f0] rounded-full pl-4 pr-8 py-2.5 md:pl-5 md:pr-10 md:py-3 text-[13px] md:text-[15px] outline-none cursor-pointer">
                        <option>Latest</option>
                        <option>Highest Rating</option>
                        <option>Lowest Rating</option>
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>

                    <Link to="/write-review" className="bg-black text-white text-[13px] md:text-[15px] font-medium px-4 md:px-6 py-2.5 md:py-3 rounded-full hover:bg-gray-800 transition-colors">
                      Write a Review
                    </Link>
                  </div>
                </div>

                {/* Mobile view: 1 column. Desktop: 2 columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 items-start">
                  <div className="flex flex-col gap-4 md:gap-5">
                    {leftColumn.map((r) => (
                      <ReviewCard key={r.id} review={r} />
                    ))}
                  </div>
                  <div className="flex flex-col gap-4 md:gap-5">
                    {rightColumn.map((r) => (
                      <ReviewCard key={r.id} review={r} />
                    ))}
                  </div>
                </div>

                {visibleReviews < REVIEWS.length && (
                  <div className="flex justify-center mt-8 md:mt-10">
                    <button type="button" onClick={() => setVisibleReviews(REVIEWS.length)} className="border border-gray-200 rounded-full px-8 md:px-12 py-2.5 md:py-3 text-[14px] md:text-[15px] hover:bg-gray-50 transition-colors">
                      Load More Reviews
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'return-policy' && (
              <div className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed">
                <p className="mb-6">
                  The One Life Graphic T-shirt is not just an article of clothing; it's a powerful expression of your personal ethos and lifestyle. Made from high-quality, 100% breathable cotton, this t-shirt guarantees unmatched comfort and durability, making it ideal for any occasion—be it a casual outing with friends, a day at the park, or a cozy evening at home. The fabric is designed to keep you feeling fresh and relaxed, allowing you to move freely without any constraints. The thoughtful design and craftsmanship ensure that the shirt maintains its shape and vibrancy wash after wash, so you can wear it time and time again.
                </p>
                <p className="mb-6">
                  The centerpiece of the One Life Graphic T-shirt is its captivating graphic, which symbolizes the idea of living life to the fullest. This striking artwork is not just visually appealing; it conveys a profound message that resonates with those who dare to dream big and embrace life's challenges. Each element of the design is meticulously crafted to inspire conversations and ignite motivation. Whether you're wearing it during a casual hangout or at a fitness event, the shirt serves as a reminder to seize every opportunity and live authentically.
                </p>
                <p className="mb-6">
                  Versatility is key, and the One Life Graphic T-shirt adapts effortlessly to various styles. Pair it with your favorite jeans for a classic look, or team it up with joggers for a more athletic vibe. You can even layer it under a stylish jacket for a chic, urban outfit. This t-shirt transcends the boundaries of gender and age, making it a great choice for anyone who believes in the power of living with intention and purpose.
                </p>
                <p className="mb-6">
                  Not only does this t-shirt serve as a wardrobe staple, but it also embodies a lifestyle choice—one that encourages you to embrace your uniqueness and express your individuality. Each time you wear the One Life Graphic T-shirt, you're not just making a fashion statement; you're sharing a philosophy that celebrates the journey of life. Make it a part of your collection and let it remind you and those around you that every moment counts, and it's up to you to make the most of it.
                </p>
              </div>
            )}

          </div>
        </section>

        {/* ===== You might also like ===== */}
        <section className="mb-16">
          <h2 className="text-[28px] md:text-[44px] font-black text-center text-[#1a1a1a] mb-8 md:mb-10">
            You might also like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {RELATED.map((p) => (
              <Link key={p.id} to="/product">
                <ProductCard {...p} />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default ProductDetail;