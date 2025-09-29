
import React from 'react';
import SummaryCard from './SummaryCard';
import UserSignupsChart from './UserSignupsChart';
import PopularServicesChart from './PopularServicesChart';
import FinancialsChart from './FinancialsChart';
import LiveOrdersMap from './LiveOrdersMap';
import Icon from './Icon';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold">Master Dashboard</h2>
        <p className="text-gray-500 dark:text-gray-400">Welcome back, here's a summary of your platform.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard 
            title="Total Revenue" 
            value="$48,329" 
            icon={<Icon name="revenue" className="w-8 h-8 text-green-500"/>} 
            change="+12.5%"
            changeType="increase"
        />
        <SummaryCard 
            title="Total Orders" 
            value="12,450" 
            icon={<Icon name="orders" className="w-8 h-8 text-blue-500"/>} 
            change="+8.2%"
            changeType="increase"
        />
        <SummaryCard 
            title="Total Customers" 
            value="3,280" 
            icon={<Icon name="users" className="w-8 h-8 text-indigo-500"/>}
            change="+210 this month"
        />
        <SummaryCard 
            title="Total Providers" 
            value="754" 
            icon={<Icon name="providers" className="w-8 h-8 text-purple-500"/>}
            change="-5 this month"
            changeType="decrease"
        />
      </div>

      {/* Charts and Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-semibold mb-4">Profit & Loss</h3>
          <FinancialsChart />
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-semibold mb-4">Popular Services</h3>
          <PopularServicesChart />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-semibold mb-4">User Sign-ups (Monthly)</h3>
          <UserSignupsChart />
        </div>
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-semibold mb-4">Live Orders Monitor</h3>
          <LiveOrdersMap />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
