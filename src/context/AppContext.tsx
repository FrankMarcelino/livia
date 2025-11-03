import React, { createContext, useContext, useState, useEffect } from 'react';
import { StorageManager } from '../lib/storage';
import type { User } from '../types';

interface AppContextValue {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  refreshData: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUserState] = useState<User | null>(null);

  useEffect(() => {
    StorageManager.initializeData();
    const user = StorageManager.getCurrentUser();
    setCurrentUserState(user);
  }, []);

  const setCurrentUser = (user: User | null) => {
    if (user) {
      StorageManager.setCurrentUser(user.id);
    } else {
      StorageManager.clearCurrentUser();
    }
    setCurrentUserState(user);
  };

  const refreshData = () => {
    const user = StorageManager.getCurrentUser();
    setCurrentUserState(user);
  };

  return (
    <AppContext.Provider value={{ currentUser, setCurrentUser, refreshData }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

