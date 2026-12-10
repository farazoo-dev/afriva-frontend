import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const EmailVerify = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '']);

  // Handle typing in the boxes and auto-jumping to the next one
  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false; // Only allow numbers

    setCode([...code.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus on next input box
    if (element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length < 4) {
      alert("Please enter all 4 digits.");
      return;
    }
    
    alert(`Verifying code: ${fullCode}`);
    navigate('/login'); 
  };

  return (
    <main className="min-h-screen bg-[#e5e5e5] px-4 py-6 flex flex-col items-center">
      
      {/* Top Left Text */}
      <div className="w-full max-w-[1280px] mb-4">
        <p className="text-[14px] text-[#666666]">Email verify</p>
      </div>

      {/* Main White Box */}
      <section className="w-full max-w-[1280px] bg-white rounded-[24px] overflow-hidden shadow-xl flex flex-col lg:flex-row min-h-[700px]">
        
        {/* LEFT SIDE: Form */}
        <div className="flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
          <div className="w-full max-w-[400px] mx-auto">
            
            {/* Logo */}
            <img 
              src="/images/afriva-logo.webp" 
              alt="Afriva Logo" 
              className="h-auto w-[100px] object-contain mb-8" 
            />

            {/* Headings */}
            <h1 className="text-[28px] font-bold text-[#1a1a1a] leading-tight mb-2">
              Check your mail box
            </h1>
            <p className="text-[14px] text-[#666666] mb-8">
              Verify codes delivered to your inbox.
            </p>

            <hr className="border-gray-200 mb-6" />

            <p className="text-[13px] text-[#666666] mb-6">
              We sent a verification codes to <br />
              <span className="font-semibold text-[#1a1a1a]">olivia@proadvisar.com</span>
            </p>

            {/* Form */}
            <form onSubmit={handleVerify}>
              
              {/* 4 Digit Code Inputs */}
              <div className="flex gap-4 mb-6">
                {code.map((data, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    value={data}
                    onChange={(e) => handleChange(e.target, index)}
                    onFocus={(e) => e.target.select()}
                    className="w-[60px] h-[60px] text-center text-[24px] text-[#1a1a1a] border border-gray-200 rounded-full focus:outline-none focus:border-[#7ac143] focus:ring-1 focus:ring-[#7ac143] transition-colors"
                  />
                ))}
              </div>

              {/* Continue Button */}
              <button 
                type="submit" 
                className="w-full bg-[#7ac143] text-white font-bold rounded-md py-3 mb-6 hover:bg-[#68a837] transition-colors"
              >
                Continue
              </button>

              {/* Resend text */}
              <p className="text-center text-[11px] text-[#666666] mb-8">
                Didn't receive the email? <a href="#" className="font-semibold text-[#1a1a1a] hover:underline">Click to resend</a>
              </p>

              {/* Back to log in link */}
              <div className="flex justify-center">
                <Link to="/login" className="flex items-center text-[13px] font-semibold text-[#1a1a1a] hover:text-[#7ac143] transition-colors">
                  <ArrowLeft size={16} className="mr-2" />
                  Back to log in
                </Link>
              </div>

            </form>
          </div>
        </div>

        {/* RIGHT SIDE: Image */}
        <div className="hidden lg:block lg:w-1/2 p-4">
          <div className="w-full h-full rounded-[16px] overflow-hidden relative">
            {/* USING CLOTHING RACK IMAGE HERE */}
            <img 
              src="/images/clothing-rack.webp" 
              alt="Clothes on hangers" 
              className="w-full h-full object-cover"
            />
            
            {/* Carousel Dots */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-white opacity-50"></span>
              <span className="w-2 h-2 rounded-full bg-white opacity-50"></span>
              <span className="w-2 h-2 rounded-full bg-white"></span>
            </div>
          </div>
        </div>

      </section>
    </main>
  );
};

export default EmailVerify;