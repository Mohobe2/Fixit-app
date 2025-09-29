import React, { useState } from 'react';
import Icon from '../components/Icon';
import { Job } from '../types';
import { PROVIDER_REQUESTS_DATA } from '../constants';

interface ProviderDashboardProps {
    onAcceptJob: (job: Job) => void;
}

const ProviderDashboard: React.FC<ProviderDashboardProps> = ({ onAcceptJob }) => {
    const [isOnline, setIsOnline] = useState(true);

    return (
        <div className="p-4 space-y-6">
            {/* Online/Offline Toggle */}
            <div className={`p-4 rounded-lg flex justify-between items-center transition-colors ${isOnline ? 'bg-green-100 dark:bg-green-900/50' : 'bg-gray-200 dark:bg-gray-700'}`}>
                <div>
                    <p className={`font-bold text-lg ${isOnline ? 'text-green-800 dark:text-green-200' : 'text-gray-800 dark:text-gray-200'}`}>
                        {isOnline ? "You are Online" : "You are Offline"}
                    </p>
                    <p className={`text-sm ${isOnline ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>
                        {isOnline ? "Receiving new job requests" : "Not receiving new requests"}
                    </p>
                </div>
                <button onClick={() => setIsOnline(!isOnline)} className={`w-14 h-8 rounded-full p-1 flex items-center transition-colors ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}>
                    <span className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${isOnline ? 'translate-x-6' : 'translate-x-0'}`}></span>
                </button>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Today's Earnings</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">$185.50</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Pending Requests</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{PROVIDER_REQUESTS_DATA.length}</p>
                </div>
            </div>

            {/* Request Inbox */}
            <div>
                <h2 className="text-lg font-semibold mb-2 text-gray-800 dark:text-gray-200">New Requests</h2>
                <div className="space-y-3">
                    {isOnline && PROVIDER_REQUESTS_DATA.map(job => (
                        <div key={job.id} className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded-lg shadow-sm">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-bold text-gray-800 dark:text-gray-200">{job.service}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center mt-1">
                                        <Icon name="map-pin" className="w-4 h-4 mr-1"/>
                                        {job.customer.address}
                                    </p>
                                </div>
                                <p className="font-bold text-lg text-green-600">${job.priceEstimate}</p>
                            </div>
                            <div className="mt-4 flex space-x-3">
                                <button className="flex-1 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-lg hover:bg-gray-300 transition">
                                    Decline
                                </button>
                                <button onClick={() => onAcceptJob(job)} className="flex-1 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
                                    Accept
                                </button>
                            </div>
                        </div>
                    ))}
                    {!isOnline && (
                        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                            <p>Go online to see new requests.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProviderDashboard;
