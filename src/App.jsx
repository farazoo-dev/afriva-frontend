import { Routes, Route } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import EmailVerify from './pages/EmailVerify';
import SetupProfile from './pages/SetupProfile';
import ProfileDetails from './pages/ProfileDetails'; // <-- Import here

function App() {
  return (
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/verify" element={<EmailVerify />} />
      <Route path="/setup-profile" element={<SetupProfile />} />
      <Route path="/profile-details" element={<ProfileDetails />} /> {/* <-- Add route */}
    </Routes>
  );
}

export default App;