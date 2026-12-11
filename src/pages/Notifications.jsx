import React, { useState } from 'react';
import { CheckCheck, ChevronRight } from 'lucide-react';

const Notifications = () => {
  const [isRead, setIsRead] = useState(false);

  return (
    <main className="min-h-screen bg-[#e5e5e5] flex items-start justify-center pt-10 px-4 relative">
      
      {/* Dynamic Top Left Text */}
      <div className="absolute top-4 left-4 text-[14px] text-[#666666]">
        Notification - {isRead ? 'Mark all as read' : 'New Notifications'}
      </div>

      {/* Main Notification Card */}
      <div className="w-full max-w-[500px] bg-white rounded-[20px] shadow-xl p-6 sm:p-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-3">
            <h1 className="text-[22px] font-bold text-[#1a1a1a]">Notifications</h1>
            {/* Green Badge - Only shows if NOT read */}
            {!isRead && (
              <span className="bg-[#7ac143] text-white text-[12px] font-bold px-2 py-0.5 rounded-full">
                5
              </span>
            )}
          </div>
          
          {/* Mark all as read button */}
          <button 
            onClick={() => setIsRead(true)}
            disabled={isRead}
            className={`flex items-center text-[13px] font-medium transition-colors ${
              isRead ? 'text-gray-300 cursor-default' : 'text-[#666666] hover:text-[#1a1a1a]'
            }`}
          >
            Mark all as read
            <CheckCheck size={16} className="ml-1.5" />
          </button>
        </div>

        {/* Notification List */}
        <div className="space-y-6">
          
          {/* First Notification (Dynamic State) */}
          <div className={`rounded-xl p-4 flex items-start gap-4 relative transition-colors duration-300 ${
            isRead ? 'bg-transparent' : 'bg-[#eaf5e1]'
          }`}>
            {/* Image */}
            <div className="w-12 h-12 bg-white rounded-md flex-shrink-0 overflow-hidden border border-gray-100 p-1">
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

            {/* Action Link (Review vs View) */}
            <button className={`absolute right-4 top-4 text-[12px] font-bold hover:underline flex items-center ${
              isRead ? 'text-[#2b3f5c]' : 'text-[#7ac143]'
            }`}>
              {isRead ? 'View' : 'Review'} <ChevronRight size={14} />
            </button>
          </div>

          {/* Read Notification 1 */}
          <div className="px-2">
            <h3 className="text-[14px] font-bold text-[#555555] mb-1">
              Officiis magni et est odit in aperiam est.
            </h3>
            <p className="text-[12px] text-[#999999]">2 mins ago</p>
          </div>

          {/* Read Notification 2 (with View link on read state) */}
          <div className="px-2 relative">
            <h3 className="text-[14px] font-bold text-[#555555] mb-1">
              Commodi vero ea.
            </h3>
            <p className="text-[12px] text-[#999999]">2 mins ago</p>
            
            {isRead && (
              <button className="absolute right-0 bottom-1 text-[12px] font-bold text-[#2b3f5c] hover:underline flex items-center">
                View <ChevronRight size={14} />
              </button>
            )}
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