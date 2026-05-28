// Sidebar navigation — renders NavLink items with lucide-react icons
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Building2, DollarSign, BarChart3 } from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/employees', label: 'Employee', icon: Users },
  { to: '/departments', label: 'Department', icon: Building2 },
  { to: '/salary', label: 'Salary', icon: DollarSign },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
];

export default function Nav() {
  return (
    <nav className="flex-1 p-3">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink key={item.to} to={item.to}
            className={({ isActive }) =>
              'flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition ' +
              (isActive ? 'bg-green-100 text-green-500 font-semibold' : 'text-green-700 hover:bg-green-100')
            }
          >
            <Icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
