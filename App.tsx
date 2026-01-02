import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import StudentDetails from './pages/StudentDetails';
import AddFunds from './pages/AddFunds';
import Login from './pages/Login';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import AddStudent from './pages/AddStudent';
import { AuthProvider, useAuth } from './AuthContext';

// Wrapper for pages that use the main layout
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Layout>{children}</Layout>
);

// Component to protect routes
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Protected Routes */}
          <Route path="/" element={<ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
          <Route path="/students" element={<ProtectedRoute><AppLayout><StudentDetails /></AppLayout></ProtectedRoute>} />
          <Route path="/add-student" element={<ProtectedRoute><AppLayout><AddStudent /></AppLayout></ProtectedRoute>} />
          <Route path="/add-funds" element={<ProtectedRoute><AppLayout><AddFunds /></AppLayout></ProtectedRoute>} />
          <Route path="/reports" element={<ProtectedRoute><AppLayout><Reports /></AppLayout></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><AppLayout><Settings /></AppLayout></ProtectedRoute>} />
          
          {/* Catch all - Redirect to root (which redirects to login if needed) */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;