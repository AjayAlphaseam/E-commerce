import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import signupImage from '../assets/image6.png';
import Logo from '../assets/logo.png';
import Button from '../components/Button';
import InputWithIcon from '../components/InputWithIcon';
import { MdOutlinePerson, MdOutlinePhone, MdOutlineEmail, MdOutlineVisibility } from 'react-icons/md';

function SignupPage() {
  const navigate = useNavigate();
  
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [nameError, setNameError] = useState('');
  const [mobileError, setMobileError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');

  const validateEmail = (email) => {
    const regex = /^\S+@\S+\.\S+$/;
    return regex.test(email);
  };

  const validateMobile = (mobile) => {
    const regex = /^\d{10}$/;
    return regex.test(mobile);
  };

  // The handleSubmit function is now async to handle the API call
  const handleSubmit = async (e) => {
    e.preventDefault();

    let valid = true;
    setNameError('');
    setMobileError('');
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');

    if (name.trim() === '') {
      setNameError('Your Name is required.');
      valid = false;
    }
    
    if (mobile.trim() === '') {
      setMobileError('Mobile Number is required.');
      valid = false;
    } else if (!validateMobile(mobile)) {
      setMobileError('Please enter a valid 10-digit number.');
      valid = false;
    }

    if (email.trim() === '') {
      setEmailError('Email Address is required.');
      valid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
      valid = false;
    }

    if (password.trim() === '') {
      setPasswordError('Password is required.');
      valid = false;
    }

    if (confirmPassword.trim() === '') {
      setConfirmPasswordError('Please confirm your password.');
      valid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match.');
      valid = false;
    }

    if (!termsAccepted) {
      valid = false;
    }

    if (valid) {
      // API call logic is now inside this block
      try {
        const response = await fetch('http://localhost:8080/account/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name,
            mobile,
            email,
            password,
          }),
        });

        // Check if the response was successful (e.g., status code 200-299)
        if (response.ok) {
          console.log('User registered successfully!');
          navigate('/login'); 
        } else {
          // Handle API errors
          const errorData = await response.json();
          console.error('Registration failed:', errorData.message);
          // You can set an error state here to show an error message on the page
        }

      } catch (error) {
        // Handle network errors
        console.error('Network error during registration:', error);
      }
    }
  };

  return (
    <div className="w-screen min-h-screen bg-white flex font-sans">
      
      {/* Left side content - Sized to fill half the screen */}
      <div className="hidden lg:flex w-1/2 min-h-screen bg-white flex-col items-center justify-center p-8 fixed top-0 left-0">
        <div className="flex items-center gap-2 mb-4">
            <img src={Logo} alt="Local Flavors Logo" className="h-8 w-auto" />
            <h1 className="text-3xl font-bold text-[#4F46E5]">Local Flavors</h1>
        </div>
        <p className="mt-6 text-sm text-gray-500 max-w-sm text-center leading-relaxed">
          simply dummy text of the printing and typesetting industry. lorem ipsum has been the industry standard dummy text ever since the 4535 when on unknown printer.simply dummy text of the printing and typesetting industry.
        </p>
        <img
          src={signupImage}
          alt="Indian sweets"
          className="w-full h-auto object-contain max-w-md mt-8" 
        />
      </div>

      {/* Right side form container - Adjusted spacing to remove scrollbar */}
      <div className="w-full lg:w-1/2 ml-auto flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white w-full max-w-lg p-4 rounded-2xl">
          <div className="text-left mb-2">
            <h1 className="text-3xl font-bold text-[#111827]">Create Your Account</h1>
            <p className="text-sm text-gray-500 mt-1">Join us to manage your Account!</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-y-2">
            <div>
              <InputWithIcon
                label="Your Name"
                type="text"
                name="user-name"
                placeholder="Enter Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                icon={<MdOutlinePerson className="h-5 w-5 text-gray-400" />}
              />
              {nameError && <p className="text-red-500 text-xs mt-1">{nameError}</p>}
            </div>

            <div>
              <InputWithIcon
                label="Mobile Number"
                type="tel"
                name="mobile-number"
                placeholder="Enter phone number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                icon={<MdOutlinePhone className="h-5 w-5 text-gray-400" />}
              />
              {mobileError && <p className="text-red-500 text-xs mt-1">{mobileError}</p>}
            </div>

            <div>
              <InputWithIcon
                label="Email Address"
                type="email"
                name="email-address"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<MdOutlineEmail className="h-5 w-5 text-gray-400" />}
              />
              {emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
            </div>

            <div>
              <InputWithIcon
                label="Password"
                type="password"
                name="new-password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={<MdOutlineVisibility className="h-5 w-5 text-gray-400" />}
              />
              {passwordError && <p className="text-red-500 text-xs mt-1">{passwordError}</p>}
            </div>

            <div>
              <InputWithIcon
                label="Confirm Password"
                type="password"
                name="confirm-password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                icon={<MdOutlineVisibility className="h-5 w-5 text-gray-400" />}
              />
              {confirmPasswordError && <p className="text-red-500 text-xs mt-1">{confirmPasswordError}</p>}
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
              <input 
                type="checkbox" 
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" 
              />
              <span className="text-gray-500 text-sm">I agree to the processing of <span className="text-indigo-600 font-medium">Personal data</span></span>
            </div>

            <div className="mt-2">
              <Button type="submit" className="w-full rounded-full shadow-lg shadow-indigo-500/50 py-2 text-base">
                Sign Up
              </Button>
            </div>
          </form>
          
          <p className="text-center text-sm text-gray-600 mt-3">
            Already have an account?
            <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500 ml-1">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;