import React, { useState } from 'react';
import MobileHeader from '../components/MobileHeader';
import BottomNav from '../components/BottomNav';
import ProviderDashboard from './ProviderDashboard';
import ActiveJob from './ActiveJob';
import JobHistory from './JobHistory';
import Settings from '../components/Settings';
import { Job, User, ProviderProfile } from '../types';

type ProviderView = 'home' | 'jobs' | 'settings' | 'activeJob';

const ProviderApp: React.FC<{ user: User, onLogout: () => void }> = ({ user, onLogout }) => {
  const [activeView, setActiveView] = useState<ProviderView>('home');
  const [currentJob, setCurrentJob] = useState<Job | null>(null);

  const handleAcceptJob = (job: Job) => {
    // Simulate assigning self as provider
    const selfAsProvider: ProviderProfile = {
      id: user.id,
      name: user.name,
      avatar: user.avatar,
      companyName: 'FixIt All Services',
      rating: 4.8,
      completedJobs: 88,
      distance: 2.1,
      eta: 14,
    };
    setCurrentJob({ ...job, provider: selfAsProvider });
    setActiveView('activeJob');
  };

  const handleCompleteJob = () => {
    setCurrentJob(null);
    setActiveView('home');
  };

  const handleNavChange = (view: string) => {
    setActiveView(view as ProviderView);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return <ProviderDashboard onAcceptJob={handleAcceptJob} />;
      case 'activeJob':
        return currentJob ? <ActiveJob job={currentJob} onComplete={handleCompleteJob} /> : <ProviderDashboard onAcceptJob={handleAcceptJob} />;
      case 'jobs':
        return <JobHistory />;
      case 'settings':
        return <Settings user={user} onLogout={onLogout} />;
      default:
        return <ProviderDashboard onAcceptJob={handleAcceptJob} />;
    }
  };

  const getTitle = () => {
      switch(activeView) {
          case 'home': return 'Dashboard';
          case 'activeJob': return 'Active Job';
          case 'jobs': return 'Job History';
          case 'settings': return 'Settings';
          default: return 'Dashboard';
      }
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex justify-center">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 flex flex-col shadow-2xl">
        <MobileHeader title={getTitle()} onLogout={onLogout} />
        <main className="flex-1 overflow-y-auto pb-20">
          {renderContent()}
        </main>
        <BottomNav activeView={activeView} setActiveView={handleNavChange} navItems={['home', 'jobs', 'settings']} />
      </div>
    </div>
  );
};

export default ProviderApp;
