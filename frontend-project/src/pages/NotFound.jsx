// 404 fallback page for unmatched routes
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
      <p className="text-gray-500 mb-6">Page not found</p>
      <Link to="/employees" className="text-lime-600 hover:underline">Go to Employees</Link>
    </div>
  );
}
