import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import CustomerDashboard from './pages/dashboards/CustomerDashboard';
import InstructorDashboard from './pages/dashboards/InstructorDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';

const ProtectedRoute: React.FC<{ children: React.ReactNode, allowedUserTypes: string[] }> = ({ 
  children, 
  allowedUserTypes 
}) => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (!allowedUserTypes.includes(user.userType)) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <Routes>
              <Route path="/" element={<><Home /><Footer /></>} />
              <Route path="/about" element={<><About /><Footer /></>} />
              <Route path="/services" element={<><Services /><Footer /></>} />
              <Route path="/contact" element={<><Contact /><Footer /></>} />
              <Route path="/login" element={<><Login /><Footer /></>} />
              <Route path="/signup" element={<><Signup /><Footer /></>} />
              
              <Route 
                path="/customer-dashboard" 
                element={
                  <ProtectedRoute allowedUserTypes={['Customer']}>
                    <CustomerDashboard />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/instructor-dashboard" 
                element={
                  <ProtectedRoute allowedUserTypes={['Instructor']}>
                    <InstructorDashboard />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/admin-dashboard" 
                element={
                  <ProtectedRoute allowedUserTypes={['Admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;