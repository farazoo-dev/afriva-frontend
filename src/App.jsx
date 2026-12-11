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
import Notifications from './pages/Notifications'; // <-- NEW IMPORT

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} /> {/* I changed this so Homepage is the default now */}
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
      <Route path="/notifications" element={<Notifications />} /> {/* <-- NEW ROUTE */}
    </Routes>
  );
}

export default App;