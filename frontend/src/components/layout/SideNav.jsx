import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';
import StatusIndicator from './StatusIndicator';
import { useAuth } from '../../hooks/useAuth';
import { useMessages } from '../../hooks/useMessages';
import {
  Home,
  Users,
  MessageSquare,
  Settings,
  LogOut,
  Info,
  Phone,
  Briefcase,
  Menu,
  X,
  Shield,
  BarChart3
} from 'lucide-react';

const SideNav = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const { user, logout, isAdmin } = useAuth();
  const { unreadCount } = useMessages();

  // Log when component renders
  React.useEffect(() => {
    console.log('[SIDENAV] Rendered with user:', user);
    console.log('[SIDENAV] User role:', user?.role);
    console.log('[SIDENAV] isAdmin():', isAdmin());
  }, [user, isAdmin]);

  const handleLogout = () => {
    logout();
  };

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleMobile = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const closeMobile = () => {
    setIsMobileOpen(false);
  };

  // Common navigation items for all users
  const commonNavItems = [
    {
      name: 'Home',
      href: '/',
      icon: Home,
      description: 'Dashboard and overview'
    },
    {
      name: 'About',
      href: '/about',
      icon: Info,
      description: 'Learn more about us'
    },
    {
      name: 'Services',
      href: '/services',
      icon: Briefcase,
      description: 'Our services'
    },
    {
      name: 'Contact',
      href: '/contact',
      icon: Phone,
      description: 'Get in touch'
    },
    {
      name: 'Messages',
      href: '/messages',
      icon: MessageSquare,
      description: 'Chat with admin',
      badge: unreadCount > 0 ? unreadCount : null
    },
  ];

  // Admin-only navigation items
  const adminNavItems = [
    {
      name: 'Admin Dashboard',
      href: '/admin',
      icon: BarChart3,
      description: 'Admin overview'
    },
    {
      name: 'User Management',
      href: '/admin/users',
      icon: Users,
      description: 'Manage users'
    },
  ];

  // Don't merge arrays - render separately for visual separation

  const getUserInitials = (username) => {
    return username
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      <div className={`
        h-screen
        ${isCollapsed ? 'w-20' : 'w-64'}
        bg-card border-r border-border shadow-sm
        transition-all duration-300 ease-in-out
        flex flex-col
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-3">
              {!isCollapsed && (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">FS</span>
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-gray-800">FlaskReact</h1>
                    <p className="text-xs text-gray-500">App Starter</p>
                  </div>
                </div>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleCollapse}
                className="hidden lg:flex"
              >
                <Menu size={20} />
              </Button>
            </div>
            {/* Status Indicator */}
            {!isCollapsed && (
              <div className="mt-2">
                <StatusIndicator />
              </div>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {/* Common Navigation Items */}
            {commonNavItems.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`
                    relative flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors
                    ${isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    }
                    ${isCollapsed ? 'justify-center' : ''}
                  `}
                  title={isCollapsed ? item.name : item.description}
                >
                  <div className="relative">
                    <Icon size={20} />
                    {item.badge && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {item.badge > 9 ? '9+' : item.badge}
                      </span>
                    )}
                  </div>
                  {!isCollapsed && (
                    <div className="flex-1">
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-gray-500">{item.description}</div>
                    </div>
                  )}
                </Link>
              );
            })}

            {/* Admin Section Separator */}
            {isAdmin() ? (
              <>
                <div className="pt-4 pb-2">
                  <div className="border-t border-border"></div>
                </div>
                {!isCollapsed && (
                  <div className="px-3 py-2">
                    <div className="flex items-center space-x-2 text-xs font-semibold text-purple-600 uppercase tracking-wider">
                      <Shield size={14} />
                      <span>Admin</span>
                    </div>
                  </div>
                )}
              </>
            ) : console.log('[SIDENAV] Admin section NOT rendered - isAdmin() returned false')}

            {/* Admin Navigation Items */}
            {isAdmin() ? adminNavItems.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`
                    relative flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors
                    ${isActive
                      ? 'bg-purple-600 text-white'
                      : 'text-muted-foreground hover:bg-purple-50 hover:text-purple-600'
                    }
                    ${isCollapsed ? 'justify-center' : ''}
                  `}
                  title={isCollapsed ? item.name : item.description}
                >
                  <div className="relative">
                    <Icon size={20} />
                    {item.badge && (
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {item.badge > 9 ? '9+' : item.badge}
                      </span>
                    )}
                  </div>
                  {!isCollapsed && (
                    <div className="flex-1">
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs opacity-75">{item.description}</div>
                    </div>
                  )}
                </Link>
              );
            }) : console.log('[SIDENAV] Admin nav items NOT rendered - isAdmin() returned false')}
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                  {user ? getUserInitials(user.username) : 'U'}
                </AvatarFallback>
              </Avatar>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {user?.username}
                    </p>
                    {isAdmin() && (
                      <Shield size={16} className="text-purple-600" title="Admin" />
                    )}
                  </div>
                  <p className="text-xs text-gray-500 truncate">
                    {user?.email}
                  </p>
                </div>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="text-gray-500 hover:text-red-600"
                title="Logout"
              >
                <LogOut size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideNav;