import React, { useState, useRef } from 'react';
import { Star, X, UploadCloud, CheckCircle2 } from 'lucide-react';

const WriteReview = () => {
  // State for the form
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('I have');
  const [isModalOpen, setIsModalOpen] = useState(true);
  
  // State for the success alert
  const [showAlert, setShowAlert] = useState(false);

  // File upload ref
  const fileInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // 1. Close modal
    setIsModalOpen(false);
    // 2. Show success alert
    setShowAlert(true);
    
    // Optional: Hide the alert after 4 seconds
    setTimeout(() => {
      setShowAlert(false);
    }, 4000);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setShowAlert(false);
    // Reset form
    setRating(5);
    setReviewText('');
  };

  return (
    <main className="min-h-screen bg-[#d1d5db] flex items-start justify-center pt-10 px-4 gap-8">
      
      {/* 1. WRITE A REVIEW MODAL */}
      {isModalOpen && (
        <div className="w-full max-w-[400px] bg-white rounded-[16px] shadow-xl p-6 relative">
          
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[18px] font-bold text-[#1a1a1a]">Write a review</h2>
            <button 
              onClick={handleCancel}
              className="p-1 text-gray-400 hover:text-gray-700 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            
            {/* Rating Section */}
            <div className="text-center mb-6">
              <p className="text-[14px] text-[#1a1a1a] mb-2 font-medium">
                How would you rate Noha Mohamed<br />Abdelrahman?
              </p>
              <div className="flex justify-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star 
                      size={28} 
                      className={
                        star <= (hoverRating || rating) 
                          ? "fill-[#ffc633] text-[#ffc633]" 
                          : "fill-gray-200 text-gray-200"
                      } 
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Review Text */}
            <div className="mb-4">
              <label className="block text-[13px] font-bold text-[#1a1a1a] mb-1.5">Review</label>
              <textarea 
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                rows="4"
                className="w-full border border-gray-300 rounded-lg p-3 text-[13px] text-gray-700 focus:outline-none focus:border-[#7ac143] resize-none"
                placeholder="Write your review here..."
              />
            </div>

            {/* Upload Images */}
            <div className="mb-6">
              <div 
                onClick={() => fileInputRef.current.click()}
                className="w-full bg-[#f8f9fa] border border-gray-200 border-dashed rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <UploadCloud size={24} className="text-[#2b3f5c] mb-2" />
                <p className="text-[12px] text-[#2b3f5c] font-medium">Upload Product Images</p>
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                multiple 
                accept="image/*"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button 
                type="button"
                onClick={handleCancel}
                className="flex-1 border border-gray-300 text-[#1a1a1a] font-bold py-2.5 rounded-full hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="flex-1 bg-[#7ac143] text-white font-bold py-2.5 rounded-full hover:bg-[#68a837] transition-colors"
              >
                Submit
              </button>
            </div>

          </form>
        </div>
      )}

      {/* 2. ALERT ON TOP (SUCCESS TOAST) */}
      {showAlert && (
        <div className="w-full max-w-[400px] bg-white rounded-[12px] shadow-lg border border-gray-100 p-3 flex items-center justify-between animate-fade-in-down">
          <div className="flex items-center space-x-3">
            <CheckCircle2 size={20} className="text-[#7ac143] fill-[#7ac143] text-white" />
            <p className="text-[13px] font-medium text-[#1a1a1a]">
              Thanks for your valuable feedback 🧡
            </p>
          </div>
          <button 
            onClick={() => setShowAlert(false)}
            className="p-1 text-gray-400 hover:text-gray-700 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      )}

    </main>
  );
};

export default WriteReview;
