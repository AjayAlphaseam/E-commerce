// src/pages/LoginPage.jsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LoginImage from '../assets/image3.png';
import Button from '../components/Button';
import InputWithIcon from '../components/InputWithIcon';
import { MdOutlineEmail, MdOutlineVisibility } from 'react-icons/md';

function LoginPage() {
  const navigate = useNavigate(); // Add this line

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const validateEmail = (email) => {
    const regex = /^\S+@\S+\.\S+$/;
    return regex.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;
    setEmailError('');
    setPasswordError('');

    if (email.trim() === '') {
      setEmailError('Email is required.');
      valid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
      valid = false;
    }

    if (password.trim() === '') {
      setPasswordError('Password is required.');
      valid = false;
    }

    if (valid) {
      console.log('Form submitted successfully!', { email, password });
      // Example: navigate to another page after successful login
      navigate('/welcome');
    }
  };

  return (
    <div className="w-screen h-screen bg-white flex font-sans">
      
      <div className="hidden lg:block lg:w-3/5 h-2/3">
        <img
          src={LoginImage}
          alt="Indian sweets"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="w-full lg:w-2/5 flex items-start justify-start pt-20 px-1 -ml-40">
        
        <div className="bg-white w-full max-w-xl py-6 px-10 rounded-2xl shadow-2xl border border-gray-100">
          
          <div className="text-left mb-4">
            <h1 className="text-4xl font-bold text-[#111827]">Login</h1>
            <p className="text-base text-gray-500 mt-2">Welcome</p>
            <p className="text-base text-gray-500">Please enter your details to continue.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-y-6">
            <div>
              <InputWithIcon
                label="Email"
                type="email"
                name="login-email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<MdOutlineEmail className="h-6 w-6 text-gray-400" />}
              />
              {emailError && <p className="text-red-500 text-sm mt-1">{emailError}</p>}
            </div>

            <div>
              <InputWithIcon
                label="Password"
                type="password"
                name="login-password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<MdOutlineVisibility className="h-6 w-6 text-gray-400" />}
              />
              {passwordError && <p className="text-red-500 text-sm mt-1">{passwordError}</p>}
            </div>

            <div className="flex items-center justify-between text-base mt-2">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                Remember me
              </label>
              {/* Corrected Link to use the lowercase path with a hyphen */}
              <Link to="/forgot-password" className="font-medium text-indigo-600 hover:text-indigo-500">
                Forgot password
              </Link>
            </div>

            <div className="mt-3">
              <Button type="submit" className="w-full rounded-2xl shadow-lg shadow-indigo-500/50">
                Login
              </Button>
            </div>
            
            <p className="text-center text-base text-gray-600 mt-2">
              Don't have an account? 
              <Link to="/signup" className="font-medium text-indigo-600 hover:text-indigo-500 ml-1">
                Create new
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;