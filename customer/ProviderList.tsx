import React from 'react';
import { PROVIDERS_DATA } from '../constants';
import { ProviderProfile } from '../types';
import Icon from '../components/Icon';

interface ProviderListProps {
    category: string;
    onViewProvider: (provider: ProviderProfile) => void;
}

const ProviderCard: React.FC<{ provider: ProviderProfile, onViewProvider: (provider: ProviderProfile) => void }> = ({ provider, onViewProvider }) => {
    return (
        <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg flex items-center space-x-4">
            <img src={provider.avatar} alt={provider.name} className="w-16 h-16 rounded-full" />
            <div className="flex-1">
                <p className="font-bold text-gray-800 dark:text-gray-200">{provider.name}</p>
                <div className="flex items-center text-sm text-yellow-500 mt-1">
                    <Icon name="star" className="w-4 h-4" />
                    <span className="ml-1 font-semibold">{provider.rating}</span>
                    <span className="ml-2 text-gray-500 dark:text-gray-400">({provider.completedJobs} jobs)</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{provider.distance}km away &bull; {provider.eta} min ETA</p>
            </div>
            <button onClick={() => onViewProvider(provider)}>
                <Icon name="chevron-right" className="w-6 h-6 text-gray-400"/>
            </button>
        </div>
    )
}


const ProviderList: React.FC<ProviderListProps> = ({ category, onViewProvider }) => {
    // In a real app, you would filter providers based on the category
    const providers = PROVIDERS_DATA;

    return (
        <div className="p-4 space-y-4">
            <h1 className="text-xl font-bold">Available Providers for {category}</h1>
            <div className="space-y-3">
                {providers.map(provider => (
                    <ProviderCard key={provider.id} provider={provider} onViewProvider={onViewProvider} />
                ))}
            </div>
        </div>
    );
};

export default ProviderList;
