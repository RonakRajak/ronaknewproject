import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary">Study Platform</Link>
        <div className="flex items-center space-x-4">
          <Link to="/" className="hover:text-primary-light">Home</Link>
          {user ? (
            <> 
              <Link to="/dashboard" className="hover:text-primary-light">My Courses</Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="hover:text-primary-light">Admin Panel</Link>
              )}
              <button onClick={handleLogout} className="text-red-500 hover:underline">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-primary-light">Login</Link>
              <Link to="/register" className="hover:text-primary-light">Register</Link>
            </>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;