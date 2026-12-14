import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Tag, ArrowRight, Check } from 'lucide-react';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';

const Checkout = () => {
  const [promoCode, setPromoCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [saveAddress, setSaveAddress] = useState(true);
  const navigate = useNavigate();

  const subtotal = 565;
  const discount = 113;
  const deliveryFee = 15;
  const total = subtotal - discount + deliveryFee;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />
      <main className="w-full max-w-[1280px] mx-auto px-4 lg:px-8 py-6">
        <div className="text-[13px] text-gray-500 flex items-center space-x-2 mb-6">
          <Link to="/home" className="hover:text-black">Home</Link><span>›</span><Link to="/cart" className="hover:text-black">Cart</Link><span>›</span><span className="text-black font-medium">Checkout</span>
        </div>
        <h1 className="text-[32px] md:text-[40px] font-black text-black mb-8">Your cart</h1>

        <div className="flex flex-col lg:flex-row gap-8 mb-16">
          <div className="w-full lg:w-3/5 flex flex-col space-y-5">
            <div><label className="block text-[14px] text-gray-500 mb-2">First Name*</label><input type="text" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" /></div>
            <div><label className="block text-[14px] text-gray-500 mb-2">Company Name</label><input type="text" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" /></div>
            <div><label className="block text-[14px] text-gray-500 mb-2">Street Address*</label><input type="text" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" /></div>
            <div><label className="block text-[14px] text-gray-500 mb-2">Apartment, floor, etc. (optional)</label><input type="text" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" /></div>
            <div><label className="block text-[14px] text-gray-500 mb-2">Town/City*</label><input type="text" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" /></div>
            <div><label className="block text-[14px] text-gray-500 mb-2">Phone Number*</label><input type="tel" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" /></div>
            <div><label className="block text-[14px] text-gray-500 mb-2">Email Address*</label><input type="email" className="w-full bg-[#f0f0f0] rounded-md p-3.5 text-[14px] outline-none focus:ring-1 focus:ring-gray-300" /></div>

            <div className="flex items-center space-x-3 mt-2 cursor-pointer" onClick={() => setSaveAddress(!saveAddress)}>
              <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${saveAddress ? 'bg-[#7ac143]' : 'bg-gray-300'}`}>
                {saveAddress && <Check size={14} className="text-white" strokeWidth={3} />}
              </div>
              <span className="text-[14px] text-black">Save Address to my profile</span>
            </div>
          </div>

          <div className="w-full lg:w-2/5 h-fit border border-gray-200 rounded-[20px] p-6">
            <h2 className="text-[20px] font-bold text-black mb-6">Order Summary</h2>
            <div className="space-y-3 mb-6 text-[15px]">
              <div className="flex justify-between text-gray-500"><span>Subtotal</span><span className="font-bold text-black">${subtotal}</span></div>
              <div className="flex justify-between text-gray-500"><span>Discount (-20%)</span><span className="font-bold text-red-500">-${discount}</span></div>
              <div className="flex justify-between text-gray-500"><span>Delivery Fee</span><span className="font-bold text-black">${deliveryFee}</span></div>
            </div>
            <hr className="border-gray-200 mb-6" />
            <div className="flex justify-between items-center mb-6">
              <span className="text-[16px] text-gray-500">Total</span>
              <span className="text-[24px] font-bold text-black">${total}</span>
            </div>

            <div className="flex space-x-3 mb-6">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Tag size={16} className="text-gray-400" /></div>
                <input type="text" placeholder="Add promo code" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} className="w-full bg-[#f0f0f0] rounded-full py-3 pl-10 pr-4 text-[14px] focus:outline-none" />
              </div>
              <button className="bg-black text-white px-6 py-3 rounded-full text-[14px] font-medium hover:bg-gray-800">Apply</button>
            </div>

            <div className="mb-8">
              <h3 className="text-[15px] font-bold text-black mb-4">Choose Payment Method</h3>
              <label className="flex items-center justify-between py-3 cursor-pointer" onClick={() => setPaymentMethod('bank')}>
                <div className="flex items-center space-x-3">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${paymentMethod === 'bank' ? 'border-black' : 'border-gray-300'}`}>
                    {paymentMethod === 'bank' && <div className="w-2.5 h-2.5 rounded-full bg-black"></div>}
                  </div>
                  <span className="text-[14px] text-black">Bank</span>
                </div>
                <div className="flex space-x-1.5 items-center">
                  <div className="bg-white border border-gray-200 rounded px-1.5 py-1 flex items-center justify-center h-7 w-10"><img src="/images/visa.png" alt="Visa" className="max-h-3.5 object-contain" /></div>
                  <div className="bg-white border border-gray-200 rounded px-1.5 py-1 flex items-center justify-center h-7 w-10"><img src="/images/mastercard.png" alt="Mastercard" className="max-h-3.5 object-contain" /></div>
                  <div className="bg-white border border-gray-200 rounded px-1.5 py-1 flex items-center justify-center h-7 w-10"><img src="/images/pp.png" alt="PayPal" className="max-h-3.5 object-contain" /></div>
                  <div className="bg-white border border-gray-200 rounded px-1.5 py-1 flex items-center justify-center h-7 w-10"><img src="/images/amex.png" alt="American Express" className="max-h-3.5 object-contain" /></div>
                </div>
              </label>
              <label className="flex items-center space-x-3 py-3 cursor-pointer" onClick={() => setPaymentMethod('cod')}>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${paymentMethod === 'cod' ? 'border-black' : 'border-gray-300'}`}>
                  {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 rounded-full bg-black"></div>}
                </div>
                <span className="text-[14px] text-black">Cash on delivery</span>
              </label>
            </div>

            <button onClick={() => { alert('Order placed!'); navigate('/home'); }} className="w-full bg-[#7ac143] text-white font-bold py-3.5 rounded-full hover:bg-[#68a837] flex justify-center items-center">
              Place Order <ArrowRight size={18} className="ml-2" />
            </button>
          </div>
        </div>
      </main>
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Checkout;