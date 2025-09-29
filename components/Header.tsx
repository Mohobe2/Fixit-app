import React, { useState, useEffect, useRef } from 'react';
import Icon from './Icon';
import { User } from '../types';

interface HeaderProps {
    user: User;
    onProfileClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onProfileClick }) => {
    const [notificationsOpen, setNotificationsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
    
    const notificationsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
                setNotificationsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        setSearchQuery(query);
        if (query.length > 0) {
            // Simulate API call for suggestions
            const mockSuggestions = [
                `Users matching "${query}"`,
                `Orders containing "${query}"`,
                `Services for "${query}"`,
            ].filter(s => s.toLowerCase().includes(query.toLowerCase()));
            setSearchSuggestions(mockSuggestions);
        } else {
            setSearchSuggestions([]);
        }
    };


  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm flex-shrink-0 z-20">
      <div className="flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8">
        <div className="relative w-full max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon name="search" className="w-5 h-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search for users, orders..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {searchSuggestions.length > 0 && (
            <div className="absolute mt-1 w-full bg-white dark:bg-gray-700 rounded-md shadow-lg border dark:border-gray-600">
                <ul className="py-1">
                    {searchSuggestions.map((suggestion, index) => (
                        <li key={index} className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer">
                            {suggestion}
                        </li>
                    ))}
                </ul>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative" ref={notificationsRef}>
            <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <Icon name="bell" className="w-6 h-6" />
            </button>
            {notificationsOpen && (
                 <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-700 rounded-lg shadow-xl overflow-hidden ring-1 ring-black ring-opacity-5">
                    <div className="p-4 font-bold border-b dark:border-gray-600">Notifications</div>
                    <div className="divide-y dark:divide-gray-600">
                        <div className="p-3 hover:bg-gray-50 dark:hover:bg-gray-600">
                            <p className="font-semibold">New User Signup</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">John Doe registered as a customer.</p>
                        </div>
                         <div className="p-3 hover:bg-gray-50 dark:hover:bg-gray-600">
                            <p className="font-semibold">Payout Processed</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Payout to Jane Smith has been sent.</p>
                        </div>
                    </div>
                 </div>
            )}
          </div>
          <div className="relative">
            <button onClick={onProfileClick} className="flex items-center space-x-2">
              <img
                className="h-10 w-10 rounded-full"
                src={user.avatar}
                alt="Admin Avatar"
              />
              <div className="hidden md:block text-left">
                <p className="font-semibold text-sm">{user.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{user.type} Manager</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
