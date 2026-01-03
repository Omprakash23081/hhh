// src/utils/AuthRedirect.tsx

import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Custom hook to check authentication
const useAuth = () => {
  const token = sessionStorage.getItem('accessToken');
  return !!token; // Returns true if token exists, false otherwise
};

const AuthRedirect: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useAuth();
  
  useEffect(() => {
    // Redirect logic based on the route and authentication status
    const publicRoutes = ['/sign-in', '/404']; // Public routes that don't require authentication

    if (!isAuthenticated && !publicRoutes.includes(location.pathname)) {
      // If not authenticated and trying to access a protected route, redirect to sign-in
      navigate('/sign-in');
    } else if (isAuthenticated && location.pathname === '/sign-in') {
      // If authenticated and trying to access sign-in page, redirect to home
      navigate('/');
    }
  }, [isAuthenticated, location.pathname, navigate]);

  return null; 
};

export default AuthRedirect;
