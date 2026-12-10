import React, { useState } from 'react';

const SetupProfile = () => {
  // State to manage the Countries Modal
  const [isCountryModalOpen, setIsCountryModalOpen] = useState(false);
  const [searchCountry, setSearchCountry] = useState('');

  // Dummy data for countries (You can expand this later)
  const countries = [
    { name: 'Nigeria', flag: '🇳🇬' },
    { name: 'Ghana', flag: '🇬🇭' },
    { name: 'Kenya', flag: '🇰🇪' },
    { name: 'South Africa', flag: '🇿🇦' },
    { name: 'Egypt', flag: '🇪🇬' },
    { name: 'Morocco', flag: '🇲🇦' },
    { name: 'United States', flag: '🇺🇸' },
    { name: 'United Kingdom', flag: '🇬🇧' },
  ];

  // Filter countries based on search input
  const filteredCountries = countries.filter(country => 
    country.name.toLowerCase().includes(searchCountry.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#e5e5e5] px-4 py-6 flex flex-col items-center relative">
      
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
              Verification
            </h1>
            <p className="text-[14px] text-[#666666] mb-8">
              Select your country and verify your identity to continue.
            </p>

            {/* Form */}
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              
              {/* Account Type */}
              <div>
                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-1.5">Account Type</label>
                <div className="relative">
                  <select className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm text-[#666] appearance-none focus:outline-none focus:border-[#7ac143] bg-white">
                    <option value="">Select Account Type</option>
                    <option value="individual">Individual</option>
                    <option value="business">Business</option>
                  </select>
                  {/* Custom Dropdown Arrow */}
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              {/* Your Country */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-[13px] font-bold text-[#1a1a1a]">Your Country</label>
                  <button 
                    type="button" 
                    onClick={() => setIsCountryModalOpen(true)}
                    className="text-[11px] text-[#7ac143] hover:underline"
                  >
                    View list of available countries &gt;
                  </button>
                </div>
                <div className="relative cursor-pointer" onClick={() => setIsCountryModalOpen(true)}>
                  <div className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm text-[#999] bg-white">
                    Select Country
                  </div>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              {/* Country ID */}
              <div>
                <label className="block text-[13px] font-bold text-[#1a1a1a] mb-1.5">Country ID</label>
                <input 
                  type="text" 
                  placeholder="Enter Country ID" 
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:border-[#7ac143] transition-colors"
                />
              </div>

              {/* Verify Button */}
              <button 
                type="submit" 
                className="w-full bg-[#7ac143] text-white font-bold rounded-md py-3 mt-4 hover:bg-[#68a837] transition-colors"
              >
                Verify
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
            
            {/* Carousel Dots */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-white opacity-50"></span>
              <span className="w-2 h-2 rounded-full bg-white opacity-50"></span>
              <span className="w-2 h-2 rounded-full bg-white"></span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* AVAILABLE COUNTRIES MODAL (POPUP)         */}
      {/* ========================================= */}
      {isCountryModalOpen && (
        <div className="fixed inset-0 bg-black/20 z-50 flex items-center justify-center lg:justify-start lg:pl-32">
          <div className="bg-white w-[320px] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 border-b border-gray-100">
              <h3 className="text-[14px] font-bold text-[#1a1a1a]">Available Countries</h3>
              <button 
                onClick={() => setIsCountryModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            {/* Search Bar */}
            <div className="p-3 border-b border-gray-100">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </div>
                <input 
                  type="text" 
                  placeholder="Search Country" 
                  value={searchCountry}
                  onChange={(e) => setSearchCountry(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-md py-2 pl-9 pr-3 text-[12px] focus:outline-none focus:border-[#7ac143]"
                />
              </div>
            </div>

            {/* Country List */}
            <div className="overflow-y-auto flex-1 p-2">
              {filteredCountries.length > 0 ? (
                filteredCountries.map((country, index) => (
                  <button 
                    key={index}
                    onClick={() => {
                      alert(`Selected: ${country.name}`);
                      setIsCountryModalOpen(false);
                    }}
                    className="w-full flex items-center px-3 py-2.5 hover:bg-gray-50 rounded-md transition-colors text-left"
                  >
                    <span className="text-[18px] mr-3">{country.flag}</span>
                    <span className="text-[13px] text-[#1a1a1a]">{country.name}</span>
                  </button>
                ))
              ) : (
                <p className="text-center text-[13px] text-gray-500 mt-4">No countries found.</p>
              )}
            </div>

          </div>
        </div>
      )}

    </main>
  );
};

export default SetupProfile;