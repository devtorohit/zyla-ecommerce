import React from 'react'
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext'
import Loader from '../Loader/Loader';
const AdminProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <Loader />

  if (!user || user.role !== "admin") {
    return <Navigate to="/auth/login" replace />
  }
  return children
}

export default AdminProtectedRoute