import React, { useState } from 'react';
import { User } from './types';
import { USERS_DATA, ADMIN_USER } from './constants';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleDemoLogin = (userType: 'customer' | 'provider' | 'admin') => {
        let userToLogin: User | undefined;
        if (userType === 'customer') {
            userToLogin = USERS_DATA.find(u => u.email === 'customer@fixit.com');
        } else if (userType === 'provider') {
            userToLogin = USERS_DATA.find(u => u.email === 'provider@fixit.com');
        } else {
            userToLogin = ADMIN_USER;
        }

        if (userToLogin) {
            onLogin(userToLogin);
        } else {
            setError('Demo user not found.');
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Combine all users for lookup
        const allUsers = [...USERS_DATA, ADMIN_USER];
        const foundUser = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (foundUser && password === 'password123') {
            onLogin(foundUser);
        } else {
            setError('Invalid email or password. Use a demo account or "password123" for any email.');
        }
    };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">Welcome to FixIt Now</h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mt-4">Sign in to your account</p>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                    <input 
                        type="email" 
                        id="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-gray-50 dark:bg-gray-700"
                        required 
                    />
                </div>
                 <div>
                    <label htmlFor="password"  className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                    <input 
                        type="password" 
                        id="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-gray-50 dark:bg-gray-700"
                        required 
                    />
                </div>
                {error && <p className="text-sm text-red-500">{error}</p>}
                 <div>
                    <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Sign In
                    </button>
                </div>
            </form>
             <div className="mt-6">
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">Or continue with a demo account</span>
                    </div>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-3">
                     <button onClick={() => handleDemoLogin('customer')} className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                        Login as Customer
                    </button>
                    <button onClick={() => handleDemoLogin('provider')} className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                        Login as Provider
                    </button>
                     <button onClick={() => handleDemoLogin('admin')} className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                        Login as Admin
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
