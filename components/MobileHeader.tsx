import React from 'react';
import Icon from './Icon';

interface MobileHeaderProps {
  title: string;
  // FIX: Added onLogout prop to resolve type errors in parent components and provide a logout action.
  onLogout: () => void;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({ title, onLogout }) => {
  return (
    <header className="flex-shrink-0 bg-white dark:bg-gray-800 h-20 flex items-center justify-center px-4 border-b border-gray-200 dark:border-gray-700 relative">
      <h1 className="text-xl font-bold text-gray-900 dark:text-white text-center">{title}</h1>
      <button onClick={onLogout} className="absolute right-4 p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200" aria-label="Logout">
        <Icon name="logout" className="w-6 h-6" />
      </button>
    </header>
  );
};

export default MobileHeader;
