import React from 'react';
import Icon from './Icon';
import { View } from '../AdminApp';

interface NavLinkProps {
    icon: string;
    label: string;
    view: View;
    activeView: View;
    onClick: (view: View) => void;
}

const NavLink: React.FC<NavLinkProps> = ({ icon, label, view, activeView, onClick }) => {
    const isActive = view === activeView;
    return (
        <button
            onClick={() => onClick(view)}
            className={`w-full flex items-center px-4 py-3 text-lg rounded-lg transition-colors duration-200 text-left ${
              isActive
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
        >
            <Icon name={icon} className="w-6 h-6 mr-4" />
            <span>{label}</span>
        </button>
    );
};

interface SidebarProps {
    activeView: View;
    setActiveView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="w-64 bg-gray-800 text-white flex-shrink-0 flex-col hidden lg:flex">
      <div className="h-20 flex items-center justify-center bg-gray-900">
        <h1 className="text-2xl font-bold text-white">FixIt Now</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        <NavLink icon="dashboard" label="Dashboard" view="dashboard" activeView={activeView} onClick={setActiveView} />
        <NavLink icon="users" label="User Management" view="users" activeView={activeView} onClick={setActiveView} />
        <NavLink icon="cms" label="Content (CMS)" view="cms" activeView={activeView} onClick={setActiveView} />
        <NavLink icon="finance" label="Financial Hub" view="finance" activeView={activeView} onClick={setActiveView} />
        <NavLink icon="moderation" label="Moderation" view="moderation" activeView={activeView} onClick={setActiveView} />
      </nav>
      <div className="px-4 py-6">
        <NavLink icon="settings" label="Settings" view="settings" activeView={activeView} onClick={setActiveView} />
      </div>
    </aside>
  );
};

export default Sidebar;
