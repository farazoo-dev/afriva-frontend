import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight, Tag } from 'lucide-react';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';

const INITIAL_CART = [
  { id: 1, name: "Gradient Graphic T-shirt", size: "Large", color: "White", price: 145, qty: 1, image: "/images/related-gradient-tee.png" },
  { id: 2, name: "Checkered Shirt", size: "Medium", color: "Red", price: 180, qty: 1, image: "/images/shirt-checkered.webp.png" },
  { id: 3, name: "Skinny Fit Jeans", size: "Large", color: "Blue", price: 240, qty: 1, image: "/images/jeans-skinny.webp.png" },
];

const Cart = () => {
  const [cartItems, setCartItems] = useState(INITIAL_CART);
  const [promoCode, setPromoCode] = useState('');

  // Handle Quantity
  const updateQty = (id, delta) => {
    setCartItems(cartItems.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  // Handle Delete
  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const discount = subtotal * 0.20; // 20% discount as per Figma
  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="w-full max-w-[1280px] mx-auto px-4 lg:px-8 py-6">
        
        {/* Breadcrumb */}
        <div className="text-[13px] text-gray-500 flex items-center space-x-2 mb-6">
          <Link to="/home" className="hover:text-black">Home</Link>
          <span>›</span>
          <span className="text-black font-medium">Cart</span>
        </div>

        {/* Page Title */}
        <h1 className="text-[32px] md:text-[40px] font-black text-black mb-8">Your cart</h1>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 mb-16">
          
          {/* ================= LEFT: CART ITEMS ================= */}
          <div className="w-full lg:w-3/5 border border-gray-200 rounded-[20px] p-4 md:p-6">
            {cartItems.length === 0 ? (
              <p className="text-center text-gray-500 py-10">Your cart is empty.</p>
            ) : (
              <div className="flex flex-col">
                {cartItems.map((item, index) => (
                  <React.Fragment key={item.id}>
                    <div className="flex gap-4 py-4 relative">
                      {/* Image */}
                      <div className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] bg-[#f0eeed] rounded-lg overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-contain p-2" />
                      </div>

                      {/* Details */}
                      <div className="flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex justify-between items-start pr-8">
                            <h3 className="font-bold text-[16px] md:text-[18px] text-black leading-tight">{item.name}</h3>
                            {/* Delete Button */}
                            <button 
                              onClick={() => removeItem(item.id)} 
                              className="absolute top-4 right-0 text-red-500 hover:text-red-700 p-1"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                          <p className="text-[13px] md:text-[14px] text-gray-500 mt-1">Size: <span className="text-black">{item.size}</span></p>
                          <p className="text-[13px] md:text-[14px] text-gray-500">Color: <span className="text-black">{item.color}</span></p>
                          
                          <p className="text-[20px] md:text-[24px] font-bold text-black mt-2">${item.price}</p>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex justify-end mt-4 md:mt-0 md:absolute md:bottom-4 md:right-0">
                          <div className="flex items-center bg-[#f0f0f0] rounded-full px-3 py-1.5 md:py-2 space-x-3 md:space-x-4">
                            <button onClick={() => updateQty(item.id, -1)} className="text-gray-600 hover:text-black"><Minus size={16} /></button>
                            <span className="text-[14px] font-medium">{item.qty}</span>
                            <button onClick={() => updateQty(item.id, 1)} className="text-gray-600 hover:text-black"><Plus size={16} /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Separator Line */}
                    {index !== cartItems.length - 1 && <hr className="border-gray-200 my-2" />}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>

          {/* ================= RIGHT: ORDER SUMMARY ================= */}
          <div className="w-full lg:w-2/5 h-fit border border-gray-200 rounded-[20px] p-6">
            <h2 className="text-[20px] font-bold text-black mb-6">Order Summary</h2>
            
            <div className="space-y-3 mb-6 text-[15px]">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span className="font-bold text-black">${subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Discount (-20%)</span>
                <span className="font-bold text-red-500">-${discount}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Delivery Fee</span>
                <span className="font-bold text-black">${deliveryFee}</span>
              </div>
            </div>

            <hr className="border-gray-200 mb-6" />

            <div className="flex justify-between items-center mb-6">
              <span className="text-[16px] text-gray-500">Total</span>
              <span className="text-[24px] font-bold text-black">${total}</span>
            </div>

            {/* Promo Code */}
            <div className="flex space-x-3 mb-6">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Tag size={16} className="text-gray-400" />
                </div>
                <input 
                  type="text" 
                  placeholder="Add promo code" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full bg-[#f0f0f0] rounded-full py-3 pl-10 pr-4 text-[14px] focus:outline-none"
                />
              </div>
              <button className="bg-black text-white px-6 py-3 rounded-full text-[14px] font-medium hover:bg-gray-800 transition-colors">
                Apply
              </button>
            </div>

            {/* Checkout Button */}
            <button className="w-full bg-[#7ac143] text-white font-bold py-3.5 rounded-full hover:bg-[#68a837] transition-colors flex justify-center items-center">
              Go to Checkout <ArrowRight size={18} className="ml-2" />
            </button>
          </div>

        </div>
      </main>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default Cart;