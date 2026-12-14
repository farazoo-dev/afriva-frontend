import React from 'react';
import { CheckCheck, ChevronRight } from 'lucide-react';

const Notifications = () => {
  return (
    <main className="min-h-screen bg-[#e5e5e5] flex items-start justify-center pt-10 px-4">
      
      {/* Top Left Text (Figma context) */}
      <div className="absolute top-4 left-4 text-[14px] text-[#666666]">
        Notification - New Notifications
      </div>

      {/* Main Notification Card */}
      <div className="w-full max-w-[500px] bg-white rounded-[20px] shadow-xl p-6 sm:p-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <h1 className="text-[22px] font-bold text-[#1a1a1a]">Notifications</h1>
            {/* Green Badge */}
            <span className="bg-[#7ac143] text-white text-[12px] font-bold px-2 py-0.5 rounded-full">
              5
            </span>
          </div>
          
          {/* Mark all as read */}
          <button className="flex items-center text-[13px] font-medium text-[#666666] hover:text-[#1a1a1a] transition-colors">
            Mark all as read
            <CheckCheck size={16} className="ml-1.5" />
          </button>
        </div>

        {/* Notification List */}
        <div className="space-y-6">
          
          {/* Unread Notification (Green Background) */}
          <div className="bg-[#eaf5e1] rounded-xl p-4 flex items-start gap-4 relative">
            {/* Image Thumbnail */}
            <div className="w-12 h-12 bg-white rounded-md flex-shrink-0 overflow-hidden border border-gray-100 p-1">
              {/* Replace this src with your t-shirt image if you have one */}
              <img 
                src="/images/tshirt-tape.webp.png" 
                alt="Product" 
                className="w-full h-full object-contain"
              />
            </div>
            
            {/* Text Content */}
            <div className="flex-1 pr-16">
              <h3 className="text-[14px] font-bold text-[#1a1a1a] leading-tight mb-1">
                You've received your product 😍
              </h3>
              <p className="text-[13px] text-[#666666] mb-1">
                We'd love to get a review
              </p>
              <p className="text-[11px] text-[#999999]">
                2 Jan, 10:55am
              </p>
            </div>

            {/* Review Link */}
            <button className="absolute right-4 top-4 text-[12px] font-bold text-[#7ac143] hover:underline flex items-center">
              Review <ChevronRight size={14} />
            </button>
          </div>

          {/* Read Notification 1 */}
          <div className="px-2">
            <h3 className="text-[14px] font-bold text-[#555555] mb-1">
              Officiis magni et est odit in aperiam est.
            </h3>
            <p className="text-[12px] text-[#999999]">2 mins ago</p>
          </div>

          {/* Read Notification 2 */}
          <div className="px-2">
            <h3 className="text-[14px] font-bold text-[#555555] mb-1">
              Commodi vero ea.
            </h3>
            <p className="text-[12px] text-[#999999]">2 mins ago</p>
          </div>

          {/* Read Notification 3 */}
          <div className="px-2">
            <h3 className="text-[14px] font-bold text-[#555555] mb-1 leading-snug">
              Quae atque impedit ad reprehenderit velit voluptates
            </h3>
            <p className="text-[12px] text-[#999999]">2 mins ago</p>
          </div>

        </div>
      </div>
    </main>
  );
};

export default Notifications;