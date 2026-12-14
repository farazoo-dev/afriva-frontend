import React from 'react';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';

const LegalLayout = ({ title, toc, updated, paragraphs }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar />

      <main className="w-full max-w-[1280px] mx-auto px-4 lg:px-8 py-6 flex-1">
        <h1 className="text-[32px] md:text-[42px] font-black text-black mb-8">{title}</h1>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-16">
          {/* LEFT: Table of Contents */}
          <aside className="w-full lg:w-[280px] shrink-0">
            <h2 className="text-[16px] font-bold text-black mb-4 uppercase tracking-wide">
              TABLE OF CONTENTS
            </h2>
            <div className="border-l border-gray-200 pl-4 flex flex-col space-y-3">
              {toc.map((item, idx) => (
                <button
                  key={idx}
                  className="text-left text-[14px] text-gray-600 hover:text-[#7ac143] transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </aside>

          {/* RIGHT: Lavender content card */}
          <div className="w-full lg:flex-1">
            <div className="bg-[#f6f4ff] rounded-[20px] p-6 lg:p-10">
              <p className="text-[14px] font-bold text-[#1a1a1a] mb-6">
                Last updated on: {updated}
              </p>
              <div className="space-y-6 text-[15px] text-gray-600 leading-relaxed">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default LegalLayout;