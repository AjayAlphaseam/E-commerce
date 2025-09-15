// src/pages/WelcomePage.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import WelcomeImage from '../assets/image2.png';
import Button from '../components/Button';

function WelcomePage() {
  const navigate = useNavigate();

  const handleSkip = () => {
    navigate('/home');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const handleSignup = () => {
    navigate('/signup');
  };

  return (
    <div className="w-screen h-screen bg-white flex items-start font-sans">
      
      <div className="hidden lg:block lg:w-[55%] h-2/3">
        <img
          src={WelcomeImage}
          alt="Indian sweets"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full lg:w-[45%] h-full flex flex-col pt-10 px-8">
        
        <div className="w-full text-right">
          <button 
            onClick={handleSkip} 
            className="text-[#6B7280] font-semibold text-xl hover:opacity-80 transition-opacity"
          >
            Skip
          </button>
        </div>
        
        <div className="flex-grow flex items-center justify-start mt-20">
          <div
            className="
              bg-white
              w-full
              max-w-[735px]
              -ml-20 
              flex
              flex-col
              items-start
              gap-y-[10px]
              pt-[70px]
              pb-[80px]
              px-12
              rounded-[10px]
              border
              border-gray-200
              shadow-lg
            "
          >
            <h1 className="text-4xl mb-5 font-bold text-[#111827]">Welcome Back</h1>

            <div className="w-full flex flex-col gap-y-8 mt-4">
              <Button onClick={handleLogin}>Login</Button>
              <Button onClick={handleSignup} variant="secondary">Sign up</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomePage;