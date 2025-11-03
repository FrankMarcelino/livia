import React from 'react';
import { Sidebar } from './Sidebar';
import type { UserRole } from '../../types';

interface MainLayoutProps {
  children: React.ReactNode;
  userRole: UserRole;
  collapseSidebar?: boolean;
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  userRole,
  collapseSidebar = false
}) => {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar userRole={userRole} collapsed={collapseSidebar} />
      <main className="flex-1 overflow-y-auto scrollbar-thin">
        {children}
      </main>
    </div>
  );
};

