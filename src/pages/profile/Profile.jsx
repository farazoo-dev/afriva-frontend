import React, { useRef, useState } from 'react';
import {
  User, ShoppingBag, CreditCard, Camera, Trash2, X,
  ArrowRight, Check, Plus, Image as ImageIcon
} from 'lucide-react';
import Navbar from '../../components/home/Navbar';
import Newsletter from '../../components/home/Newsletter';
import Footer from '../../components/home/Footer';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('payment');
  const [orderView, setOrderView] = useState('list');
  const [orderFilter, setOrderFilter] = useState('active');

  // Orders state
  const [quantity, setQuantity] = useState(1);
  const [reason, setReason] = useState('Broken');
  const [returnAmount] = useState(125);
  const [packageLocation, setPackageLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [uploadedImages, setUploadedImages] = useState([]);

  // Payment state
  const [paymentView, setPaymentView] = useState('methods');
  const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false);
  const [cardToRemove, setCardToRemove] = useState(null);
  const [isAddCardModalOpen, setIsAddCardModalOpen] = useState(false);
  const [setAsPrimary, setSetAsPrimary] = useState(true);

  const [cards, setCards] = useState([
    { id: 1, holder: 'Marcus Mermis', type: 'Visa', number: '•••• 1679', expiry: '08/24', isPrimary: true, logo: '/images/visa.png' },
    { id: 2, holder: 'Jhon Larson', type: 'Mastercard', number: '•••• 1290', expiry: '08/24', logo: '/images/mastercard.png' },
    { id: 3, holder: 'Jhon Larson', type: 'Mastercard', number: '•••• 1290', expiry: '08/24', logo: '/images/mastercard.png' },
    { id: 4, holder: 'Jhon Larson', type: 'Mastercard', number: '•••• 1290', expiry: '08/24', logo: '/images/mastercard.png' },
  ]);

  const transactions = [
    { id: 1, amount: '$50.00', date: '16 March 2024, 10:00 AM', card: '3452 xxxx xxxx 0354' },
    { id: 2, amount: '$50.00', date: '16 March 2024, 10:00 AM', card: '3452 xxxx xxxx 0354' },
    { id: 3, amount: '$50.00', date: '16 March 2024, 10:00 AM', card: '3452 xxxx xxxx 0354' },
    { id: 4, amount: '$50.00', date: '16 March 2024, 10:00 AM', card: '3452 xxxx xxxx 0354' },
    { id: 5, amount: '$50.00', date: '16 March 2024, 10:00 AM', card: '3452 xxxx xxxx 0354' },
    { id: 6, amount: '$50.00', date: '16 March 2024, 10:00 AM', card: '3452 xxxx xxxx 0354' },
    { id: 7, amount: '$50.00', date: '16 March 2024, 10:00 AM', card: '3452 xxxx xxxx 0354' },
    { id: 8, amount: '$50.00', date: '16 March 2024, 10:00 AM', card: '3452 xxxx xxxx 0354' },
  ];

  // Profile state
  const [profileImage, setProfileImage] = useState('/images/profile-user.png');
  const [codeSent, setCodeSent] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const fileInputRef = useRef(null);
  const returnFileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setProfileImage(URL.createObjectURL(file));
  };

  const handleReturnUpload = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map(file => URL.createObjectURL(file));
    setUploadedImages(prev => [...prev, ...urls]);
    setOrderView('picture-added');
  };

  const handleDeleteAccount = (e) => {
    e.preventDefault();
    if (!deletePassword) return;
    alert('Account deleted successfully (Mock)');
    setIsDeleteModalOpen(false);
    setDeletePassword('');
  };

  const openRemoveModal = (card) => {
    setCardToRemove(card);
    setIsRemoveModalOpen(true);
  };

  const confirmRemoveCard = () => {
    if (cardToRemove) {
      setCards(cards.filter(c => c.id !== cardToRemove.id));
      setIsRemoveModalOpen(false);
      setCardToRemove(null);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans relative">
      <Navbar />

      <main className="w-full max-w-[1280px] mx-auto px-4 lg:px-8 py-6 flex-1">
        <h1 className="text-[32px] md:text-[40px] font-black text-black mb-8">My Profile</h1>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 mb-16">
          {/* SIDEBAR */}
          <aside className="w-full lg:w-[280px] shrink-0 flex flex-col space-y-2">
            <button onClick={() => { setActiveTab('settings'); setOrderView('list'); }} className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-[15px] font-medium ${activeTab === 'settings' ? 'bg-[#eaf5e1] text-[#7ac143]' : 'text-gray-500 hover:bg-gray-50'}`}>
              <User size={18} /><span>Profile Settings</span>
            </button>
            <button onClick={() => { setActiveTab('orders'); setOrderView('list'); }} className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-[15px] font-medium ${activeTab === 'orders' ? 'bg-[#eaf5e1] text-[#7ac143]' : 'text-gray-500 hover:bg-gray-50'}`}>
              <ShoppingBag size={18} /><span>My Orders</span>
            </button>
            <button onClick={() => { setActiveTab('payment'); setPaymentView('methods'); }} className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-left text-[15px] font-medium ${activeTab === 'payment' ? 'bg-[#eaf5e1] text-[#7ac143]' : 'text-gray-500 hover:bg-gray-50'}`}>
              <CreditCard size={18} /><span>Payment Method</span>
            </button>
          </aside>

          {/* CONTENT */}
          <div className="w-full lg:flex-1">

            {/* PROFILE SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="flex flex-col space-y-6">
                <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-[20px] font-bold text-black mb-1">Profile Settings</h2>
                      <p className="text-[14px] text-gray-500">iamzaibi33@gmail.com</p>
                    </div>
                    <button className="bg-[#7ac143] text-white font-bold px-6 py-2.5 rounded-full text-[14px]">Save Changes</button>
                  </div>
                  <hr className="border-gray-100 mb-6" />
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="relative w-[110px] h-[110px] shrink-0">
                      <div className="w-full h-full rounded-xl overflow-hidden bg-gray-100">
                        <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                      </div>
                      <button onClick={() => fileInputRef.current.click()} className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-full border border-gray-200 flex items-center justify-center shadow-sm">
                        <Camera size={14} className="text-gray-600" />
                      </button>
                      <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <div>
                        <label className="block text-[12px] text-gray-400 mb-1">Your Full Name</label>
                        <input type="text" defaultValue="Title" className="w-full border border-gray-200 rounded-md px-4 py-2.5 text-[14px] font-medium text-black focus:outline-none focus:border-[#7ac143]" />
                      </div>
                      <div>
                        <label className="block text-[12px] text-gray-400 mb-1">Phone Number</label>
                        <input type="tel" defaultValue="Title" className="w-full border border-gray-200 rounded-md px-4 py-2.5 text-[14px] font-medium text-black focus:outline-none focus:border-[#7ac143]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                  <h2 className="text-[20px] font-bold text-black mb-2">Update Password</h2>
                  <p className="text-[14px] text-gray-500 mb-5">Please Enter Your Old Password. You'll receive an email link on iam*******@gmail.com</p>
                  <div className="relative max-w-lg">
                    <input type="password" defaultValue="***************" className="w-full border border-gray-200 rounded-md px-4 py-3 text-[14px] text-gray-600 pr-28" />
                    <button onClick={() => setCodeSent(true)} className="absolute inset-y-0 right-3 text-[13px] font-semibold text-[#7ac143] hover:underline">
                      {codeSent ? 'Resend Code' : 'Send Code'}
                    </button>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-[20px] font-bold text-black mb-2">Delete Account</h2>
                    <p className="text-[14px] text-gray-500">It'll permanently delete your account from Afriva.</p>
                  </div>
                  <button onClick={() => setIsDeleteModalOpen(true)} className="border border-red-500 text-red-500 font-bold px-8 py-2.5 rounded-md text-[14px]">Delete</button>
                </div>
              </div>
            )}

            {/* ORDERS FLOW TAB */}
            {activeTab === 'orders' && (
              <div>
                {orderView === 'list' && (
                  <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-[22px] font-bold text-black">My Orders</h2>
                      <div className="flex space-x-4 text-[12px] font-medium">
                        <button onClick={() => setOrderFilter('active')} className={orderFilter === 'active' ? 'text-black underline' : 'text-gray-400'}>Active orders</button>
                        <button onClick={() => setOrderFilter('completed')} className={orderFilter === 'completed' ? 'text-black underline' : 'text-gray-400'}>Completed orders</button>
                      </div>
                    </div>
                    <div className="flex flex-col space-y-4">
                      {(orderFilter === 'active' ? [1, 2] : [1, 2, 3]).map((item, idx) => (
                        <div key={idx} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border border-gray-100 rounded-xl p-4">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                              <img src="/images/order-product.jpg" alt="Order" className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <p className="text-[13px] font-bold text-black">Order #922871{idx}</p>
                              <p className="text-[11px] text-gray-400">15 Mar, 10:00am | 1 item</p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-1.5">
                            <button className="text-[11px] border border-gray-200 px-3 py-1 rounded-full hover:bg-gray-50">View details</button>
                            <button onClick={() => setOrderView('return-details')} className="text-[11px] bg-[#7ac143] text-white font-bold px-4 py-1 rounded-full hover:bg-[#68a837]">Return details</button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-center mt-8">
                      <button className="border border-gray-200 rounded-full px-12 py-2 text-[13px] hover:bg-gray-50">Load More</button>
                    </div>
                  </div>
                )}

                {orderView === 'return-details' && (
                  <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                    <h2 className="text-[22px] font-bold text-black mb-6">Return & Refund</h2>
                    <div className="flex justify-between items-center pb-5 border-b border-gray-100 mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                          <img src="/images/order-product.jpg" alt="Order" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-[14px] font-bold text-black">Order #92287157</p>
                          <p className="text-[12px] text-gray-400">15 Mar, 10:00am | 1 item</p>
                        </div>
                      </div>
                      <ArrowRight size={20} className="text-gray-500" />
                    </div>
                    <div className="bg-[#eaf5e1] border border-[#7ac143]/30 rounded-[12px] p-5 mb-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200">
                          <img src="/images/customer-avatar.jpg" alt="Harry" className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-[15px] font-bold text-black">Harry Kane</h3>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-[12px] mb-4">
                        <div><p className="text-gray-500">Country</p><p className="font-bold">France</p></div>
                        <div><p className="text-gray-500">City</p><p className="font-bold">Manchester</p></div>
                        <div><p className="text-gray-500">Phone Number</p><p className="font-bold">+90 1283 5128 902</p></div>
                      </div>
                      <div className="text-[12px]">
                        <p className="text-gray-500">Address</p>
                        <p className="font-bold">43, Electronics City Phase 1, Electronic City</p>
                      </div>
                    </div>
                    <div className="relative py-4 mb-8">
                      <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 rounded-full"></div>
                      <div className="absolute top-5 left-0 w-1/2 h-1 bg-[#7ac143] rounded-full"></div>
                      <div className="relative flex justify-between text-[12px] font-medium">
                        <div className="flex flex-col items-center"><div className="w-3.5 h-3.5 rounded-full bg-[#7ac143] mb-1"></div><span className="text-[#7ac143]">Packed</span></div>
                        <div className="flex flex-col items-center"><div className="w-3.5 h-3.5 rounded-full bg-[#7ac143] mb-1"></div><span className="text-[#7ac143]">Shipped</span></div>
                        <div className="flex flex-col items-center"><div className="w-3.5 h-3.5 rounded-full bg-gray-300 mb-1"></div><span className="text-gray-400">Delivered</span></div>
                      </div>
                    </div>
                    <div className="space-y-4 text-[13px] mb-8">
                      <div>
                        <div className="flex justify-between"><p className="font-bold">Packed</p><p className="text-[11px] text-gray-400">15 April 13:00</p></div>
                        <p className="text-gray-500">Your parcel is packed and will be handed over to our delivery partner.</p>
                      </div>
                      <div>
                        <div className="flex justify-between"><p className="font-bold">Shipped</p><p className="text-[11px] text-gray-400">15 April 13:00</p></div>
                        <p className="text-gray-500">Your parcel has been picked up by our delivery partner.</p>
                      </div>
                      <div className="opacity-60">
                        <div className="flex justify-between"><p className="font-bold text-gray-400">Delivered</p><p className="text-[11px] text-gray-400">15 April 13:00</p></div>
                        <p className="text-gray-400">Your parcel has been delivered to your delivery address.</p>
                      </div>
                    </div>
                    <div className="flex justify-end gap-3">
                      <button onClick={() => setOrderView('select-service')} className="border border-gray-300 text-[13px] font-medium px-8 py-2 rounded-full hover:bg-gray-50">Return</button>
                      <button className="bg-[#7ac143] text-white text-[13px] font-bold px-8 py-2 rounded-full hover:bg-[#68a837]">Refund</button>
                    </div>
                  </div>
                )}

                {orderView === 'select-service' && (
                  <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                    <h2 className="text-[22px] font-bold text-black mb-6">Returns & Refund</h2>
                    <div className="flex justify-between items-center pb-5 border-b border-gray-100 mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                          <img src="/images/order-product.jpg" alt="Order" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-[14px] font-bold text-black">Order #92287157</p>
                          <p className="text-[12px] text-gray-400">15 Mar, 10:00am | 1 item</p>
                        </div>
                      </div>
                      <ArrowRight size={20} className="text-gray-500" />
                    </div>
                    <h3 className="text-[15px] font-bold text-black mb-3">Select a service:</h3>
                    <div className="border border-[#7ac143] bg-[#f6fbf0] rounded-xl p-5 mb-6">
                      <div className="flex items-center gap-2 mb-2">
                        <Check size={16} className="text-[#7ac143]" />
                        <h4 className="text-[14px] font-bold text-black">I have a problem with the item</h4>
                      </div>
                      <p className="text-[12px] font-bold text-[#7ac143] mb-1">Free shipping fee</p>
                      <p className="text-[12px] text-gray-500">The item is damaged, defective, or does not match the description. If so, you can request a refund or a replacement.</p>
                    </div>
                    <div className="flex justify-end gap-3">
                      <button onClick={() => setOrderView('return-details')} className="border border-gray-300 text-[13px] font-medium px-8 py-2 rounded-full">Back</button>
                      <button onClick={() => setOrderView('return-request')} className="bg-[#7ac143] text-white text-[13px] font-bold px-8 py-2 rounded-full">Next</button>
                    </div>
                  </div>
                )}

                {orderView === 'return-request' && (
                  <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                    <h2 className="text-[22px] font-bold text-black mb-6">Returns & Refund</h2>
                    <div className="flex justify-between items-center pb-5 border-b border-gray-100 mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                          <img src="/images/order-product.jpg" alt="Order" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-[14px] font-bold text-black">Order #92287157</p>
                          <p className="text-[12px] text-gray-400">15 Mar, 10:00am | 1 item</p>
                        </div>
                      </div>
                      <ArrowRight size={20} className="text-gray-500" />
                    </div>
                    <div className="space-y-5">
                      <div className="flex justify-between items-center">
                        <label className="text-[14px] text-gray-600">Product Quantity*</label>
                        <div className="flex items-center border border-gray-200 rounded-md px-3 py-1 space-x-4">
                          <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                          <span className="text-[14px] font-bold">{quantity}</span>
                          <button onClick={() => setQuantity(quantity + 1)}>+</button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <label className="text-[14px] text-gray-600">Where/Reason*</label>
                        <input type="text" value={reason} onChange={(e) => setReason(e.target.value)} className="border border-gray-200 rounded-md px-3 py-1.5 text-[13px] w-40" />
                      </div>
                      <div className="flex justify-between items-center">
                        <label className="text-[14px] text-gray-600">Refund amount*</label>
                        <span className="text-[16px] font-bold text-black">${returnAmount}</span>
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 mt-8">
                      <button onClick={() => setOrderView('select-service')} className="border border-gray-300 text-[13px] font-medium px-8 py-2 rounded-full">Back</button>
                      <button onClick={() => setOrderView('return-package')} className="bg-[#7ac143] text-white text-[13px] font-bold px-8 py-2 rounded-full">Next</button>
                    </div>
                  </div>
                )}

                {orderView === 'return-package' && (
                  <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                    <h2 className="text-[22px] font-bold text-black mb-6">Return & Refund</h2>
                    <div className="mb-5">
                      <label className="block text-[13px] text-gray-600 mb-1">Package location</label>
                      <textarea rows="3" value={packageLocation} onChange={(e) => setPackageLocation(e.target.value)} placeholder="Enter package location..." className="w-full border border-gray-200 rounded-lg p-3 text-[13px] focus:outline-none focus:border-[#7ac143]" />
                    </div>
                    <div className="mb-6">
                      <label className="block text-[13px] text-gray-600 mb-1">Details / Comments</label>
                      <textarea rows="4" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Tell us more about the issue..." className="w-full border border-gray-200 rounded-lg p-3 text-[13px] focus:outline-none focus:border-[#7ac143]" />
                    </div>
                    <div className="flex justify-end gap-3">
                      <button onClick={() => setOrderView('return-request')} className="border border-gray-300 text-[13px] font-medium px-8 py-2 rounded-full">Back</button>
                      <button onClick={() => setOrderView('add-picture')} className="bg-[#7ac143] text-white text-[13px] font-bold px-8 py-2 rounded-full">Next</button>
                    </div>
                  </div>
                )}

                {orderView === 'add-picture' && (
                  <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                    <h2 className="text-[22px] font-bold text-black mb-6">Return & Refund</h2>
                    <div onClick={() => returnFileInputRef.current.click()} className="border border-dashed border-gray-300 rounded-xl bg-[#f8f9fa] h-[220px] flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors mb-6">
                      <ImageIcon size={40} className="text-[#7ac143] mb-2" />
                      <p className="text-[13px] font-medium text-gray-600">Upload Photo</p>
                      <input type="file" ref={returnFileInputRef} onChange={handleReturnUpload} accept="image/*" multiple className="hidden" />
                    </div>
                    <div className="flex justify-end gap-3">
                      <button onClick={() => setOrderView('return-package')} className="border border-gray-300 text-[13px] font-medium px-8 py-2 rounded-full">Back</button>
                      <button onClick={() => setOrderView('picture-added')} className="bg-[#7ac143] text-white text-[13px] font-bold px-8 py-2 rounded-full">Next</button>
                    </div>
                  </div>
                )}

                {orderView === 'picture-added' && (
                  <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                    <h2 className="text-[22px] font-bold text-black mb-6">Return & Refund</h2>
                    <div className="flex items-center gap-4 mb-8 flex-wrap">
                      <button onClick={() => returnFileInputRef.current.click()} className="w-16 h-16 rounded-xl border border-dashed border-[#7ac143] flex items-center justify-center text-[#7ac143] hover:bg-[#f6fbf0]">
                        <Plus size={24} />
                      </button>
                      <input type="file" ref={returnFileInputRef} onChange={handleReturnUpload} accept="image/*" multiple className="hidden" />
                      {(uploadedImages.length > 0 ? uploadedImages : ['/images/style-casual.png', '/images/style-formal.png', '/images/style-party.png', '/images/style-gym.png']).slice(0, 4).map((src, idx) => (
                        <div key={idx} className="w-16 h-16 rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
                          <img src={src} alt="Uploaded" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-end gap-3">
                      <button onClick={() => setOrderView('add-picture')} className="border border-gray-300 text-[13px] font-medium px-8 py-2 rounded-full">Back</button>
                      <button onClick={() => { alert('Return submitted!'); setOrderView('list'); }} className="bg-[#7ac143] text-white text-[13px] font-bold px-8 py-2 rounded-full">Submit</button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* PAYMENT TAB */}
            {activeTab === 'payment' && (
              <div className="border border-gray-200 rounded-[20px] p-6 lg:p-8">
                {paymentView === 'methods' && (
                  <>
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-[22px] font-bold text-black">Payment Methods</h2>
                      <button onClick={() => setIsAddCardModalOpen(true)} className="bg-[#7ac143] text-white text-[13px] font-bold px-5 py-2 rounded-full hover:bg-[#68a837]">Add Payment Method</button>
                    </div>

                    <div className="space-y-4 mb-10">
                      {cards.map(card => (
                        <div key={card.id} className="flex items-center justify-between py-2 border-b border-gray-100">
                          <div className="flex items-center space-x-4">
                            <div className="w-14 h-9 bg-gray-50 rounded border border-gray-200 flex items-center justify-center p-1">
                              <img src={card.logo} alt={card.type} className="max-h-full max-w-full object-contain" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <p className="text-[14px] font-bold text-black">{card.holder}</p>
                                {card.isPrimary && <span className="text-[10px] bg-[#eaf5e1] text-[#7ac143] px-1.5 py-0.5 rounded">Primary</span>}
                              </div>
                              <p className="text-[12px] text-gray-500 mt-0.5">{card.type} {card.number}</p>
                              <p className="text-[12px] text-gray-400">Card expires at {card.expiry}</p>
                            </div>
                          </div>
                          <button onClick={() => openRemoveModal(card)} className="text-[12px] border border-gray-200 px-4 py-1 rounded-md hover:bg-gray-50">Remove</button>
                        </div>
                      ))}
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <h2 className="text-[22px] font-bold text-black">Transaction History</h2>
                        <button onClick={() => setPaymentView('history')} className="text-[12px] text-gray-500 hover:underline">View All</button>
                      </div>
                      <div className="space-y-4">
                        {transactions.slice(0, 4).map(t => (
                          <div key={t.id} className="flex justify-between items-center py-2 border-b border-gray-100">
                            <div className="flex items-center gap-3">
                              {/* SMALL PP ICON */}
                              <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center p-1">
                                <img src="/images/pp.png" alt="PayPal" className="max-h-5 object-contain" />
                              </div>
                              <div>
                                <p className="text-[13px] font-bold text-black">{t.card}</p>
                                <p className="text-[11px] text-gray-400">{t.date}</p>
                              </div>
                            </div>
                            <p className="text-[13px] font-bold text-black">{t.amount}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {paymentView === 'history' && (
                  <>
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-[22px] font-bold text-black">Transaction History</h2>
                      <button onClick={() => setPaymentView('methods')} className="text-[12px] text-gray-500 hover:underline">← Back</button>
                    </div>
                    <div className="space-y-4">
                      {transactions.map(t => (
                        <div key={t.id} className="flex justify-between items-center py-3 border-b border-gray-100">
                          <div className="flex items-center gap-3">
                            {/* SMALL PP ICON */}
                            <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center p-1">
                              <img src="/images/pp.png" alt="PayPal" className="max-h-5 object-contain" />
                            </div>
                            <div>
                              <p className="text-[13px] font-bold text-black">{t.card}</p>
                              <p className="text-[11px] text-gray-400">{t.date}</p>
                            </div>
                          </div>
                          <p className="text-[13px] font-bold text-black">{t.amount}</p>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}

          </div>
        </div>
      </main>

      <Newsletter />
      <Footer />

      {/* DELETE ACCOUNT MODAL */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsDeleteModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-[420px] rounded-[16px] shadow-2xl p-6 sm:p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-[18px] font-bold text-black">Delete Account</h2>
              <button onClick={() => setIsDeleteModalOpen(false)} className="text-gray-400 p-1"><X size={20} /></button>
            </div>
            <div className="text-center mb-6">
              <p className="text-[14px] font-bold text-red-500 mb-2">Your Account will be deleted permanently</p>
              <p className="text-[13px] text-gray-500">Are you sure you want to delete your account?</p>
            </div>
            <form onSubmit={handleDeleteAccount}>
              <div className="mb-6">
                <input type="password" placeholder="Current Password" value={deletePassword} onChange={(e) => setDeletePassword(e.target.value)} className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px]" />
              </div>
              <button type="submit" disabled={!deletePassword} className={`w-full font-bold py-3 rounded-lg text-[14px] ${deletePassword ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>Yes, Delete my Account</button>
            </form>
          </div>
        </div>
      )}

      {/* REMOVE CARD MODAL */}
      {isRemoveModalOpen && cardToRemove && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsRemoveModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-[380px] rounded-[16px] shadow-2xl p-6 text-center">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[16px] font-bold text-black">Remove Payment Method</h2>
              <button onClick={() => setIsRemoveModalOpen(false)} className="text-gray-400"><X size={18} /></button>
            </div>
            <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center mx-auto my-4">
              <X size={40} className="text-white" strokeWidth={3} />
            </div>
            <p className="text-[13px] text-gray-500 mb-4">Are you sure you want to remove this card?</p>
            <div className="flex items-center justify-center gap-3 mb-6 bg-gray-50 p-3 rounded-lg">
              <div className="w-14 h-9 flex items-center justify-center bg-white border border-gray-200 rounded">
                <img src={cardToRemove.logo} alt={cardToRemove.type} className="max-h-full max-w-full object-contain" />
              </div>
              <div className="text-left">
                <p className="text-[12px] font-bold text-black">{cardToRemove.type} {cardToRemove.number}</p>
                <p className="text-[11px] text-gray-500">{cardToRemove.holder}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setIsRemoveModalOpen(false)} className="flex-1 bg-gray-100 text-gray-700 font-bold py-2.5 rounded-lg text-[13px]">No</button>
              <button onClick={confirmRemoveCard} className="flex-1 bg-red-600 text-white font-bold py-2.5 rounded-lg text-[13px]">Yes</button>
            </div>
          </div>
        </div>
      )}

      {/* ADD NEW CARD MODAL */}
      {isAddCardModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setIsAddCardModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-[460px] rounded-[16px] shadow-2xl p-6 sm:p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-[20px] font-bold text-black">Add New Card</h2>
              <button onClick={() => setIsAddCardModalOpen(false)} className="text-gray-400"><X size={20} /></button>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); alert('Card Added!'); setIsAddCardModalOpen(false); }}>
              <div className="space-y-4 mb-6">
                <div className="relative">
                  <input type="text" placeholder="1524 9562 1412 1512" defaultValue="1524 9562 1412 1512" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] focus:outline-none focus:border-[#7ac143]" />
                  <img src="/images/visa.png" alt="Visa" className="absolute right-4 top-1/2 -translate-y-1/2 h-5 object-contain" />
                </div>
                <input type="text" placeholder="Card Holder Name" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] focus:outline-none focus:border-[#7ac143]" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Expiry Date" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] focus:outline-none focus:border-[#7ac143]" />
                  <input type="text" placeholder="CVV" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] focus:outline-none focus:border-[#7ac143]" />
                </div>
              </div>
              <div className="flex items-center space-x-2 mb-6 cursor-pointer" onClick={() => setSetAsPrimary(!setAsPrimary)}>
                <div className={`w-5 h-5 rounded flex items-center justify-center ${setAsPrimary ? 'bg-[#7ac143]' : 'bg-gray-200'}`}>
                  {setAsPrimary && <Check size={14} className="text-white" strokeWidth={3} />}
                </div>
                <span className="text-[13px] text-[#7ac143] font-medium">Set as Primary Payment Method</span>
              </div>
              <button type="submit" className="w-full bg-[#7ac143] text-white font-bold py-3.5 rounded-lg hover:bg-[#68a837] text-[15px]">Add</button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Profile;