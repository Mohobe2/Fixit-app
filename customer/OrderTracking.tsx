import React, { useState, useEffect } from 'react';
import { Job, ProviderProfile } from '../types';
import Icon from '../components/Icon';

interface OrderTrackingProps {
  job: Job;
  onViewProvider: (provider: ProviderProfile) => void;
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ job, onViewProvider }) => {
  const [currentEta, setCurrentEta] = useState(job.provider?.eta || 0);

  useEffect(() => {
    if ((job.provider?.eta || 0) > 0) {
      const interval = setInterval(() => {
        setCurrentEta(prevEta => (prevEta > 0 ? prevEta - 1 : 0));
      }, 60000); // Decrease ETA every minute
      return () => clearInterval(interval);
    }
  }, [job.provider?.eta]);


  if (!job.provider) return <div className="p-4">Provider not assigned yet.</div>;
  
  const { provider } = job;

  const handleCall = () => {
    alert(`Initiating masked call to ${provider.name}...`);
  };

  const handleChat = () => {
    alert(`Opening chat with ${provider.name}...`);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="relative h-64 bg-gray-300">
        <img src="https://picsum.photos/seed/trackingmap/400/600" alt="Map" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm p-3 rounded-lg shadow-lg">
            <p className="font-bold text-gray-800">ETA: {currentEta} mins</p>
            <p className="text-sm text-gray-600">{provider.distance} km away</p>
        </div>
      </div>
      <div className="p-4 bg-white dark:bg-gray-800 rounded-t-2xl -mt-4 flex-1">
        <button onClick={() => onViewProvider(provider)} className="flex items-center text-left w-full hover:bg-gray-50 dark:hover:bg-gray-700/50 p-2 rounded-lg">
            <img src={provider.avatar} alt={provider.name} className="w-16 h-16 rounded-full" />
            <div className="ml-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{provider.name}</h2>
                <p className="text-gray-500 dark:text-gray-400">{provider.companyName}</p>
                <div className="flex items-center mt-1">
                    <Icon name="star" className="w-4 h-4 text-yellow-400" />
                    <span className="ml-1 text-sm font-semibold text-gray-700 dark:text-gray-300">{provider.rating}</span>
                    <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">({provider.completedJobs} jobs)</span>
                </div>
            </div>
             <Icon name="chevron-right" className="w-6 h-6 text-gray-400 ml-auto" />
        </button>
        
        <div className="my-6">
            <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Order Status</h3>
            <ol className="relative border-l border-gray-200 dark:border-gray-700">                  
                <li className="mb-6 ml-4">
                    <div className="absolute w-3 h-3 bg-blue-600 rounded-full mt-1.5 -left-1.5 border border-white dark:border-gray-900"></div>
                    <time className="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">10:30 AM</time>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Assigned</h3>
                    <p className="text-base font-normal text-gray-500 dark:text-gray-400">{provider.name} is on the way.</p>
                </li>
                 <li className="ml-4">
                    <div className="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -left-1.5 border border-white dark:border-gray-900 dark:bg-gray-700"></div>
                    <time className="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">Estimated 10:42 AM</time>
                    <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">Arrived</h3>
                </li>
            </ol>
        </div>

        <div className="flex space-x-4">
            <button onClick={handleChat} className="flex-1 flex items-center justify-center py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-lg">
                <Icon name="message-circle" className="w-5 h-5 mr-2" />
                Chat
            </button>
            <button onClick={handleCall} className="flex-1 flex items-center justify-center py-3 bg-blue-600 text-white font-semibold rounded-lg">
                <Icon name="phone" className="w-5 h-5 mr-2" />
                Call
            </button>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
