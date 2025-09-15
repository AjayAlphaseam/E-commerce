import React from 'react';
import logoImage from '../assets/logo.png'; 

const Logo = () => {
  return (
    <div className="flex items-center gap-x-3">
      <img 
        src={logoImage} 
        alt="Local Flavors Logo" 
        className="h-[50px] w-[50px]" 
      />
      <span className="text-3xl font-bold text-[#4F46E5]">
        Local Flavors
      </span>
    </div>
  );
};

export default Logo;