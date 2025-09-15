import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import OtpVerificationPage from './pages/OtpVerificationPage';
import CreateNewPasswordPage from './pages/CreateNewPasswordPage';
import SelectAddressPage from './pages/SelectAddressPage';
import AddressConfirmationPage from './pages/AddressConfirmationPage';
import OnboardingPage from './pages/OnboardingPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OnboardingPage />} />
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/verify-otp" element={<OtpVerificationPage />} />
        <Route path="/reset-password" element={<CreateNewPasswordPage />} />
        <Route path="/select-address" element={<SelectAddressPage />} />
        <Route path="/address-confirmation" element={<AddressConfirmationPage />} />
      </Routes>
    </Router>
  );
}

export default App;