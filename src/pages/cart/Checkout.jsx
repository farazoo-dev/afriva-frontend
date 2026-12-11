import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tag, ArrowRight, Check } from 'lucide-react';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';

const Checkout = () => {
  const [promoCode, setPromoCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [saveAddress, setSaveAddress] = useState(true);

  // Hardcoded totals to match your Figma
  const subtotal = 565;
  const discount = 113;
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
          <Link to="/cart" className="hover:text-black">Cart</Link>
          <span>›</span>
          <span className="text-black font-medium">Checkout</span>
        </div>

        <h1 className="text-[32px] md:text-[40px] font-black text-black mb-8">Your cart</h1>

        <div className="flex flex-col lg:flex-row gap-8 mb-16">
          
          {/* ================= LEFT: SHIPPING FORM ================= */}
          <div className="w-full lg:w-3/5 flex flex-col space-y-5">
            <div>
              <label className="block text-[14px] text-gray-500 mb-2">First Name*</label>
              <input type="text" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" />
            </div>
            <div>
              <label className="block text-[14px] text-gray-500 mb-2">Company Name</label>
              <input type="text" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" />
            </div>
            <div>
              <label className="block text-[14px] text-gray-500 mb-2">Street Address*</label>
              <input type="text" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" />
            </div>
            <div>
              <label className="block text-[14px] text-gray-500 mb-2">Apartment, floor, etc. (optional)</label>
              <input type="text" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" />
            </div>
            <div>
              <label className="block text-[14px] text-gray-500 mb-2">Town/City*</label>
              <input type="text" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" />
            </div>
            <div>
              <label className="block text-[14px] text-gray-500 mb-2">Phone Number*</label>
              <input type="tel" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" />
            </div>
            <div>
              <label className="block text-[14px] text-gray-500 mb-2">Email Address*</label>
              <input type="email" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" />
            </div>
            
            {/* Save Address Checkbox */}
            <div className="flex items-center space-x-3 mt-2 cursor-pointer" onClick={() => setSaveAddress(!saveAddress)}>
              <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${saveAddress ? 'bg-[#7ac143]' : 'bg-gray-300'}`}>
                {saveAddress && <Check size={14} className="text-white" strokeWidth={3} />}
              </div>
              <span className="text-[14px] text-black">Save Address to my profile</span>
            </div>
          </div>

          {/* ================= RIGHT: ORDER SUMMARY & PAYMENT ================= */}
          <div className="w-full lg:w-2/5 flex flex-col gap-6">
            
            {/* Order Summary Box */}
            <div className="border border-gray-200 rounded-[20px] p-6">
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
              <div className="flex space-x-3">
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
            </div>

            {/* Payment Method Box (SEPARATE) */}
            <div className="border border-gray-200 rounded-[20px] p-6">
              <h3 className="text-[16px] font-bold text-black mb-4">Choose Payment Method</h3>
              
              <div className="flex flex-col space-y-2 mb-6">
                {/* Bank */}
                <label className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => setPaymentMethod('bank')}>
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'bank' ? 'border-black' : 'border-gray-300'}`}>
                      {paymentMethod === 'bank' && <div className="w-2 h-2 rounded-full bg-black"></div>}
                    </div>
                    <span className="text-[14px] text-black">Bank</span>
                  </div>
                  <div className="flex space-x-1 items-center">
                    <span className="text-[9px] font-bold text-red-600 border px-1 rounded bg-white">M-PESA</span>
                    <span className="text-[9px] font-bold text-blue-700 border px-1 rounded bg-white italic">VISA</span>
                    <span className="text-[9px] font-bold text-orange-500 border px-1 rounded bg-white">MC</span>
                    <span className="text-[9px] font-bold text-red-500 border px-1 rounded bg-white">Airtel</span>
                  </div>
                </label>

                {/* COD */}
                <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => setPaymentMethod('cod')}>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'cod' ? 'border-black' : 'border-gray-300'} mr-3`}>
                    {paymentMethod === 'cod' && <div className="w-2 h-2 rounded-full bg-black"></div>}
                  </div>
                  <span className="text-[14px] text-black">Cash on delivery</span>
                </label>
              </div>

              {/* Place Order Button */}
              <button className="w-full bg-[#7ac143] text-white font-bold py-3.5 rounded-full hover:bg-[#68a837] transition-colors flex justify-center items-center">
                Place Order <ArrowRight size={18} className="ml-2" />
              </button>
            </div>

          </div>
        </div>
      </main>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default Checkout;