import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Gauge,
  Building,
  Brain,
  Bot,
  MessageSquare,
  MessagesSquare,
  Book,
  Settings,
  Wand,
  User
} from 'lucide-react';
import { cn } from '../../lib/utils';
import type { UserRole } from '../../types';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  position?: 'bottom';
}

interface SidebarProps {
  userRole: UserRole;
  collapsed?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ userRole, collapsed = false }) => {
  const location = useLocation();

  const superAdminItems: NavItem[] = [
    { name: 'Dashboard', path: '/admin', icon: <Gauge className="h-5 w-5" /> },
    { name: 'Empresas', path: '/admin/empresas', icon: <Building className="h-5 w-5" /> },
    { name: 'NeuroCores', path: '/admin/neurocores', icon: <Brain className="h-5 w-5" /> },
    { name: 'Agentes IA', path: '/admin/agentes', icon: <Bot className="h-5 w-5" /> },
    { name: 'Feedbacks', path: '/admin/feedbacks', icon: <MessageSquare className="h-5 w-5" /> },
  ];

  const clientItems: NavItem[] = [
    { name: 'Dashboard', path: '/client', icon: <Gauge className="h-5 w-5" /> },
    { name: 'Live Chat', path: '/client/live-chat', icon: <MessagesSquare className="h-5 w-5" /> },
    { name: 'Base de Conhecimento', path: '/client/base-conhecimento', icon: <Book className="h-5 w-5" /> },
    { name: 'Personalização NeuroCore', path: '/client/personalizacao', icon: <Settings className="h-5 w-5" /> },
    { name: 'Treinamento NeuroCore', path: '/client/treinamento', icon: <Wand className="h-5 w-5" /> },
  ];

  const profileItem: NavItem = {
    name: 'Meu Perfil',
    path: userRole === 'super_admin' ? '/admin/perfil' : '/client/perfil',
    icon: <User className="h-5 w-5" />,
    position: 'bottom'
  };

  const navItems = userRole === 'super_admin' ? superAdminItems : clientItems;

  return (
    <div
      className={cn(
        'flex flex-col bg-card border-r border-border h-screen sticky top-0 transition-all',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <h1 className={cn(
          'font-bold text-2xl',
          collapsed && 'text-center'
        )}>
          {collapsed ? 'L' : 'LIVIA'}
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                collapsed && 'justify-center'
              )}
            >
              {item.icon}
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Profile (Bottom) */}
      <div className="p-4 border-t border-border">
        <Link
          to={profileItem.path}
          className={cn(
            'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
            location.pathname === profileItem.path
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
            collapsed && 'justify-center'
          )}
        >
          {profileItem.icon}
          {!collapsed && <span>{profileItem.name}</span>}
        </Link>
      </div>
    </div>
  );
};

