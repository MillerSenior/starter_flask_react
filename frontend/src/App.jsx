import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './components/layout/MainLayout';
import ConnectionStatus from './components/ConnectionStatus';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import AdminSetup from './components/auth/AdminSetup';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import MessagesPage from './pages/MessagesPage';
import AdminPage from './pages/AdminPage';
import ManageUsersPage from './pages/ManageUsersPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        {/* Connection Status Indicator - Shows on app load */}
        <ConnectionStatus showOnLoad={true} persistTime={5000} />
        
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-setup" element={<AdminSetup />} />

          {/* Protected Routes */}
          <Route path="/" element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="contact" element={<Contact />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="admin" element={<AdminPage />} />
            <Route path="admin/users" element={<ManageUsersPage />} />
          </Route>

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;