
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { USER_SIGNUPS_DATA } from '../constants';

const UserSignupsChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={USER_SIGNUPS_DATA}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
          <XAxis dataKey="month" tick={{ fill: '#9ca3af' }} />
          <YAxis tick={{ fill: '#9ca3af' }} />
          <Tooltip 
             contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '0.5rem' }}
            labelStyle={{ color: '#d1d5db' }}
          />
          <Legend />
          <Bar dataKey="customers" fill="#3b82f6" name="Customers" />
          <Bar dataKey="providers" fill="#8b5cf6" name="Providers" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UserSignupsChart;
