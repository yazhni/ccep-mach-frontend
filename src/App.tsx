import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Navbar from './components/Navbar.tsx';
import Register from './components/Register.tsx';
import Login from './components/Login.tsx';
import GoalsPage from './components/HealthGoalForm.tsx';

export default function App() {
  const token = localStorage.getItem('token');

  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Navigate to={token ? "/goals" : "/login"} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/goals" element={token ? <GoalsPage /> : <Navigate to="/login" />} />
        </Routes>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  );
}
