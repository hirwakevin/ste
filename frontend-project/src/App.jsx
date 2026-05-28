// Root component — checks stored JWT on mount; shows Login or Layout with routes
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Layout from './Layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Employee from './pages/Employee';
import Department from './pages/Department';
import Salary from './pages/Salary';
import Reports from './pages/Reports';
import NotFound from './pages/NotFound';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On mount, verify stored token via GET /me
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }
    axios.get('http://localhost:5000/api/auth/me', {
      headers: { Authorization: 'Bearer ' + token }
    }).then(res => {
      setUser(res.data.user);
    }).catch(() => {
      localStorage.removeItem('token');  // expired/invalid — clear
    }).finally(() => {
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-lime-50">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  // Not logged in — show Login page
  if (!user) {
    return <Login onLogin={(u) => setUser(u)} />;
  }

  // Authenticated — render sidebar layout with nested routes
  return (
    <BrowserRouter>
      <Layout user={user} onLogout={() => setUser(null)}>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employees" element={<Employee />} />
          <Route path="/departments" element={<Department />} />
          <Route path="/salary" element={<Salary />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
