// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Body from './components/Body';
import LoginComponent from './components/Login';
import SignupComponent from './components/Signup';
import StudentRegistrationForm from './components/Form';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      <Routes>
        <Route path="/" element={<Body isAuthenticated={isAuthenticated} />} />
        <Route 
          path="/login" 
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <LoginComponent setIsAuthenticated={setIsAuthenticated} />
            )
          } 
        />
        <Route 
          path="/signup" 
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <SignupComponent setIsAuthenticated={setIsAuthenticated} />
            )
          } 
        />
        <Route 
          path="/student-registration" 
          element={
            isAuthenticated ? (
              <StudentRegistrationForm />
            ) : (
              <Navigate to="/login" state={{ from: '/student-registration' }} replace />
            )
          } 
        />
      </Routes>
    </Router>
  );
};

export default App;
