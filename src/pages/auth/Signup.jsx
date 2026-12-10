import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom'; // <-- Added this import

const Signup = () => {
  // State for Eye Toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // State for Form Inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // State for Errors and Success
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault(); 
    setError(''); 
    setSuccess(''); 

    if (!email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSuccess('Account created successfully!');
    console.log("Form Submitted:", { email, password });
    
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <main className="min-h-screen bg-[#e5e5e5] px-4 py-6 flex flex-col items-center">
      
      {/* Top Left Text */}
      <div className="w-full max-w-[1280px] mb-4">
        <p className="text-[14px] text-[#666666]">create account</p>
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
              className="h-auto w-[120px] object-contain mb-8" 
            />

            {/* Headings */}
            <h1 className="text-[28px] font-bold text-[#1a1a1a] leading-tight mb-2">
              Create an account
            </h1>
            <p className="text-[14px] text-[#666666] mb-8">
              Welcome to Afriva - Lets create your account
            </p>

            {/* Form Elements */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              
              {/* Email Input */}
              <div>
                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-1.5">Email</label>
                <input 
                  type="email" 
                  placeholder="Enter email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-[#7ac143] transition-colors"
                />
              </div>

              {/* Password Input */}
              <div>
                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-1.5">Password</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Enter password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-[#7ac143] transition-colors"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)} 
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />} 
                  </button>
                </div>
              </div>

              {/* Confirm Password Input */}
              <div>
                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-1.5">Confirm Password</label>
                <div className="relative">
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    placeholder="Enter password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:border-[#7ac143] transition-colors"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />} 
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 text-red-500 text-[13px] p-3 rounded-md border border-red-200 text-center">
                  {error}
                </div>
              )}

              {/* Success Message */}
              {success && (
                <div className="bg-green-50 text-green-600 text-[13px] p-3 rounded-md border border-green-200 text-center">
                  {success}
                </div>
              )}

              {/* Continue Button */}
              <button 
                type="submit" 
                className="w-full bg-[#7ac143] text-white font-bold rounded-md py-3 mt-2 hover:bg-[#68a837] transition-colors"
              >
                Continue
              </button>

              {/* Login Link - FIXED! */}
              <p className="text-center text-[13px] text-[#666666] mt-6">
                I already have an account? <Link to="/login" className="font-bold text-[#1a1a1a] hover:underline">Log in</Link>
              </p>

            </form>
          </div>
        </div>

        {/* RIGHT SIDE: Image */}
        <div className="hidden lg:block lg:w-1/2 p-4">
          <div className="w-full h-full rounded-[16px] overflow-hidden relative">
          <img 
              src="/images/handbags.webp.jpg" 
              alt="Handbags display" 
              className="w-full h-full object-cover"
            />
            
            {/* Carousel Dots */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-white opacity-50"></span>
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

export default Signup;