import { BrowserRouter, Routes, Route } from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';


import ProtectedRoute from './components/ProtectedRoute';
// import AdminRoute from './components/AdminRoute';
import NotFoundPage from './pages/NotFoundPage';
import Navbar from './components/Nav';
import React from 'react';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <React.StrictMode>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          
        </Routes>
      </BrowserRouter>
    </React.StrictMode>
  );
}
