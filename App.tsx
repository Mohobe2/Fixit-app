import React, { useState } from 'react';
import Login from './Login';
import AdminApp from './AdminApp';
import CustomerApp from './customer/CustomerApp';
import ProviderApp from './provider/ProviderApp';
import { User } from './types';

const App: React.FC = () => {
  const [authenticatedUser, setAuthenticatedUser] = useState<User | null>(null);

  const handleLogin = (user: User) => {
    setAuthenticatedUser(user);
  };

  const handleLogout = () => {
    setAuthenticatedUser(null);
  };

  if (!authenticatedUser) {
    return <Login onLogin={handleLogin} />;
  }

  switch (authenticatedUser.type) {
    case 'Admin':
      return <AdminApp user={authenticatedUser} onLogout={handleLogout} />;
    case 'Customer':
      return <CustomerApp user={authenticatedUser} onLogout={handleLogout} />;
    case 'Provider':
      return <ProviderApp user={authenticatedUser} onLogout={handleLogout} />;
    default:
      // This case should not be reachable with a valid authenticatedUser object
      return <Login onLogin={handleLogin} />;
  }
};

export default App;
