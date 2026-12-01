import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Authlayout from './Features/Auth/AuthLayout/Authlayout';
import Login from './Features/Auth/Login/Login';
import Signup from './Features/Auth/Signup/Signup';
import Loader from './Components/Loader/Loader';
import { useAuth } from './Context/AuthContext';
import Dashboard from './Components/Dashboard/Dashboard';
import ServerError from './Components/ErrorPage/ServerError';
import AuthGuard from './Components/AuthGuard/AuthGuard';
import AdminDashboard from './Components/AdminDashboard/AdminDashboard';
import AdminProtectedRoute from './Components/AdminProtectedRoute/AdminProtectedRoute'
import CategoryManagmentPage from './Components/AdminDashboard/Components/CategoryManagment/CategoryManagmentPage';

const App = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isErrorPage = location.pathname === '/server-error';

  // 🔄 1. Jab tak token verification (chekAuth) chal raha hai, tab tak Loader hold rahega
  useEffect(() => {
    if (!loading && !user) {
      const wasLoggedIn = localStorage.getItem('wasLoggedIn') === 'true';

      // 🔥 MAGIC BINGO LEVEL LOGIC:
      // Agar backend se user null aaya aur localstorage bolta hai ki bande ne pehle login kiya tha...
      // Iska matlab uska token pakka expire ya delete hua hai!
      if (wasLoggedIn) {
        localStorage.removeItem('wasLoggedIn'); // Ek baar use karne ke baad saaf kar do

        // Use turant login page par phek do is param ke sath, jisse tumhara AuthContext wala useEffect trigger ho jaye!
        navigate('/auth/login?session=expired', { replace: true });
      }
    }
  }, [loading, user, navigate]);

  if (isErrorPage) {
    return <ServerError />;
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <Routes>
      {/* 🧭 Base Path Check: 
          - Agar user logged in hai, toh direct Dashboard user profile ke sath.
          - Agar naya guest user hai, toh direct Guest Dashboard bina kisi toaster pange ke! */}
      <Route
        path='/'
        element={<Navigate to="/dashboard" replace />}
      />

      {/* 🔓 Public Auth Routes */}
      <Route path='/auth' element={user ? <Navigate to="/dashboard" replace /> : <Authlayout />}>
        <Route path='login' element={<Login />} />
        <Route path='signup' element={<Signup />} />
      </Route>

      {/* 💻 Dashboard Page (Hybrid UI for both Guest & Alex) */}
      <Route
        path="/dashboard"
        element={
          <AuthGuard>
            {user && user.role === "admin"
              ? <Navigate to="/admin" replace />
              : <Dashboard />}
          </AuthGuard>
        }
      />

      {/* 🔒 Super Secure Enclosed Enterprise Admin Control Panel Area */}
      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <AdminDashboard />
          </AdminProtectedRoute>
        }
      >
        <Route
          index
          element={<Navigate to="overview" replace />}
        />
        <Route
          path="overview"
          element={
            <div style={{ padding: "30px" }}>
              <h1>Welcome Admin 👋</h1>
              <p>Overview Dashboard</p>
            </div>
          }
        />
        <Route
          path="categories"
          element={<CategoryManagmentPage/>}
        />
      </Route>
      
      {/* Fallback routes */}
      <Route path='/server-error' element={<ServerError />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;