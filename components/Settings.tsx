import React, { useState } from 'react';
import { User } from '../types';
import Icon from './Icon';
import Modal from './Modal';

interface SettingsProps {
    user: User;
    onLogout: () => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onLogout }) => {
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    return (
        <div className="p-4 space-y-8">
            <div>
                <h2 className="text-2xl font-bold">Settings</h2>
                <p className="text-gray-500 dark:text-gray-400">Manage your profile and account settings.</p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full" />
                        <div className="ml-4">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{user.name}</h3>
                            <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
                        </div>
                    </div>
                     <button className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full">
                        <Icon name="edit" className="w-5 h-5" />
                    </button>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
                 <ul className="divide-y dark:divide-gray-700">
                    <li className="p-4 flex justify-between items-center">
                        <div>
                            <p className="font-semibold">Notifications</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Manage push and email notifications</p>
                        </div>
                        <Icon name="chevron-right" className="w-5 h-5 text-gray-400"/>
                    </li>
                     <li className="p-4 flex justify-between items-center">
                        <div>
                            <p className="font-semibold">Security</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Change password and manage 2FA</p>
                        </div>
                        <Icon name="chevron-right" className="w-5 h-5 text-gray-400"/>
                    </li>
                 </ul>
            </div>
            
            <div>
                 <button 
                    onClick={() => setIsLogoutModalOpen(true)}
                    className="w-full flex items-center justify-center px-4 py-3 text-lg rounded-lg transition-colors duration-200 text-left text-red-500 bg-red-50 dark:bg-red-900/50 hover:bg-red-100 dark:hover:bg-red-900">
                     <Icon name="logout" className="w-6 h-6 mr-4" />
                     <span>Logout</span>
                </button>
            </div>

            <Modal
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={onLogout}
                title="Confirm Logout"
            >
                <p>Are you sure you want to log out of your account?</p>
            </Modal>
        </div>
    );
};

export default Settings;
