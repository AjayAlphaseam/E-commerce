import React from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import OnboardingImage from '../assets/image1.png';

function OnboardingPage() {
  const navigate = useNavigate();

  const handleSkip = () => {
    navigate('/welcome');
  };

  return (
    <div className="flex w-screen h-screen bg-white font-sans">
      
      <div className="hidden lg:block w-[693px] flex-shrink-0">
        <img 
          src={OnboardingImage} 
          alt="Authentic Indian Pickle" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full lg:flex-1 flex flex-col pt-10 md:pt-10 pb-16 px-16">
        
        <div className="w-full text-right">
          <button 
            onClick={handleSkip} 
            className="text-[#6B7280] font-semibold text-xl hover:opacity-80 transition-opacity"
          >
            Skip
          </button>
        </div>

        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-[569px] flex flex-col gap-y-8">
            <Logo />
            <h1 className="text-5xl font-bold text-[#111827] leading-tight">
              Taste Your Region,<br />
              Anywhere in India
            </h1>
            <p className="text-lg text-[#6B7280] leading-relaxed">
              Local Flavours is your one-stop destination to explore and buy authentic regional foods and homemade products from every corner of India, delivered fresh to your doorstep.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OnboardingPage;