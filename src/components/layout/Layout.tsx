// import { useState, useCallback, memo } from 'react';
// import { Outlet, useLocation } from 'react-router-dom';
// import Navbar from './Navbar';
// import ControlBar from './Controlbar';
// import Sidebar from './Sidebar';

// const Layout = memo(() => {
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
//   const location = useLocation();

//   const toggleSidebar = useCallback(() => {
//     setSidebarCollapsed(prev => !prev);
//   }, []);

//   // Get page title from route
//   const getPageTitle = () => {
//     const path = location.pathname;
//     if (path.includes('dashboard')) return 'Dashboard';
//     if (path.includes('jobs')) return 'Job Postings';
//     if (path.includes('referrals')) return 'Referrals';
//     if (path.includes('inventory')) return 'Inventory Management';
//     return 'Employee Portal';
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       {/* Top Navbar (RxBenefits Green) */}
//       <Navbar />

//       {/* Control Bar (White with Hamburger) */}
//       <ControlBar onToggleSidebar={toggleSidebar} title={getPageTitle()} />

//       {/* Sidebar */}
//       <Sidebar isCollapsed={sidebarCollapsed} />

//       {/* Main Content */}
//       <main
//         className={`
//           pt-24 transition-all duration-300
//           ${sidebarCollapsed ? 'pl-14' : 'pl-60'}
//         `}
//       >
//         <div className="p-6">
//           <Outlet />
//         </div>
//       </main>
//     </div>
//   );
// });

// Layout.displayName = 'Layout';

// export default Layout;

