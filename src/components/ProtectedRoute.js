import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, onAuthRequired }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    // Trigger auth modal instead of redirecting
    if (onAuthRequired) {
      onAuthRequired();
    }
    return null; // Don't render the protected content
  }

  return children;
};

export default ProtectedRoute;