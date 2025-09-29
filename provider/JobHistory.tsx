import React from 'react';
import { PROVIDER_JOB_HISTORY } from '../constants';
import { Job } from '../types';

const JobHistoryCard: React.FC<{ job: Job }> = ({ job }) => {
    return (
        <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 p-4 rounded-lg shadow-sm">
            <div className="flex justify-between items-start">
                <div>
                    <p className="font-bold text-gray-800 dark:text-gray-200">{job.service}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">For {job.customer.name}</p>
                    <p className="text-xs text-gray-400 mt-1">{job.completionTime}</p>
                </div>
                <div className="text-right">
                    <p className="font-bold text-lg text-green-600">${job.finalPrice}</p>
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
                        {job.status}
                    </span>
                </div>
            </div>
        </div>
    );
};

const JobHistory: React.FC = () => {
    return (
        <div className="p-4 space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Job History</h1>
                <p className="text-gray-500 dark:text-gray-400">A record of your completed work.</p>
            </div>
            <div className="space-y-4">
                {PROVIDER_JOB_HISTORY.map(job => (
                    <JobHistoryCard key={job.id} job={job} />
                ))}
            </div>
        </div>
    );
};

export default JobHistory;
