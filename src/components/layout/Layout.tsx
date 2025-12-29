import { useState, useCallback, memo } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import ControlBar from './Controlbar';
import Sidebar from './Sidebar';

const Layout = memo(() => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed(prev => !prev);
  }, []);

  // Get page title from route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('dashboard')) return 'Dashboard';
    if (path.includes('jobs')) return 'Job Postings';
    if (path.includes('referrals')) return 'Referrals';
    if (path.includes('inventory')) return 'Inventory Management';
    return 'Employee Portal';
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Navbar (RxBenefits Green) */}
      <Navbar />

      {/* Control Bar (White with Hamburger) */}
      <ControlBar onToggleSidebar={toggleSidebar} title={getPageTitle()} />

      {/* Sidebar */}
      <Sidebar isCollapsed={sidebarCollapsed} />

      {/* Main Content */}
      <main
        className={`
          pt-24 transition-all duration-300
          ${sidebarCollapsed ? 'pl-14' : 'pl-60'}
        `}
      >
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
});

Layout.displayName = 'Layout';

export default Layout;