import { useState, useCallback, memo, useMemo } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { 
  Search, Bell, Settings, User, Menu,
  LayoutDashboard, Briefcase, Users, Package, ChevronRight, Home
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

// ============== BREADCRUMB ==============
interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb = memo(({ items }: BreadcrumbProps) => {
  return (
    <nav className="flex items-center gap-2 text-sm mb-4 flex-wrap">
      <Link to="/dashboard" className="text-[#545b64] hover:text-[#16191f] transition-colors">
        <Home className="h-4 w-4" />
      </Link>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <div key={index} className="flex items-center gap-2">
            <ChevronRight className="h-4 w-4 text-[#aab7b8]" />
            {isLast || !item.path ? (
              <span className="text-[#16191f] font-medium">{item.label}</span>
            ) : (
              <Link to={item.path} className="text-[rgb(0,128,77)] hover:underline">
                {item.label}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
});
Breadcrumb.displayName = 'Breadcrumb';

// ============== NAVBAR (Top Green Bar) ==============
const Navbar = memo(() => {
  const { user, logout } = useAuthStore();

  return (
    <nav className="bg-[rgb(0,128,77)] fixed top-0 left-0 right-0 z-50 h-[52px]">
      <div className="h-full flex items-center justify-between px-4">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <div className="h-8 w-8 bg-white rounded flex items-center justify-center shrink-0">
              <span className="text-sm font-bold text-[rgb(0,128,77)]">RxB</span>
            </div>
            <span className="text-white font-medium text-sm hidden sm:block">Employee Portal</span>
          </Link>

          {/* Search - Desktop */}
          <div className="hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="bg-white/95 text-gray-900 placeholder-gray-400 text-sm pl-9 pr-3 py-1.5 rounded-sm w-64 lg:w-80 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button className="p-2 rounded text-white hover:bg-white/10 transition-colors">
            <Bell className="h-5 w-5" />
          </button>
          <button className="p-2 rounded text-white hover:bg-white/10 transition-colors hidden sm:block">
            <Settings className="h-5 w-5" />
          </button>

          <div className="h-6 w-px bg-white/20 mx-1 hidden sm:block" />

          {/* User Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-white/10 text-white transition-colors">
              <div className="h-7 w-7 bg-white/20 rounded-full flex items-center justify-center">
                <User className="h-4 w-4" />
              </div>
              <span className="text-sm hidden sm:block">{user?.full_name || 'User'}</span>
            </button>

            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-sm shadow-lg border border-[#eaeded] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <div className="p-3 border-b border-[#eaeded]">
                <p className="text-sm font-medium text-[#16191f]">{user?.full_name}</p>
                <p className="text-xs text-[#545b64]">{user?.email}</p>
              </div>
              <div className="py-1">
                <button className="w-full text-left px-4 py-2 text-sm text-[#16191f] hover:bg-[#f2f3f3]">My Profile</button>
                <button className="w-full text-left px-4 py-2 text-sm text-[#16191f] hover:bg-[#f2f3f3]">Settings</button>
                <div className="border-t border-[#eaeded] my-1" />
                <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-[#c0392b] hover:bg-red-50">Sign Out</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
});
Navbar.displayName = 'Navbar';

// ============== CONTROL BAR (White bar with hamburger + title) ==============
interface ControlBarProps {
  onToggleSidebar: () => void;
  title: string;
}

const ControlBar = memo(({ onToggleSidebar, title }: ControlBarProps) => {
  return (
    <div className="bg-white border-b border-[#eaeded] fixed top-[52px] left-0 right-0 z-40 h-12">
      <div className="h-full flex items-center px-4 gap-3">
        {/* Hamburger Menu */}
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded hover:bg-[#f2f3f3] text-[#545b64] transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Page Title */}
        <h1 className="text-lg font-normal text-[#16191f]">{title}</h1>
      </div>
    </div>
  );
});
ControlBar.displayName = 'ControlBar';

// ============== SIDEBAR ==============
interface SidebarProps {
  isCollapsed: boolean;
  onClose: () => void;
}

const Sidebar = memo(({ isCollapsed, onClose }: SidebarProps) => {
  const { user } = useAuthStore();

  const menuItems = useMemo(() => [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'hr', 'hiring_manager', 'employee', 'inventory_manager'] },
    { name: 'Job Postings', path: '/jobs', icon: Briefcase, roles: ['admin', 'hr', 'hiring_manager', 'employee'] },
    { name: 'Referrals', path: '/referrals', icon: Users, roles: ['admin', 'hr', 'hiring_manager', 'employee'] },
    { name: 'Inventory', path: '/inventory', icon: Package, roles: ['admin', 'inventory_manager'] },
  ], []);

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => user?.role && item.roles.includes(user.role));
  }, [menuItems, user?.role]);

  return (
    <>
      {/* Mobile Overlay */}
      {!isCollapsed && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={onClose} />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-[100px] left-0 bottom-0 bg-white border-r border-[#eaeded] z-30
          transition-all duration-300 ease-in-out overflow-y-auto
          ${isCollapsed 
            ? '-translate-x-full lg:translate-x-0 lg:w-[60px]' 
            : 'translate-x-0 w-[240px]'
          }
        `}
      >
        <div className="py-4">
          <h3 className={`font-bold text-[#545b64] mb-3 px-4 text-xs uppercase tracking-wider ${isCollapsed ? 'lg:hidden' : ''}`}>
            Navigation
          </h3>
          <nav className="space-y-1">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) => `
                    flex items-center gap-3 py-2.5 text-sm transition-colors relative
                    ${isCollapsed ? 'justify-center px-2' : 'px-4'}
                    ${isActive 
                      ? 'bg-[rgba(0,128,77,0.08)] text-[rgb(0,128,77)] font-medium' 
                      : 'text-[#545b64] hover:bg-[#f2f3f3] hover:text-[#16191f]'
                    }
                  `}
                  title={isCollapsed ? item.name : undefined}
                >
                  {({ isActive }) => (
                    <>
                      {/* Active indicator bar */}
                      {isActive && (
                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[rgb(0,128,77)]" />
                      )}
                      <Icon className="h-5 w-5 shrink-0" strokeWidth={1.5} />
                      <span className={isCollapsed ? 'lg:hidden' : ''}>{item.name}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
});
Sidebar.displayName = 'Sidebar';

// ============== LAYOUT ==============
const Layout = memo(() => {
  // Sidebar starts OPEN (not collapsed)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed(prev => !prev);
  }, []);

  const closeSidebar = useCallback(() => {
    // Only close on mobile
    if (window.innerWidth < 1024) {
      setSidebarCollapsed(true);
    }
  }, []);

  // Get page title from route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('dashboard')) return 'Dashboard';
    if (path.includes('jobs')) return 'Job Postings';
    if (path.includes('referrals/new') || path.includes('referrals/create')) return 'Create Referral';
    if (path.includes('referrals')) return 'Referrals';
    if (path.includes('inventory')) return 'Inventory Management';
    return 'Employee Portal';
  };

  return (
    <div className="min-h-screen bg-[#ffffff] font-sans">
      {/* Top Navbar (Green) */}
      <Navbar />

      {/* Control Bar (White with Hamburger + Title) */}
      <ControlBar onToggleSidebar={toggleSidebar} title={getPageTitle()} />

      {/* Sidebar */}
      <Sidebar isCollapsed={sidebarCollapsed} onClose={closeSidebar} />

      {/* Main Content */}
      <main
        className={`
          pt-[100px] min-h-screen transition-all duration-300
          ${sidebarCollapsed ? 'lg:pl-[60px]' : 'lg:pl-[240px]'}
        `}
      >
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-[1400px] mx-auto">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer 
        className={`
          bg-white border-t border-[#eaeded] py-4 px-6 text-xs text-[#545b64] 
          flex flex-col sm:flex-row justify-between gap-2
          transition-all duration-300
          ${sidebarCollapsed ? 'lg:pl-[60px]' : 'lg:pl-[240px]'}
        `}
      >
        <div className="flex gap-4 flex-wrap">
          <span className="hover:underline cursor-pointer">Feedback</span>
          <span className="hover:underline cursor-pointer">Support</span>
          <span className="hover:underline cursor-pointer">Privacy</span>
        </div>
        <div>© 2024, RxBenefits Employee Portal</div>
      </footer>
    </div>
  );
});

Layout.displayName = 'Layout';

export default Layout;