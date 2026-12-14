import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full bg-[#f0f0f0] pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-1 flex flex-col space-y-4">
            <img src="/images/afriva-logo.webp" alt="Afriva" className="h-8 object-contain self-start" />
            <p className="text-[13px] text-gray-500 leading-relaxed max-w-[250px]">
              We have clothes that suits your style and which you're proud to wear. From women to men.
            </p>
            <div className="flex space-x-3 mt-2">
              <a href="#" className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-[#7ac143] hover:text-white transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-[#7ac143] hover:text-white transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-[#7ac143] hover:text-white transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" className="w-8 h-8 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-[#7ac143] hover:text-white transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-[#1a1a1a] mb-4 uppercase text-[12px] tracking-wider">Company</h4>
            <ul className="space-y-3 text-[13px] text-gray-500">
              <li><a href="#" className="hover:text-black">About</a></li>
              <li><a href="#" className="hover:text-black">Features</a></li>
              <li><a href="#" className="hover:text-black">Works</a></li>
              <li><a href="#" className="hover:text-black">Career</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#1a1a1a] mb-4 uppercase text-[12px] tracking-wider">Help</h4>
            <ul className="space-y-3 text-[13px] text-gray-500">
              <li><Link to="/faqs" className="hover:text-black">Customer Support</Link></li>
              <li><a href="#" className="hover:text-black">Delivery Details</a></li>
              <li><Link to="/terms" className="hover:text-black">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="hover:text-black">Privacy Policy</Link></li>
              <li><Link to="/return-policy" className="hover:text-black">Return Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#1a1a1a] mb-4 uppercase text-[12px] tracking-wider">FAQ</h4>
            <ul className="space-y-3 text-[13px] text-gray-500">
              <li><Link to="/faqs" className="hover:text-black">FAQs</Link></li>
              <li><a href="#" className="hover:text-black">Manage Deliveries</a></li>
              <li><a href="#" className="hover:text-black">Orders</a></li>
              <li><a href="#" className="hover:text-black">Payments</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-[#1a1a1a] mb-4 uppercase text-[12px] tracking-wider">Resources</h4>
            <ul className="space-y-3 text-[13px] text-gray-500">
              <li><a href="#" className="hover:text-black">Free eBooks</a></li>
              <li><a href="#" className="hover:text-black">Development Tutorial</a></li>
              <li><a href="#" className="hover:text-black">How to - Blog</a></li>
              <li><a href="#" className="hover:text-black">YouTube Playlist</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-[12px] text-gray-500">
            Afriva © 2000-2023. All Rights Reserved.
          </p>
          
          <div className="flex space-x-3 items-center">
            <div className="bg-white border border-gray-200 rounded-lg px-2 py-1.5 flex items-center justify-center h-9 w-14">
              <img src="/images/visa.png" alt="Visa" className="max-h-4 object-contain" />
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-2 py-1.5 flex items-center justify-center h-9 w-14">
              <img src="/images/mastercard.png" alt="Mastercard" className="max-h-4 object-contain" />
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-2 py-1.5 flex items-center justify-center h-9 w-14">
              <img src="/images/paypal.png" alt="PayPal" className="max-h-4 object-contain" />
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-2 py-1.5 flex items-center justify-center h-9 w-14">
              <img src="/images/applepay.png" alt="Apple Pay" className="max-h-4 object-contain" />
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-2 py-1.5 flex items-center justify-center h-9 w-14">
              <img src="/images/googlepay.png" alt="Google Pay" className="max-h-4 object-contain" />
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;