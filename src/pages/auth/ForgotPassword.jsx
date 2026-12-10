import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, CheckCircle, ArrowLeft, Key } from 'lucide-react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate(); // Added this

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter your email address.");
      return;
    }
    // Navigate to Step 2 instead of alerting
    navigate('/check-email');
  };

  return (
    <main className="min-h-screen bg-[#e5e5e5] px-4 py-6 flex flex-col items-center">
      <div className="w-full max-w-[1280px] mb-4">
        <p className="text-[14px] text-[#666666]">Forgot password (Step1)</p>
      </div>

      <section className="w-full max-w-[1280px] bg-white rounded-[24px] overflow-hidden shadow-xl flex flex-col lg:flex-row min-h-[700px]">
        
        {/* LEFT SIDE: Sidebar Steps */}
        <div className="hidden lg:flex lg:w-[300px] bg-[#f9fafb] p-10 flex-col border-r border-gray-100">
          <img src="/images/afriva-logo.webp" alt="Afriva Logo" className="h-auto w-[100px] object-contain mb-12" />

          <div className="flex flex-col space-y-8 relative">
            {/* Step 1 (Active) */}
            <div className="flex items-start relative z-10">
              <div className="w-8 h-8 rounded-full bg-white border border-[#7ac143] flex items-center justify-center text-[#7ac143] mr-4 shrink-0 shadow-sm">
                <User size={16} />
              </div>
              <div>
                <h3 className="text-[13px] font-bold text-[#1a1a1a]">Your details</h3>
                <p className="text-[11px] text-[#666666] mt-1">Please provide your name and email.</p>
              </div>
            </div>

            {/* Step 2 (Inactive) */}
            <div className="flex items-start relative z-10 opacity-60">
              <div className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-400 mr-4 shrink-0">
                <Mail size={16} />
              </div>
              <div>
                <h3 className="text-[13px] font-bold text-[#666666]">Check your email</h3>
                <p className="text-[11px] text-[#999999] mt-1">Please check your email to get reset link.</p>
              </div>
            </div>

            {/* Step 3 (Inactive) */}
            <div className="flex items-start relative z-10 opacity-60">
              <div className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-400 mr-4 shrink-0">
                <Lock size={16} />
              </div>
              <div>
                <h3 className="text-[13px] font-bold text-[#666666]">Choose a password</h3>
                <p className="text-[11px] text-[#999999] mt-1">Choose a secure password.</p>
              </div>
            </div>

            {/* Step 4 (Inactive) */}
            <div className="flex items-start relative z-10 opacity-60">
              <div className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-400 mr-4 shrink-0">
                <CheckCircle size={16} />
              </div>
              <div>
                <h3 className="text-[13px] font-bold text-[#666666]">Successfully</h3>
                <p className="text-[11px] text-[#999999] mt-1">Go back to log in into your account.</p>
              </div>
            </div>

            <div className="absolute left-[15px] top-8 bottom-8 w-[2px] bg-gray-200 -z-0"></div>
          </div>
        </div>

        {/* RIGHT SIDE: Main Form */}
        <div className="flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-center items-center relative">
          <div className="w-full max-w-[400px] flex flex-col items-center">
            
            <div className="relative w-48 h-48 flex items-center justify-center mb-6">
              <div className="absolute inset-0 rounded-full border border-gray-100"></div>
              <div className="absolute inset-4 rounded-full border border-gray-100"></div>
              <div className="absolute inset-8 rounded-full border border-gray-100"></div>
              <div className="absolute inset-12 rounded-full border border-gray-100"></div>
              <div className="w-12 h-12 bg-[#f9fafb] rounded-full flex items-center justify-center border border-gray-200 z-10">
                <Key size={20} className="text-[#666666]" />
              </div>
            </div>

            <h1 className="text-[28px] font-bold text-[#1a1a1a] leading-tight mb-2 text-center">
              Forgot password?
            </h1>
            <p className="text-[14px] text-[#666666] mb-10 text-center">
              No worries, we'll send you reset instructions.
            </p>

            <form className="w-full space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-1.5">Email</label>
                <input 
                  type="email" 
                  placeholder="Enter email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#7ac143] transition-colors"
                />
              </div>
              <button type="submit" className="w-full bg-[#7ac143] text-white font-bold rounded-md py-3 mt-2 hover:bg-[#68a837] transition-colors">
                Reset password
              </button>
            </form>

            <div className="w-full flex justify-center mt-8">
              <Link to="/login" className="flex items-center text-[13px] font-bold text-[#1a1a1a] hover:text-[#7ac143] transition-colors">
                <ArrowLeft size={16} className="mr-2" />
                Back to log in
              </Link>
            </div>

            <div className="flex justify-center space-x-2 mt-16">
              <span className="w-2 h-2 rounded-full bg-[#7ac143]"></span>
              <span className="w-2 h-2 rounded-full bg-gray-200"></span>
              <span className="w-2 h-2 rounded-full bg-gray-200"></span>
              <span className="w-2 h-2 rounded-full bg-gray-200"></span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ForgotPassword;