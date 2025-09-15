// src/pages/forgotpasswordpage.jsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ForgotPasswordImage from '../assets/image3.png';
import InputWithIcon from '../components/InputWithIcon';
import Button from '../components/Button';
import { MdOutlineMail } from 'react-icons/md';

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const navigate = useNavigate(); // Initialize the hook

  const validateEmail = (email) => {
    const regex = /^\S+@\S+\.\S+$/;
    return regex.test(email);
  };

  const handleSendOTP = (e) => {
    e.preventDefault();

    setEmailError('');

    if (email.trim() === '') {
      setEmailError('Email is required.');
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
    } else {
      console.log('OTP sent successfully to:', email);
      // Logic to navigate to OTP verification page would go here
      navigate('/OtpVerfication'); 
    }
  };

  return (
    <div className="w-screen min-h-screen bg-white flex items-start font-sans">
      
      {/* Left side image container - Adjusted height */}
      <div className="hidden lg:block lg:w-[55%] h-1/2">
        <img
          src={ForgotPasswordImage}
          alt="Indian sweets"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right side content - Moved down with a consistent margin */}
      <div className="w-full lg:w-[45%] h-full flex items-center justify-start mt-50 -ml-35 px-10">
        <div
          className="
            bg-white
            w-full
            max-w-xl
            p-12
            rounded-[10px]
            border
            border-gray-200
            shadow-lg
          "
        >
          <div className="text-left mb-6">
            <h1 className="text-2xl font-bold text-[#111827] mb-6">Forgot Password</h1>
            <p className="text-base text-gray-500 mt-1">Don't worry it occurs please enter the email address linked with your account.</p>
          </div>

          <form onSubmit={handleSendOTP} className="w-full flex flex-col gap-y-6">
            <div>
              <InputWithIcon
                label="Email"
                type="email"
                name="forgot-password-email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<MdOutlineMail className="h-6 w-6 text-gray-400" />}
              />
              {emailError && <p className="text-red-500 text-sm mt-1">{emailError}</p>}
            </div>
            
            <div className="mt-6">
              <Button type="submit" className="w-full rounded-2xl shadow-lg shadow-indigo-500/50">
                Send OTP
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;