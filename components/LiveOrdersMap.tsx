
import React from 'react';
import { LIVE_ORDERS_DATA } from '../constants';
import { LiveOrder } from '../types';

const StatusBadge: React.FC<{ status: LiveOrder['status'] }> = ({ status }) => {
    const baseClasses = 'px-2 py-1 text-xs font-semibold rounded-full';
    let colorClasses = '';
    switch (status) {
        case 'En Route':
            colorClasses = 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
            break;
        case 'In Progress':
            colorClasses = 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
            break;
        case 'Arrived':
            colorClasses = 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
            break;
    }
    return <span className={`${baseClasses} ${colorClasses}`}>{status}</span>
}

const LiveOrdersMap: React.FC = () => {
  return (
    <div className="h-full flex flex-col">
      <div 
        className="h-48 bg-cover bg-center rounded-lg relative" 
        style={{ backgroundImage: `url('https://picsum.photos/seed/map/600/400')` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg flex items-center justify-center">
            <p className="text-white text-lg font-bold">Map View Placeholder</p>
        </div>
      </div>
      <div className="flex-1 mt-4 overflow-y-auto pr-2" style={{ maxHeight: 'calc(100% - 13rem)' }}>
        <ul className="space-y-3">
          {LIVE_ORDERS_DATA.map(order => (
            <li key={order.id} className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg flex justify-between items-center">
              <div>
                <p className="font-semibold text-sm">{order.providerName}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">to {order.customerName}</p>
              </div>
              <StatusBadge status={order.status} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default LiveOrdersMap;
