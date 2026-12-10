import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, CheckCircle, ArrowLeft, MailOpen, Eye, EyeOff } from 'lucide-react';

const ChoosePassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Basic validation checks for the UI
  const hasMinLength = password.length >= 8;
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!hasMinLength || !hasSpecialChar) {
      alert("Please ensure your password meets all requirements.");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    // Navigate to Step 4 (Success Page)
    navigate('/password-success');
  };

  return (
    <main className="min-h-screen bg-[#e5e5e5] px-4 py-6 flex flex-col items-center">
      <div className="w-full max-w-[1280px] mb-4">
        <p className="text-[14px] text-[#666666]">Forgot password (Step3) - After clicking link</p>
      </div>

      <section className="w-full max-w-[1280px] bg-white rounded-[24px] overflow-hidden shadow-xl flex flex-col lg:flex-row min-h-[700px]">
        
        {/* LEFT SIDE: Sidebar Steps */}
        <div className="hidden lg:flex lg:w-[300px] bg-[#f9fafb] p-10 flex-col border-r border-gray-100">
          <img src="/images/afriva-logo.webp" alt="Afriva Logo" className="h-auto w-[100px] object-contain mb-12" />

          <div className="flex flex-col space-y-8 relative">
            {/* Step 1 (Completed) */}
            <div className="flex items-start relative z-10 opacity-70">
              <div className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-400 mr-4 shrink-0">
                <User size={16} />
              </div>
              <div>
                <h3 className="text-[13px] font-bold text-[#666666]">Your details</h3>
                <p className="text-[11px] text-[#999999] mt-1">Please provide your name and email.</p>
              </div>
            </div>

            {/* Step 2 (Completed) */}
            <div className="flex items-start relative z-10 opacity-70">
              <div className="w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-400 mr-4 shrink-0">
                <Mail size={16} />
              </div>
              <div>
                <h3 className="text-[13px] font-bold text-[#666666]">Check your email</h3>
                <p className="text-[11px] text-[#999999] mt-1">Please check your email to get reset link.</p>
              </div>
            </div>

            {/* Step 3 (Active) */}
            <div className="flex items-start relative z-10">
              <div className="w-8 h-8 rounded-full bg-white border border-[#7ac143] flex items-center justify-center text-[#7ac143] mr-4 shrink-0 shadow-sm">
                <Lock size={16} />
              </div>
              <div>
                <h3 className="text-[13px] font-bold text-[#1a1a1a]">Choose a password</h3>
                <p className="text-[11px] text-[#666666] mt-1">Choose a secure password.</p>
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
            
            {/* Icon */}
            <div className="relative w-48 h-48 flex items-center justify-center mb-6">
              <div className="absolute inset-0 rounded-full border border-gray-100"></div>
              <div className="absolute inset-4 rounded-full border border-gray-100"></div>
              <div className="absolute inset-8 rounded-full border border-gray-100"></div>
              <div className="absolute inset-12 rounded-full border border-gray-100"></div>
              <div className="w-12 h-12 bg-[#f9fafb] rounded-full flex items-center justify-center border border-gray-200 z-10">
                <MailOpen size={20} className="text-[#666666]" />
              </div>
            </div>

            <h1 className="text-[28px] font-bold text-[#1a1a1a] leading-tight mb-2 text-center">
              Set new password
            </h1>
            <p className="text-[14px] text-[#666666] mb-8 text-center">
              Your new password must be different to previously used passwords.
            </p>

            <form className="w-full space-y-4" onSubmit={handleSubmit}>
              {/* Password */}
              <div>
                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#7ac143] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-1.5">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Enter password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#7ac143] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Validation Checklist */}
              <div className="space-y-2 mt-4 mb-6">
                <div className="flex items-center">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center mr-2 ${hasMinLength ? 'border-[#7ac143] bg-[#f2f8e9]' : 'border-gray-300'}`}>
                    {hasMinLength && <div className="w-2 h-2 rounded-full bg-[#7ac143]"></div>}
                  </div>
                  <span className={`text-[11px] ${hasMinLength ? 'text-[#1a1a1a]' : 'text-[#999999]'}`}>Must be at least 8 characters</span>
                </div>
                
                <div className="flex items-center">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center mr-2 ${hasSpecialChar ? 'border-[#7ac143] bg-[#f2f8e9]' : 'border-gray-300'}`}>
                    {hasSpecialChar && <div className="w-2 h-2 rounded-full bg-[#7ac143]"></div>}
                  </div>
                  <span className={`text-[11px] ${hasSpecialChar ? 'text-[#1a1a1a]' : 'text-[#999999]'}`}>Must contain one special character</span>
                </div>
              </div>

              <button type="submit" className="w-full bg-[#7ac143] text-white font-bold rounded-md py-3 hover:bg-[#68a837] transition-colors">
                Reset password
              </button>
            </form>

            <div className="w-full flex justify-center mt-8">
              <Link to="/login" className="flex items-center text-[13px] font-bold text-[#1a1a1a] hover:text-[#7ac143] transition-colors">
                <ArrowLeft size={16} className="mr-2" />
                Back to log in
              </Link>
            </div>

            {/* Pagination Dots (Step 3 Active) */}
            <div className="flex justify-center space-x-2 mt-16">
              <span className="w-2 h-2 rounded-full bg-gray-200"></span>
              <span className="w-2 h-2 rounded-full bg-gray-200"></span>
              <span className="w-2 h-2 rounded-full bg-[#7ac143]"></span>
              <span className="w-2 h-2 rounded-full bg-gray-200"></span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ChoosePassword;