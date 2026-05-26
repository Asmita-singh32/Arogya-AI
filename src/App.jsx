import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useUserStore } from './store/userStore';
import Landing from './pages/Landing';
import UserDashboard from './pages/UserDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import './App.css';

// Higher-order component to protect routes
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = useUserStore((state) => state.isLoggedIn);
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

// Higher-order component for public-only routes (login, signup)
const PublicRoute = ({ children }) => {
  const isLoggedIn = useUserStore((state) => state.isLoggedIn);
  return isLoggedIn ? <Navigate to="/dashboard" replace /> : children;
};

function App() {
  const isLoggedIn = useUserStore((state) => state.isLoggedIn);

  return (
    <Router>
      <Routes>
        {/* Marketing Landing with auto-redirect */}
        <Route 
          path="/" 
          element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <Landing />} 
        />
        
        {/* Auth routes - only accessible if NOT logged in */}
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
        
        {/* User Dashboard - Protected */}
        <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
