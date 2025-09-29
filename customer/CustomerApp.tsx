import React, { useState } from 'react';
import MobileHeader from '../components/MobileHeader';
import BottomNav from '../components/BottomNav';
import CustomerHome from './CustomerHome';
import OrderTracking from './OrderTracking';
import Settings from '../components/Settings';
import ProviderList from './ProviderList';
import { Job, User, ProviderProfile } from '../types';

type CustomerView = 'home' | 'settings' | 'tracking' | 'providerList' | 'providerProfile';

const CustomerApp: React.FC<{ user: User, onLogout: () => void }> = ({ user, onLogout }) => {
  const [activeView, setActiveView] = useState<CustomerView>('home');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<ProviderProfile | null>(null);
  
  const handleTrackJob = (job: Job) => {
    setSelectedJob(job);
    setActiveView('tracking');
  };

  const handleSelectCategory = (categoryName: string) => {
    setSelectedCategory(categoryName);
    setActiveView('providerList');
  };
  
  const handleViewProvider = (provider: ProviderProfile) => {
    setSelectedProvider(provider);
    setActiveView('providerProfile');
  }

  const handleNavChange = (view: string) => {
    // Reset selections when navigating away
    setSelectedJob(null);
    setSelectedCategory(null);
    setSelectedProvider(null);
    setActiveView(view as CustomerView);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return <CustomerHome user={user} onTrackJob={handleTrackJob} onSelectCategory={handleSelectCategory} />;
      case 'tracking':
        return selectedJob ? <OrderTracking job={selectedJob} onViewProvider={handleViewProvider} /> : <CustomerHome user={user} onTrackJob={handleTrackJob} onSelectCategory={handleSelectCategory}/>;
      case 'providerList':
        return <ProviderList category={selectedCategory || ''} onViewProvider={handleViewProvider} />;
      case 'providerProfile':
        return selectedProvider ? <div className="p-4"><h1 className="text-xl font-bold">{selectedProvider.name}'s Profile</h1><p>{selectedProvider.bio}</p></div> : <ProviderList category={selectedCategory || ''} onViewProvider={handleViewProvider} />;
      case 'settings':
        return <Settings user={user} onLogout={onLogout} />;
      default:
        return <CustomerHome user={user} onTrackJob={handleTrackJob} onSelectCategory={handleSelectCategory} />;
    }
  };

  const getTitle = () => {
      switch(activeView) {
          case 'home': return `Welcome, ${user.name.split(' ')[0]}!`;
          case 'tracking': return 'Track Order';
          case 'providerList': return selectedCategory;
          case 'providerProfile': return selectedProvider?.name;
          case 'settings': return 'Settings';
          default: return 'FixIt Now';
      }
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex justify-center">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 flex flex-col shadow-2xl">
        <MobileHeader title={getTitle() || 'FixIt Now'} onLogout={onLogout} />
        <main className="flex-1 overflow-y-auto pb-20">
          {renderContent()}
        </main>
        <BottomNav activeView={activeView} setActiveView={handleNavChange} navItems={['home', 'settings']} />
      </div>
    </div>
  );
};

export default CustomerApp;
