import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../assets/logo.png'; 
import SaffronImage from '../assets/image5.png'; // Make sure this path is correct for your saffron image
import Button from '../components/Button';
import { FaEye, FaEyeSlash, FaCheckCircle, FaArrowLeft } from 'react-icons/fa'; // Added FaArrowLeft

function CreateNewPasswordPage() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const navigate = useNavigate();
  const activeInputRef = useRef(null);

  const numpadButtons = [
    '1', '2', '3',
    '4', '5', '6',
    '7', '8', '9',
    '', '0', 'delete'
  ];

  const handleNumpadClick = (key) => {
    if (key === 'delete') {
      // Logic for delete button
      if (activeInputRef.current) {
        const input = activeInputRef.current;
        const start = input.selectionStart;
        const end = input.selectionEnd;
        const value = input.value;
        const newValue = value.substring(0, start - 1) + value.substring(end);
        
        if (input.name === 'newPassword') {
          setNewPassword(newValue);
        } else if (input.name === 'confirmPassword') {
          setConfirmPassword(newValue);
        }

        setTimeout(() => {
          input.selectionStart = input.selectionEnd = start - 1;
        }, 0);
      }
      return;
    }
    
    // Ignore empty key
    if (key === '' || key === '>') {
      return;
    }

    if (activeInputRef.current) {
      const input = activeInputRef.current;
      const start = input.selectionStart;
      const end = input.selectionEnd;
      const value = input.value;
      const newValue = value.substring(0, start) + key + value.substring(end);
      
      if (input.name === 'newPassword') {
        setNewPassword(newValue);
      } else if (input.name === 'confirmPassword') {
        setConfirmPassword(newValue);
      }
      
      setTimeout(() => {
        input.selectionStart = input.selectionEnd = start + 1;
      }, 0);
    }
  };

  const handleFocus = (e) => {
    activeInputRef.current = e.target;
  };

  const handleContinue = (e) => {
    e.preventDefault();
    if (!newPassword || !confirmPassword) {
      setError('Both password fields are required.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setError('');
    console.log('Password set successfully!');
    setShowSuccessModal(true); // Show success modal instead of navigating
  };

  const handleModalContinue = () => {
    navigate('/login'); // Redirect to login page
  };
  
  const handleBack = () => {
    setShowSuccessModal(false); // Close the modal
  };

  return (
    <div className="flex w-full min-h-screen font-sans lg:flex-row">
      
      {/* Left side content as per image */}
      <div className="hidden lg:flex w-1/2 min-h-screen bg-white flex-col items-center justify-center p-8">
        <div className="flex items-center gap-2 mb-4 -mt-20">
          <img src={Logo} alt="Local Flavors Logo" className="h-8 w-auto" />
          <h1 className="text-3xl font-bold text-[#4F46E5]">Local Flavors</h1>
        </div>
        <p className="mt-10 text-sm text-gray-500 max-w-sm text-center leading-relaxed">
          simply dummy text of the printing and typesetting industry. lorem ipsum has been the industry standard dummy text ever since the 4535 when on unknown printer.
        </p>
        <img
          src={SaffronImage}
          alt="Saffron bowl"
          className="w-full h-auto object-contain max-w-md mt-15" 
        />
      </div>

      {/* Right side password creation form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="bg-white w-full max-w-md p-6 rounded-2xl flex flex-col items-center my-auto relative">
          
          <div className="text-left mb-6 w-full">
            <h1 className="text-2xl font-bold text-[#111827]">Create New Password</h1>
            <p className="text-sm text-gray-500 mt-2">Your new password must be unique from those previously used.</p>
          </div>

          <form onSubmit={handleContinue} className="flex flex-col items-center gap-y-4 w-full">
            
            {/* New Password Input */}
            <div className="flex flex-col gap-y-1 w-full max-w-sm">
              <label htmlFor="newPassword" className="text-sm font-medium text-gray-700">New Password</label>
              <div className="relative">
                <input
                  ref={activeInputRef}
                  onFocus={handleFocus}
                  type={showNewPassword ? "text" : "password"}
                  id="newPassword"
                  name="newPassword"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter Password"
                  className="w-full p-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 placeholder-gray-400"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 focus:outline-none"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div className="flex flex-col gap-y-1 w-full max-w-sm">
              <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">Confirm Password</label>
              <div className="relative">
                <input
                  ref={activeInputRef}
                  onFocus={handleFocus}
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Enter Confirm Password"
                  className="w-full p-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:border-indigo-500 placeholder-gray-400"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 focus:outline-none"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {error && <p className="text-red-500 text-xs mt-2">{error}</p>}
            
            <div className="mt-4 w-full max-w-sm">
              <Button type="submit" className="w-full rounded-2xl shadow-lg shadow-indigo-500/50">
                Continue
              </Button>
            </div>
          </form>

          {/* Numpad section */}
          <div className="mt-6 grid grid-cols-3 gap-2 w-full max-w-sm mx-auto">
            {numpadButtons.map((key) => (
              <button
                key={key}
                onClick={() => handleNumpadClick(key)}
                className={`py-3 rounded-lg text-sm font-semibold transition-colors
                  ${key === 'delete' ? 'bg-gray-100 text-gray-800 hover:bg-gray-200' : key === '' ? 'invisible' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
              >
                {key === 'delete' ? '⌫' : key}
              </button>
            ))}
          </div>
          
        </div>

        {/* Success Modal */}
        {showSuccessModal && (
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center backdrop-blur-sm bg-gray-800/30">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center w-full max-w-xs mx-auto relative">
              <button
                onClick={handleBack}
                className="absolute top-4 left-4 p-2 rounded-full text-gray-600 hover:bg-gray-200"
              >
                <FaArrowLeft />
              </button>
              <div className="text-green-500 text-4xl mb-4 flex justify-center">
                <FaCheckCircle />
              </div>
              <h2 className="text-xl font-bold mb-2">Successfully Password Updated.</h2>
              <p className="text-gray-500 text-sm mb-4">
                Your password has been changed successfully. Use your new password to sign up.
              </p>
              <Button
                onClick={handleModalContinue}
                className="w-full rounded-2xl shadow-lg shadow-indigo-500/50"
              >
                Continue with Sign Up
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CreateNewPasswordPage;