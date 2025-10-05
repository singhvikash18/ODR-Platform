import React, { useState } from 'react';
import { Menu, X, Scale, User, LogOut, MessageSquare, Video, FileText, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onNavigate, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <button 
              onClick={() => onNavigate('landing')}
              className="flex items-center space-x-2"
            >
              <Scale className="w-8 h-8 text-indigo-600" />
              <span className="text-xl font-bold text-gray-900">LexODR</span>
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {user ? (
              <>
                <button 
                  onClick={() => onNavigate(user.role === 'admin' ? 'admin-dashboard' : user.role === 'mediator' ? 'mediator-dashboard' : 'user-dashboard')}
                  className="text-gray-700 hover:text-indigo-600 transition-colors"
                >
                  Dashboard
                </button>
                <button 
                  onClick={() => onNavigate('create-dispute')}
                  className="text-gray-700 hover:text-indigo-600 transition-colors"
                >
                  New Case
                </button>
                <button 
                  onClick={() => onNavigate('chat-room')}
                  className="text-gray-700 hover:text-indigo-600 transition-colors flex items-center space-x-1"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Messages</span>
                </button>
                <button className="text-gray-700 hover:text-indigo-600 transition-colors flex items-center space-x-1">
                  <Video className="w-4 h-4" />
                  <span>Video</span>
                </button>
                <button className="text-gray-700 hover:text-indigo-600 transition-colors flex items-center space-x-1">
                  <FileText className="w-4 h-4" />
                  <span>Cases</span>
                </button>
                <div className="relative group">
                  <button className="flex items-center space-x-1 text-gray-700 hover:text-indigo-600 transition-colors">
                    <User className="w-5 h-5" />
                    <span>{user.name}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <button 
                      onClick={() => onNavigate('profile')}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </button>
                    <button 
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </button>
                    <button 
                      onClick={onLogout}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <button 
                  onClick={() => onNavigate('login')}
                  className="text-gray-700 hover:text-indigo-600 transition-colors"
                >
                  Login
                </button>
                <button 
                  onClick={() => onNavigate('register')}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
                >
                  Get Started
                </button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-indigo-600 focus:outline-none focus:text-indigo-600"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            {user ? (
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button 
                  onClick={() => onNavigate(user.role === 'admin' ? 'admin-dashboard' : user.role === 'mediator' ? 'mediator-dashboard' : 'user-dashboard')}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md w-full text-left"
                >
                  Dashboard
                </button>
                <button 
                  onClick={() => onNavigate('create-dispute')}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md w-full text-left"
                >
                  New Case
                </button>
                <button 
                  onClick={() => onNavigate('chat-room')}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md w-full text-left"
                >
                  Messages
                </button>
                <button 
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md w-full text-left"
                >
                  Cases
                </button>
                <button 
                  onClick={() => onNavigate('profile')}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md w-full text-left"
                >
                  Profile
                </button>
                <button 
                  onClick={onLogout}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md w-full text-left"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button 
                  onClick={() => onNavigate('login')}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-md w-full text-left"
                >
                  Login
                </button>
                <button 
                  onClick={() => onNavigate('register')}
                  className="block px-3 py-2 text-base font-medium bg-indigo-600 text-white hover:bg-indigo-700 rounded-md w-full text-left"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;