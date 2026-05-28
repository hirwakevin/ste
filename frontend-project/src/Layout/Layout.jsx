// Layout shell — sidebar with brand, Nav component, and logout button
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Nav from '../Components/Nav';
import { LogOut } from 'lucide-react';

export default function Layout({ children, user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    const token = localStorage.getItem('token');
    // Notify backend (fire-and-forget)
    axios.post('http://localhost:5000/api/auth/logout', {}, {
      headers: { Authorization: 'Bearer ' + (token || '') }
    }).catch(() => {});
    localStorage.removeItem('token');
    onLogout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <aside className="fixed top-0 left-0 w-64 h-full bg-white text-green-500 flex flex-col">
        <div className="p-5 border-b border-lime-500">
          <h1 className="text-xl font-bold">SmartPark EPMS</h1>
          <p className="text-sm text-green-400 mt-1">{user?.username}</p>
        </div>
        <Nav />
        <div className="p-3 border-t border-lime-500">
          <button onClick={handleLogout}
            className="flex items-center bg-green-700 gap-3 px-4 py-3 rounded-lg w-full text-left text-gray-700 hover:bg-red-500 transition-all duration-300 hover:cursor-pointer hover:text-white">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
      <main className="ml-64 p-6">{children}</main>
    </div>
  );
}
