import { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, HelpCircle, Settings, Search, User } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const Navbar = memo(() => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    // <nav className="bg-green-800 fixed top-0 left-0 right-0 z-30 h-12">
    <nav className="fixed top-0 left-0 right-0 z-30 h-13 bg-[rgb(0,128,77)]">

      <div className="h-full flex items-center justify-between px-4">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-white rounded flex items-center justify-center">
              <span className="text-sm font-bold text-rxb-500">RxB</span>
            </div>
            <span className="text-white font-medium text-sm hidden sm:block">Employee Portal</span>
          </div>

          {/* Search */}
          <div className="hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="bg-white text-gray-900 placeholder-gray-400 text-sm pl-9 pr-3 py-1.5 rounded w-80 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Icons */}
          <button className="p-2 rounded text-white hover:bg-white/10">
            <Bell className="h-5 w-5" />
          </button>
          <button className="p-2 rounded text-white hover:bg-white/10">
            <HelpCircle className="h-5 w-5" />
          </button>
          <button className="p-2 rounded text-white hover:bg-white/10">
            <Settings className="h-5 w-5" />
          </button>

          {/* Divider */}
          <div className="h-6 w-px bg-white/20 mx-1"></div>

          {/* User Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-white/10 text-white">
              <div className="h-7 w-7 bg-white/20 rounded-full flex items-center justify-center">
                <User className="h-4 w-4" />
              </div>
              <span className="text-sm hidden sm:block">{user?.full_name}</span>
            </button>

            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-56 bg-white rounded shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <div className="p-3 border-b border-gray-200">
                <p className="text-sm font-medium text-gray-900">{user?.full_name}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
              <div className="py-1">
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  My Profile
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                  Settings
                </button>
                <div className="border-t border-gray-200 my-1"></div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
});

Navbar.displayName = 'Navbar';

export default Navbar;