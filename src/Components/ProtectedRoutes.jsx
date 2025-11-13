// components/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = sessionStorage.getItem('token');
  const user = sessionStorage.getItem('user');

  if (! (token && user) ) {
    // 🚫 Not logged in, redirect to login page
    return <Navigate to="/signin" replace />;
  }

  // ✅ Logged in, render the requested page
  return children;
};

export default ProtectedRoute;
