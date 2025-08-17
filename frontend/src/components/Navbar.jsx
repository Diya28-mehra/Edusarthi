// src/components/Navbar.jsx
import React from "react";
import logo from "../assets/logo.png"; // Make sure this path is correct
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
      <nav className="flex justify-between items-center px-8 py-4 shadow-md bg-white">
        {/* Logo */}
        <div className="flex items-center space-x-2">
            <img src={logo} alt="Edusarthi Logo" className="h-10 w-auto" />
          <span className="text-xl font-bold text-golden-700">EDUSARTHI</span>
        </div>
  
        {/* Links */}
        <div className="space-x-6 text-gray-700 text-lg font-medium hidden md:flex">
          <Link to="/" className="text-golden-700 hover:text-black">
            Home
          </Link>          
          <a href="#">Courses</a>
          <a href="#">Colleges</a>
          <a href="#">Scholarships</a>
        </div>
  
        {/* Right Side (Search + Auth Buttons) */}
        <div className="space-x-4">
          <Link to="/login" className="text-sm text-gray-600 hover:text-black">
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-black text-white px-4 py-2 rounded text-sm hover:bg-gray-800"
          >
            Sign Up
          </Link>
        </div>
      </nav>
    );
  };
  
export default Navbar;
