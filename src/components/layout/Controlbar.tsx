import { memo } from 'react';
import { Menu } from 'lucide-react';

interface ControlBarProps {
  onToggleSidebar: () => void;
  title: string;
}

const ControlBar = memo(({ onToggleSidebar, title }: ControlBarProps) => {
  return (
    <div className="bg-white border-b border-gray-200 fixed top-13 left-0 right-0 z-20 h-12">
      <div className="h-full flex items-center px-4 gap-3">
        {/* Hamburger Menu */}
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded hover:bg-gray-100 text-gray-600"
          aria-label="Toggle sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Page Title */}
        <h1 className="text-lg font-normal text-gray-900">{title}</h1>
      </div>
    </div>
  );
});

ControlBar.displayName = 'ControlBar';

export default ControlBar;