import React, { useState } from 'react';
import { Job, JobStatus } from '../types';
import Icon from '../components/Icon';

interface ActiveJobProps {
  job: Job;
  onComplete: () => void;
}

const ActiveJob: React.FC<ActiveJobProps> = ({ job, onComplete }) => {
  const { customer } = job;
  const [jobStatus, setJobStatus] = useState<JobStatus>('En Route');

  const handleNavigation = () => {
    const address = encodeURIComponent(customer.address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  };

  const renderStatusButton = () => {
    switch(jobStatus) {
      case 'En Route':
        return <button onClick={() => setJobStatus('Arrived')} className="w-full py-3 bg-blue-500 text-white font-semibold rounded-lg">Mark as Arrived</button>
      case 'Arrived':
        return <button onClick={() => setJobStatus('In Progress')} className="w-full py-3 bg-yellow-500 text-white font-semibold rounded-lg">Start Job</button>
      case 'In Progress':
        return <button onClick={() => setJobStatus('Completed')} className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg">Complete Job</button>
      case 'Completed':
        return (
          <div className="text-center p-4 bg-green-100 dark:bg-green-900/50 rounded-lg">
            <p className="font-bold text-green-800 dark:text-green-200">Job Completed!</p>
            <button onClick={onComplete} className="mt-2 text-sm text-blue-600 hover:underline">Back to Dashboard</button>
          </div>
        );
      default:
        return null;
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="relative h-64 bg-gray-300">
        <img src="https://picsum.photos/seed/activejobmap/400/600" alt="Map to customer" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
             <button onClick={handleNavigation} className="w-full flex items-center justify-center py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-lg">
                <Icon name="navigation" className="w-5 h-5 mr-2" />
                Start Navigation
            </button>
        </div>
      </div>
      <div className="p-4 bg-white dark:bg-gray-800 flex-1">
        <div className="flex items-center">
            <img src={customer.avatar} alt={customer.name} className="w-16 h-16 rounded-full" />
            <div className="ml-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{customer.name}</h2>
                <p className="text-gray-500 dark:text-gray-400 flex items-center">
                  <Icon name="map-pin" className="w-4 h-4 mr-1" />
                  {customer.address}
                </p>
            </div>
        </div>

        <div className="my-6 border-t border-b border-gray-200 dark:border-gray-700 py-4">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200">Job Details</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300">{job.service}</p>
            <p className="text-2xl font-bold text-green-600 mt-1">${job.priceEstimate}</p>
        </div>

        <div className="flex space-x-4 mb-4">
            <button onClick={() => alert('Opening chat...')} className="flex-1 flex items-center justify-center py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-lg">
                <Icon name="message-circle" className="w-5 h-5 mr-2" />
                Chat
            </button>
            <button onClick={() => alert('Initiating masked call...')} className="flex-1 flex items-center justify-center py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-lg">
                <Icon name="phone" className="w-5 h-5 mr-2" />
                Call
            </button>
        </div>

        <div className="space-y-3">
             {renderStatusButton()}
        </div>
      </div>
    </div>
  );
};

export default ActiveJob;
