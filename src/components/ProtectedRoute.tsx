import React from 'react';
import { Navigate } from 'react-router-dom';
import { useHospital } from '../context/HospitalContext';
import type { Role } from '../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: Role[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { currentUser } = useHospital();

  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  if (!allowedRoles.includes(currentUser.role)) {
    // Redirect berdasarkan role asli user jika dia nyasar
    if (currentUser.role === 'admin') return <Navigate to="/admin-dashboard" replace />;
    if (currentUser.role === 'doctor') return <Navigate to="/doctor-dashboard" replace />;
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;