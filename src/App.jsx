import { Routes, Route } from 'react-router-dom';
import Signup from './pages/auth/Signup';
import Login from './pages/auth/Login';
import EmailVerify from './pages/auth/EmailVerify';
import SetupProfile from './pages/auth/SetupProfile';
import ProfileDetails from './pages/auth/ProfileDetails';
import Success from './pages/auth/Success';
import ForgotPassword from './pages/auth/ForgotPassword';
import CheckEmail from './pages/auth/CheckEmail';
import ChoosePassword from './pages/auth/ChoosePassword';
import PasswordSuccess from './pages/auth/PasswordSuccess';
import Homepage from './pages/Homepage';
import Notifications from './pages/Notifications';
import WriteReview from './pages/reviews/WriteReview';
import ProductDetail from './pages/product/ProductDetail';
import Shop from './pages/shop/Shop';
import Cart from './pages/cart/Cart';
import Checkout from './pages/cart/Checkout';
import Wishlist from './pages/wishlist/Wishlist';
import Profile from './pages/profile/Profile';
import Terms from './pages/legal/Terms';
import FAQs from './pages/legal/FAQs';
import Privacy from './pages/legal/Privacy';
import ReturnPolicy from './pages/legal/ReturnPolicy';
import BrandsPage from './pages/brands/BrandsPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/verify" element={<EmailVerify />} />
      <Route path="/setup-profile" element={<SetupProfile />} />
      <Route path="/profile-details" element={<ProfileDetails />} />
      <Route path="/success" element={<Success />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/check-email" element={<CheckEmail />} />
      <Route path="/choose-password" element={<ChoosePassword />} />
      <Route path="/password-success" element={<PasswordSuccess />} />
      <Route path="/home" element={<Homepage />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/write-review" element={<WriteReview />} />
      <Route path="/product" element={<ProductDetail />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/faqs" element={<FAQs />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/return-policy" element={<ReturnPolicy />} />
      <Route path="/brands" element={<BrandsPage />} />
    </Routes>
  );
}

export default App;