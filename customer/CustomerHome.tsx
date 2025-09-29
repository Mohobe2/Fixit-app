import React, { useState } from 'react';
import Icon from '../components/Icon';
import { SERVICE_CATEGORIES, CUSTOMER_JOBS_DATA } from '../constants';
import { Job, JobStatus, User } from '../types';

interface CustomerHomeProps {
  user: User;
  onTrackJob: (job: Job) => void;
  onSelectCategory: (categoryName: string) => void;
}

const StatusBadge: React.FC<{ status: JobStatus }> = ({ status }) => {
    const statusStyles: Record<JobStatus, string> = {
        'Requested': 'bg-gray-200 text-gray-800',
        'Assigned': 'bg-blue-100 text-blue-800',
        'En Route': 'bg-indigo-100 text-indigo-800',
        'Arrived': 'bg-purple-100 text-purple-800',
        'In Progress': 'bg-yellow-100 text-yellow-800',
        'Completed': 'bg-green-100 text-green-800',
        'Cancelled': 'bg-red-100 text-red-800',
    };
    return <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusStyles[status]}`}>{status}</span>;
}

const CustomerHome: React.FC<CustomerHomeProps> = ({ user, onTrackJob, onSelectCategory }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const query = e.target.value;
      setSearchQuery(query);
      if (query.length > 0) {
          // Simulate API call for autocomplete
          const mockSuggestions = [
              'Leaky faucet', 'Clogged drain', 'Outlet repair', 'Light installation'
          ].filter(s => s.toLowerCase().startsWith(query.toLowerCase()));
          setSuggestions(mockSuggestions);
      } else {
          setSuggestions([]);
      }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Welcome & Search */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Hi, {user.name.split(' ')[0]}!</h1>
        <p className="text-gray-500 dark:text-gray-400">What service do you need today?</p>
        <div className="relative mt-4">
          <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search for a service..." 
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            {suggestions.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-700 rounded-lg shadow-lg border dark:border-gray-600">
                    <ul>
                        {suggestions.map(s => (
                            <li key={s} className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer text-gray-800 dark:text-gray-200">
                                {s}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h2 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">Categories</h2>
        <div className="grid grid-cols-4 gap-4">
          {SERVICE_CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => onSelectCategory(cat.name)} className="text-center group">
              <div className="bg-blue-100 dark:bg-blue-900/50 p-4 rounded-lg flex justify-center items-center aspect-square group-hover:bg-blue-200 dark:group-hover:bg-blue-800/50 transition-colors">
                <Icon name={cat.icon} className="w-8 h-8 text-blue-600 dark:text-blue-300" />
              </div>
              <p className="text-xs mt-1 text-gray-600 dark:text-gray-400">{cat.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* My Jobs */}
      <div>
        <h2 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">My Jobs</h2>
        <div className="space-y-3">
            {CUSTOMER_JOBS_DATA.map(job => (
                <div key={job.id} className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="font-bold text-gray-800 dark:text-gray-200">{job.service}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{job.provider?.name || 'Searching...'}</p>
                        </div>
                        <StatusBadge status={job.status} />
                    </div>
                    {job.status === 'En Route' && (
                        <button onClick={() => onTrackJob(job)} className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                            Track Provider
                        </button>
                    )}
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerHome;
