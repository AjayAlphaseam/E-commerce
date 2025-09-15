// src/pages/OtpVerificationPage.jsx

import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import OtpVerificationImage from '../assets/image4.png';
import Logo from '../assets/logo.png';
import Button from '../components/Button';

function OtpVerificationPage() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const navigate = useNavigate();
  const inputRefs = useRef([]);

  const handleVerify = (e) => {
    e.preventDefault();
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 6) {
      setOtpError('Please enter a 6-digit OTP.');
      return;
    }

    if (enteredOtp === '123456') {
      setOtpError('');
      console.log('OTP verified successfully!');
      navigate('/create-new-password');
    } else {
      setOtpError('Invalid OTP. Please try again.');
    }
  };

  const handleChange = (e, index) => {
    const { value } = e.target;
    if (/[^0-9]/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const numpadButtons = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    '', '0', 'delete'
  ];

  const handleNumpadClick = (key) => {
    if (key === 'delete') {
      const lastFilledIndex = otp.findLastIndex(digit => digit !== '');
      if (lastFilledIndex !== -1) {
        const newOtp = [...otp];
        newOtp[lastFilledIndex] = '';
        setOtp(newOtp);
        inputRefs.current[lastFilledIndex].focus();
      }
      return;
    }

    if (!/[0-9]/.test(key)) {
      return;
    }

    const firstEmptyIndex = otp.findIndex(digit => digit === '');
    if (firstEmptyIndex !== -1) {
      const newOtp = [...otp];
      newOtp[firstEmptyIndex] = key;
      setOtp(newOtp);
      if (firstEmptyIndex < 5) {
        inputRefs.current[firstEmptyIndex + 1].focus();
      }
    }
  };

  return (
    <div className="flex w-full h-screen font-sans overflow-x-hidden">
      
      {/* Left side content */}
      <div className="hidden lg:flex w-1/2 min-h-screen bg-white flex-col items-center justify-center p-8">
        <div className="flex items-center gap-2 mb-4">
          <img src={Logo} alt="Local Flavors Logo" className="h-8 w-auto" />
          <h1 className="text-3xl font-bold text-[#4F46E5]">Local Flavors</h1>
        </div>
        <p className="mt-6 text-sm text-gray-500 max-w-sm text-center leading-relaxed">
          simply dummy text of the printing and typesetting industry. lorem ipsum has been the industry standard dummy text ever since the 4535 when on unknown printer.simply dummy text of the printing and typesetting industry.
        </p>
        <img
          src={OtpVerificationImage}
          alt="Indian sweets"
          className="w-full h-auto object-contain max-w-md mt-30" 
        />
      </div>

      {/* Right side OTP verification form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="bg-white w-full max-w-md p-6 rounded-2xl flex flex-col items-center my-auto">
          
          <div className="text-left mb-6 w-full max-w-sm">
            <h1 className="text-3xl font-bold text-[#111827]">OTP Verification</h1>
            <p className="text-sm text-gray-500 mt-2">We send to the mail **Hotel123@Gmail.Com**</p>
          </div>

          <form onSubmit={handleVerify} className="flex flex-col items-center gap-y-4 w-full">
            <div className="flex justify-center gap-2 w-full max-w-sm p-3 border rounded-xl border-gray-300 h-16 relative">
              {otp.map((digit, index) => (
                <div key={index} className="relative flex-1 flex items-center justify-center">
                  <input
                    ref={el => inputRefs.current[index] = el}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="w-full h-full text-center text-xl font-semibold focus:outline-none bg-transparent"
                    style={{ caretColor: 'transparent' }}
                  />
                  {/* The dash element */}
                  {!digit && (
                    <div className="absolute bottom-1/2 translate-y-1/2 w-6 h-px bg-gray-400"></div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="w-full max-w-sm text-left">
              <p className="text-xs text-gray-400">Enter 6-digit code</p>
            </div>
            {otpError && <p className="text-red-500 text-sm">{otpError}</p>}
            
            <div className="mt-4 w-full max-w-sm">
              <Button type="submit" className="w-full rounded-2xl shadow-lg shadow-indigo-500/50">
                Verify
              </Button>
            </div>
          </form>

          {/* Numpad section */}
          <div className="mt-6 grid grid-cols-3 gap-4 w-full max-w-sm mx-auto">
            {numpadButtons.map((key) => (
              <button
                key={key}
                onClick={() => handleNumpadClick(key)}
                className={`py-3 rounded-lg text-xl font-semibold transition-colors
                  ${key === 'delete' ? 'bg-gray-100 text-gray-800 hover:bg-gray-200' : key === '' ? 'invisible' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
              >
                {key === 'delete' ? '⌫' : key}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OtpVerificationPage;