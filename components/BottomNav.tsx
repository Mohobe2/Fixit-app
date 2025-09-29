import React from 'react';
import Icon from './Icon';

interface BottomNavProps {
  activeView: string;
  setActiveView: (view: string) => void;
  navItems: ('home' | 'jobs' | 'settings')[];
}

const NavItem: React.FC<{ view: string; label: string; icon: string; isActive: boolean; onClick: (view: string) => void; }> = 
({ view, label, icon, isActive, onClick }) => {
  return (
    <button
      onClick={() => onClick(view)}
      className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400 hover:text-blue-600'}`}
    >
      <Icon name={icon} className="w-6 h-6 mb-1" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView, navItems }) => {
  
  const itemDetails = {
    home: { label: 'Home', icon: 'home' },
    jobs: { label: 'Jobs', icon: 'briefcase' },
    settings: { label: 'Settings', icon: 'settings' },
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto h-20 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex justify-around items-center shadow-top">
      {navItems.map(view => (
        <NavItem
          key={view}
          view={view}
          label={itemDetails[view].label}
          icon={itemDetails[view].icon}
          isActive={activeView === view}
          onClick={setActiveView}
        />
      ))}
    </div>
  );
};

export default BottomNav;
