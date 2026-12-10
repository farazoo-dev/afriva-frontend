import React, { useState, useRef } from 'react';

const ProfileDetails = () => {
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  // Handle image selection and preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImagePreview(imageUrl);
    }
  };

  const handleComplete = (e) => {
    e.preventDefault();
    if (!username || !phone) {
      alert("Please fill in all fields.");
      return;
    }
    alert(`Profile Setup Complete!\nUsername: ${username}\nPhone: ${phone}`);
    // Here you would normally send this data to your backend
  };

  return (
    <main className="min-h-screen bg-[#e5e5e5] px-4 py-6 flex flex-col items-center">
      
      {/* Top Left Text */}
      <div className="w-full max-w-[1280px] mb-4">
        <p className="text-[14px] text-[#666666]">Setup Profile</p>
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
              Setup your profile
            </h1>
            <p className="text-[14px] text-[#666666] mb-8">
              Fill in the details to complete your profile.
            </p>

            {/* Profile Image Uploader */}
            <div className="flex justify-center mb-8 relative">
              <div className="relative w-[100px] h-[100px]">
                {/* Image Container */}
                <div className="w-full h-full rounded-full overflow-hidden bg-[#e0f2fe] flex items-center justify-center border-2 border-white shadow-sm">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    // Your saved image goes here!
                    <img 
                      src="/images/avatar-girl.webp.png" 
                      alt="Default Avatar" 
                      className="w-full h-full object-cover" 
                    />
                  )}
                </div>
                
                {/* Upload Button (Green Plus) */}
                <button 
                  type="button"
                  onClick={() => fileInputRef.current.click()}
                  className="absolute bottom-0 right-0 bg-[#7ac143] text-white rounded-full w-7 h-7 flex items-center justify-center border-2 border-white hover:bg-[#68a837] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4"></path></svg>
                </button>
                
                {/* Hidden File Input */}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageChange} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={handleComplete}>
              
              {/* Username */}
              <div>
                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-1.5">User name</label>
                <input 
                  type="text" 
                  placeholder="Enter brand name" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#7ac143] transition-colors"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-1.5">Phone number</label>
                <input 
                  type="tel" 
                  placeholder="Enter number" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#7ac143] transition-colors"
                />
              </div>

              {/* Complete Button */}
              <button 
                type="submit" 
                className="w-full bg-[#7ac143] text-white font-bold rounded-md py-3 mt-4 hover:bg-[#68a837] transition-colors"
              >
                Complete
              </button>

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
            
            {/* Carousel Dots (Updated to match screenshot) */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-white opacity-50"></span>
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

export default ProfileDetails;