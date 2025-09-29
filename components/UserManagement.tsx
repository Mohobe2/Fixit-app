import React, { useState, useMemo } from 'react';
import { USERS_DATA } from '../constants';
import { User } from '../types';
import Icon from './Icon';
import Badge from './Badge';

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>(USERS_DATA);
  const [filter, setFilter] = useState<'All' | 'Customers' | 'Providers'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const filteredUsers = useMemo(() => {
    return users
      .filter(user => {
        if (filter === 'Customers') return user.type === 'Customer';
        if (filter === 'Providers') return user.type === 'Provider';
        return true;
      })
      .filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
      );
  }, [users, filter, searchQuery]);

  const toggleUserStatus = (userId: string) => {
    setUsers(prevUsers =>
      prevUsers.map(user =>
        user.id === userId
          ? { ...user, status: user.status === 'Active' ? 'Suspended' : 'Active' }
          : user
      )
    );
    setOpenMenuId(null); // Close menu after action
  };

  const TabButton: React.FC<{label: 'All' | 'Customers' | 'Providers'}> = ({ label }) => {
    const isActive = filter === label;
    return (
      <button
        onClick={() => setFilter(label)}
        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
          isActive
            ? 'bg-blue-600 text-white'
            : 'text-gray-500 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-gray-700'
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">User Management</h2>
        <p className="text-gray-500 dark:text-gray-400">Manage all customers and service providers on the platform.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
          <div className="flex space-x-2 bg-gray-100 dark:bg-gray-900 p-1 rounded-lg">
            <TabButton label="All" />
            <TabButton label="Customers" />
            <TabButton label="Providers" />
          </div>
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Icon name="search" className="w-5 h-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3">User</th>
                <th scope="col" className="px-6 py-3">Type</th>
                <th scope="col" className="px-6 py-3">Join Date</th>
                <th scope="col" className="px-6 py-3">Status</th>
                <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <img className="w-10 h-10 rounded-full" src={user.avatar} alt={user.name} />
                      <div className="pl-3">
                        <div className="text-base font-semibold text-gray-900 dark:text-white">{user.name}</div>
                        <div className="font-normal text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">{user.type}</td>
                  <td className="px-6 py-4">{user.joinDate}</td>
                  <td className="px-6 py-4">
                    <Badge text={user.status} type={user.status === 'Active' ? 'success' : 'danger'} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="relative">
                      <button onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none">
                        <Icon name="more-vertical" className="w-5 h-5" />
                      </button>
                      {openMenuId === user.id && (
                        <div className="absolute right-0 mt-2 z-10 w-44 bg-white rounded-lg shadow-lg dark:bg-gray-700 ring-1 ring-black ring-opacity-5">
                          <ul className="py-1 text-sm text-gray-700 dark:text-gray-200">
                            <li>
                              <button onClick={() => toggleUserStatus(user.id)} className="w-full text-left flex items-center px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600">
                                <Icon name={user.status === 'Active' ? 'ban' : 'check-circle'} className="w-4 h-4 mr-2" />
                                {user.status === 'Active' ? 'Suspend' : 'Activate'}
                              </button>
                            </li>
                          </ul>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
