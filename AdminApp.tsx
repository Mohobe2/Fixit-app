import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import UserManagement from './components/UserManagement';
import Settings from './components/Settings';
import { User } from './types';

export type View = 'dashboard' | 'users' | 'cms' | 'finance' | 'moderation' | 'settings' | 'profile';

interface AdminAppProps {
  user: User;
  onLogout: () => void;
}

const PlaceholderView: React.FC<{ title: string }> = ({ title }) => (
    <div>
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-gray-500 dark:text-gray-400">This feature is under construction.</p>
        <div className="mt-4 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md">
            <img src="https://picsum.photos/seed/placeholder/800/400" alt="Placeholder" className="rounded-lg" />
        </div>
    </div>
);


const AdminApp: React.FC<AdminAppProps> = ({ user, onLogout }) => {
  const [activeView, setActiveView] = useState<View>('dashboard');

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'users':
        return <UserManagement />;
      case 'cms':
        return <PlaceholderView title="Content Management" />;
      case 'finance':
        return <PlaceholderView title="Financial Hub" />;
      case 'moderation':
        return <PlaceholderView title="Moderation Center" />;
      case 'settings':
         return <Settings user={user} onLogout={onLogout} />;
      case 'profile':
          return <PlaceholderView title="Admin Profile" />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen flex">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col">
        <Header user={user} onProfileClick={() => setActiveView('profile')} />
        <main className="p-4 sm:p-6 lg:p-8 flex-1 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminApp;
