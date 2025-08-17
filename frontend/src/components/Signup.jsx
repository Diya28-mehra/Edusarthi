import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import pic5 from "../assets/pic5.jpg"; 

const SignupComponent = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would register the user here
    setIsAuthenticated(true);
    const from = location.state?.from || '/';
    navigate(from, { replace: true });
  };


  const navigate = useNavigate();
  const navigateToLogin = () => {
    navigate('/login');
    console.log("Navigate to login page");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left Section with Image and Quote */}
      <div className="hidden md:flex md:w-1/2 bg-gray-800 relative">
        <img 
          src={pic5}
          alt="Professional background" 
          className="w-full h-full object-cover opacity-90 z-0"
        />
        <div className="absolute top-8 right-8 text-white p-8 z-10 max-w-xs text-right">
          <div className="text-lg font-medium leading-tight">
            "Already on the path to your dream college? Let’s go!"
          </div>
        </div>
        
        <div className="absolute top-8 left-8 text-white">
          <div className="flex items-center">
            <div className="mr-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="24" height="24" rx="4" fill="white" />
                <path d="M6 6H18V18H6V6Z" fill="#6366F1" />
              </svg>
            </div>
            <span className="font-bold text-lg">EduSarthi</span>
          </div>
        </div>
      </div>
      
      {/* Right Section with Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-bold mb-1">Create your account</h2>
          <p className="text-gray-600 mb-8">Join Edusarthi and Your journey continues here.</p>
          
          <div className="space-y-4">            
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">Confirm password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            
            <button
              onClick={handleSubmit}
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 mt-6"
            >
              Create account
            </button>
          </div>
          
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600">Have an account?</span>{" "}
            <button 
              type="button" 
              onClick={navigateToLogin} 
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Log in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default SignupComponent;
