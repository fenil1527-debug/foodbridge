import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { currentUser, userRole } = useAuth();

  // Check for mock environment to bypass auth for testing
  const isMock = import.meta.env.VITE_FIREBASE_PROJECT_ID === 'mock_project' || !import.meta.env.VITE_FIREBASE_PROJECT_ID;

  if (!currentUser && !isMock) {
    return <Navigate to="/login" replace />;
  }

  if (!isMock && allowedRoles && !allowedRoles.includes(userRole)) {
    const fallbackPath = userRole ? `/${userRole.toLowerCase()}-dashboard` : '/';
    return <Navigate to={fallbackPath} replace />;
  }

  return children;
};
