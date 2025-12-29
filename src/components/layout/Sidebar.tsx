import { memo, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Users, Package } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

interface SidebarProps {
  isCollapsed: boolean;
}

const Sidebar = memo(({ isCollapsed }: SidebarProps) => {
  const { user } = useAuthStore();

  const menuItems = useMemo(() => [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: <LayoutDashboard className="h-5 w-5" />,
      roles: ['admin', 'hr', 'hiring_manager', 'employee', 'inventory_manager'],
    },
    {
      name: 'Job Postings',
      path: '/jobs',
      icon: <Briefcase className="h-5 w-5" />,
      roles: ['admin', 'hr', 'hiring_manager', 'employee'],
    },
    {
      name: 'Referrals',
      path: '/referrals',
      icon: <Users className="h-5 w-5" />,
      roles: ['admin', 'hr', 'hiring_manager', 'employee'],
    },
    {
      name: 'Inventory',
      path: '/inventory',
      icon: <Package className="h-5 w-5" />,
      roles: ['admin', 'inventory_manager'],
    },
  ], []);

  const filteredMenuItems = useMemo(() => {
    return menuItems.filter(item =>
      user?.role && item.roles.includes(user.role)
    );
  }, [menuItems, user?.role]);

  return (
    <aside
      className={`
        fixed top-24 left-0 bottom-0 bg-white border-r border-gray-200 z-10
        transition-all duration-300 ease-in-out
        ${isCollapsed ? 'w-14' : 'w-60'}
      `}
    >
      <nav className={`${isCollapsed ? 'p-1' : 'p-4'}`}>
        <div className="space-y-1">
          {filteredMenuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              title={isCollapsed ? item.name : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded transition-colors ${
                  isCollapsed ? 'justify-center p-3' : 'px-3 py-2'
                } ${
                  isActive
                    ? 'bg-rxb-50 text-rxb-600'
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
            >
              {item.icon}
              {!isCollapsed && <span className="text-sm">{item.name}</span>}
            </NavLink>
          ))}
        </div>
      </nav>
    </aside>
  );
});

Sidebar.displayName = 'Sidebar';

export default Sidebar;