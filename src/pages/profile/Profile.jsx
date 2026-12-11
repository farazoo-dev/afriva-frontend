import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, ShoppingBag, CreditCard, Camera, Package, Trash2, X } from 'lucide-react';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('settings');
  const [profileImage, setProfileImage] = useState('/images/profile-user.png');
  const [codeSent, setCodeSent] = useState(false);
  
  // State for Delete Modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');

  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const handleSendCode = () => {
    setCodeSent(true);
  };

  const handleDeleteAccount = (e) => {
    e.preventDefault();
    if (!deletePassword) return;
    // In a real app, you would call your API here
    alert("Account deleted successfully (Mock)");
    setIsDeleteModalOpen(false);
    setDeletePassword(''); // Reset password field
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans relative">
      <Navbar />

      <main className="w-full max-w-[1280px] mx-auto px-4 lg:px-8 py-6 flex-1">
        
        <h1 className="text-[32px] md:text-[40px] font-black text-black mb-8">My Profile</h1>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 mb-16">
          
          {/* ================= LEFT: SIDEBAR ================= */}
          <aside className="w-full lg:w-[280px] shrink-0 flex flex-col space-y-2">
            <button 
              onClick={() => setActiveTab('settings')}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-[15px] font-medium transition-colors ${
                activeTab === 'settings' ? 'bg-[#eaf5e1] text-[#7ac143]' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <User size={18} />
              <span>Profile Settings</span>
            </button>

            <button 
              onClick={() => setActiveTab('orders')}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-[15px] font-medium transition-colors ${
                activeTab === 'orders' ? 'bg-[#eaf5e1] text-[#7ac143]' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <ShoppingBag size={18} />
              <span>My Orders</span>
            </button>

            <button 
              onClick={() => setActiveTab('payment')}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-[15px] font-medium transition-colors ${
                activeTab === 'payment' ? 'bg-[#eaf5e1] text-[#7ac143]' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <CreditCard size={18} />
              <span>Payment Method</span>
            </button>
          </aside>

          {/* ================= RIGHT: CONTENT ================= */}
          <div className="w-full lg:flex-1">
            
            {/* --- TAB 1: PROFILE SETTINGS --- */}
            {activeTab === 'settings' && (
              <div className="flex flex-col space-y-6">
                
                {/* Profile Settings Card */}
                <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-[20px] font-bold text-black mb-1">Profile Settings</h2>
                      <p className="text-[14px] text-gray-500">iamzaibi33@gmail.com</p>
                    </div>
                    <button className="bg-[#7ac143] text-white font-bold px-6 py-2.5 rounded-full hover:bg-[#68a837] transition-colors text-[14px]">
                      Save Changes
                    </button>
                  </div>

                  <hr className="border-gray-100 mb-6" />

                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="relative w-[100px] h-[100px] md:w-[120px] md:h-[120px] shrink-0">
                      <div className="w-full h-full rounded-xl overflow-hidden bg-gray-100">
                        <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                      </div>
                      <button 
                        onClick={() => fileInputRef.current.click()}
                        className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full border border-gray-200 flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors"
                      >
                        <Camera size={14} className="text-gray-600" />
                      </button>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleImageChange} 
                        accept="image/*" 
                        className="hidden" 
                      />
                    </div>

                    <div className="flex-1 space-y-4">
                      <div>
                        <label className="block text-[12px] text-gray-400 mb-1">Your Full Name</label>
                        <input 
                          type="text" 
                          defaultValue="Title"
                          className="w-full border border-gray-200 rounded-md px-4 py-2.5 text-[14px] font-medium text-black focus:outline-none focus:border-[#7ac143]"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] text-gray-400 mb-1">Phone Number</label>
                        <input 
                          type="tel" 
                          defaultValue="Title"
                          className="w-full border border-gray-200 rounded-md px-4 py-2.5 text-[14px] font-medium text-black focus:outline-none focus:border-[#7ac143]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Update Password Card */}
                <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                  <h2 className="text-[20px] font-bold text-black mb-2">Update Password</h2>
                  <p className="text-[14px] text-gray-500 mb-5">
                    Please Enter Your Old Password. You'll receive an email link on iam*******@gmail.com
                  </p>
                  
                  <div className="relative max-w-lg">
                    <input 
                      type="password" 
                      defaultValue="***************"
                      className="w-full border border-gray-200 rounded-md px-4 py-3 text-[14px] text-gray-600 focus:outline-none focus:border-[#7ac143] pr-28"
                    />
                    <button 
                      onClick={handleSendCode}
                      className="absolute inset-y-0 right-3 text-[13px] font-semibold text-[#7ac143] hover:underline"
                    >
                      {codeSent ? 'Resend Code' : 'Send Code'}
                    </button>
                  </div>
                  {codeSent && (
                    <p className="text-[13px] text-green-600 mt-2">
                      A verification code has been sent to your email.
                    </p>
                  )}
                </div>

                {/* Delete Account Card */}
                <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-[20px] font-bold text-black mb-2">Delete Account</h2>
                    <p className="text-[14px] text-gray-500">
                      It'll permanently delete your account from Afriva.
                    </p>
                  </div>
                  <button 
                    onClick={() => setIsDeleteModalOpen(true)}
                    className="border border-red-500 text-red-500 font-bold px-8 py-2.5 rounded-md hover:bg-red-50 transition-colors text-[14px]"
                  >
                    Delete
                  </button>
                </div>

              </div>
            )}

            {/* --- TAB 2: MY ORDERS (Placeholder) --- */}
            {activeTab === 'orders' && (
              <div className="border border-gray-200 rounded-[20px] p-8 flex flex-col items-center justify-center text-center h-[400px]">
                <Package size={48} className="text-gray-300 mb-4" />
                <h2 className="text-[20px] font-bold text-black mb-2">No Orders Yet</h2>
                <p className="text-[14px] text-gray-500 mb-6">You haven't placed any orders yet.</p>
                <Link to="/shop" className="bg-[#7ac143] text-white font-bold px-6 py-2.5 rounded-full hover:bg-[#68a837] transition-colors">
                  Start Shopping
                </Link>
              </div>
            )}

            {/* --- TAB 3: PAYMENT METHOD (Placeholder) --- */}
            {activeTab === 'payment' && (
              <div className="border border-gray-200 rounded-[20px] p-8">
                <h2 className="text-[20px] font-bold text-black mb-6">Saved Payment Methods</h2>
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg mb-4">
                   <div className="flex items-center space-x-4">
                     <div className="w-12 h-8 bg-blue-800 text-white text-[10px] font-bold flex items-center justify-center rounded">VISA</div>
                     <div>
                       <p className="text-[14px] font-bold text-black">Visa ending in 4242</p>
                       <p className="text-[12px] text-gray-500">Expires 12/26</p>
                     </div>
                   </div>
                   <button className="text-red-500 hover:text-red-700"><Trash2 size={18} /></button>
                </div>
                
                <button className="mt-4 border border-gray-300 text-black font-bold px-6 py-2.5 rounded-full hover:bg-gray-50 transition-colors text-[14px]">
                  + Add New Card
                </button>
              </div>
            )}

          </div>
        </div>
      </main>

      <Newsletter />
      <Footer />

      {/* ================= DELETE ACCOUNT MODAL ================= */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          {/* Dark Overlay */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm" 
            onClick={() => setIsDeleteModalOpen(false)}
          ></div>
          
          {/* Modal Box */}
          <div className="relative bg-white w-full max-w-[420px] rounded-[16px] shadow-2xl p-6 sm:p-8">
            
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-[18px] font-bold text-black">Delete Account</h2>
              <button 
                onClick={() => setIsDeleteModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X size={20} />
              </button>
            </div>

            {/* Warning Text */}
            <div className="text-center mb-6">
              <p className="text-[14px] font-bold text-red-500 mb-2">
                Your Account will be deleted permanently
              </p>
              <p className="text-[13px] text-gray-500">
                Are you sure you want to delete your account?
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleDeleteAccount}>
              <div className="mb-6">
                <input 
                  type="password" 
                  placeholder="Current Password" 
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-black placeholder-gray-400 focus:outline-none focus:border-red-500"
                />
              </div>

              {/* Action Button */}
              <button 
                type="submit"
                disabled={!deletePassword}
                className={`w-full font-bold py-3 rounded-lg transition-colors text-[14px] ${
                  deletePassword 
                    ? 'bg-red-600 text-white hover:bg-red-700' 
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Yes, Delete my Account
              </button>
            </form>
            
          </div>
        </div>
      )}

    </div>
  );
};

export default Profile;