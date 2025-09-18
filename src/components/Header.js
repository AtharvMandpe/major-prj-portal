import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, User, LogOut, Shield, FileText, Users } from 'lucide-react';

const Header = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case 'buyer':
        return <User className="w-5 h-5" />;
      case 'seller':
        return <FileText className="w-5 h-5" />;
      case 'inspector':
        return <Shield className="w-5 h-5" />;
      default:
        return <Users className="w-5 h-5" />;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'buyer':
        return 'text-blue-600';
      case 'seller':
        return 'text-green-600';
      case 'inspector':
        return 'text-purple-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800">BlockLand</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-600 hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/lands" className="text-gray-600 hover:text-primary transition-colors">
              Properties
            </Link>
            {user && (
              <Link to={`/${user.role}/dashboard`} className="text-gray-600 hover:text-primary transition-colors">
                Dashboard
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1 rounded bg-gray-100">
                  {getRoleIcon(user.role)}
                  <span className="text-sm font-medium capitalize text-gray-700">{user.role}</span>
                </div>
                <span className="text-gray-700 font-medium text-sm">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 px-2 py-1 text-gray-600 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn btn-outline">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
