// Login page — split-card layout: green brand panel (left) + login form (right)
import { useState } from 'react';
import axios from 'axios';
import { Car, User, Lock } from 'lucide-react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
      localStorage.setItem('token', res.data.token);
      onLogin(res.data.user);
    } catch {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="flex w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Left — brand welcome panel */}
        <div className="w-1/2 bg-gradient-to-br from-green-500 to-lime-700 flex flex-col items-center justify-center p-12 text-white">
          <Car size={80} className="mb-6" />
          <h1 className="text-4xl font-bold mb-4">SmartPark</h1>
          <p className="text-xl text-lime-100 text-center max-w-sm">
            Employee Payroll Management System
          </p>
        </div>
        {/* Right — sign-in form */}
        <div className="w-1/2 flex items-center justify-center p-8">
          <div className="w-full max-w-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back</h2>
            <p className="text-gray-500 mb-8">Sign in to your account</p>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">{error}</div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-medium mb-2">Username</label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                    placeholder="Enter username" required />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-transparent"
                    placeholder="Enter password" required />
                </div>
              </div>
              <button type="submit"
                className="w-full bg-lime-600 text-white py-2.5 rounded-lg hover:bg-green-700 transition-all cursor-pointer hover:scale-110 hover:font-bold font-medium">
                Sign In
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
