import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useUsers } from '../../hooks/useUsers';
import { useMessages } from '../../hooks/useMessages';
import {
  Users,
  MessageSquare,
  Activity,
  TrendingUp,
  UserPlus,
  BarChart3,
  Settings,
  Eye,
  ArrowUp,
  ArrowDown,
  Star,
  Shield,
  Clock
} from 'lucide-react';

const AdminDashboard = () => {
  const [timeRange, setTimeRange] = useState('week');
  const { userStats, fetchUserStats, users, fetchUsers } = useUsers();
  const { conversations, unreadCount, fetchConversations } = useMessages();

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([
        fetchUserStats(),
        fetchUsers(),
        fetchConversations()
      ]);
    };

    loadData();
  }, [fetchUserStats, fetchUsers, fetchConversations]);

  const statCards = [
    {
      title: 'Total Users',
      value: userStats?.total_users || 0,
      change: '+12%',
      changeType: 'increase',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      description: 'Registered users'
    },
    {
      title: 'Admin Users',
      value: userStats?.admin_users || 0,
      change: '+2',
      changeType: 'increase',
      icon: Shield,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      description: 'Administrators'
    },
    {
      title: 'Regular Users',
      value: userStats?.regular_users || 0,
      change: '+10%',
      changeType: 'increase',
      icon: UserPlus,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      description: 'Standard users'
    },
    {
      title: 'Active Conversations',
      value: conversations.length,
      change: '+5%',
      changeType: 'increase',
      icon: MessageSquare,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      description: 'User chats'
    },
    {
      title: 'Unread Messages',
      value: unreadCount,
      change: '-8%',
      changeType: 'decrease',
      icon: Eye,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      description: 'Pending responses'
    },
    {
      title: 'Activity Rate',
      value: '87%',
      change: '+3%',
      changeType: 'increase',
      icon: Activity,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50',
      description: 'User engagement'
    }
  ];

  const recentUsers = users.slice(0, 5);
  const recentConversations = conversations.slice(0, 5);

  const quickActions = [
    {
      title: 'Manage Users',
      description: 'Add, edit, or remove users',
      icon: Users,
      href: '/admin/users',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      title: 'View Messages',
      description: 'Monitor user conversations',
      icon: MessageSquare,
      href: '/messages',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      title: 'Analytics',
      description: 'View platform analytics',
      icon: BarChart3,
      href: '/admin/analytics',
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    {
      title: 'Settings',
      description: 'Platform configuration',
      icon: Settings,
      href: '/admin/settings',
      color: 'bg-gray-500 hover:bg-gray-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Monitor and manage your platform from one central location
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>
          <Button variant="outline">
            <Clock className="h-4 w-4 mr-2" />
            Last Updated: Just now
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              </div>
              <div className="flex items-center space-x-1">
                {stat.changeType === 'increase' ? (
                  <ArrowUp className="h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDown className="h-4 w-4 text-red-500" />
                )}
                <span className={`text-sm font-medium ${
                  stat.changeType === 'increase' ? 'text-green-500' : 'text-red-500'
                }`}>
                  {stat.change}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common administrative tasks and shortcuts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                className={`h-20 flex-col space-y-2 text-white ${action.color}`}
                onClick={() => window.location.href = action.href}
              >
                <action.icon size={24} />
                <span className="font-medium">{action.title}</span>
                <span className="text-xs opacity-90">{action.description}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Users</CardTitle>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
            <CardDescription>
              Latest user registrations
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentUsers.length === 0 ? (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No recent users</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {user.username.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{user.username}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                        {user.role}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        {new Date(user.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Conversations */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Conversations</CardTitle>
              <Button variant="outline" size="sm">
                View All
              </Button>
            </div>
            <CardDescription>
              Latest user conversations
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentConversations.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No recent conversations</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentConversations.map((conversation) => (
                  <div key={conversation.user.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {conversation.user.username.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{conversation.user.username}</p>
                        <p className="text-sm text-gray-500 truncate max-w-xs">
                          {conversation.latest_message?.content || 'No messages yet'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {conversation.unread_count > 0 && (
                        <Badge variant="destructive">
                          {conversation.unread_count} new
                        </Badge>
                      )}
                      <span className="text-xs text-gray-500">
                        {conversation.latest_message
                          ? new Date(conversation.latest_message.created_at).toLocaleDateString()
                          : 'Never'
                        }
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Platform Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Platform Overview</CardTitle>
          <CardDescription>
            Key metrics and insights about your platform performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {userStats?.total_users || 0}
              </div>
              <p className="text-sm text-gray-600 mb-1">Total Registered Users</p>
              <div className="flex items-center justify-center space-x-1 text-green-500">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">+12% from last month</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {conversations.length}
              </div>
              <p className="text-sm text-gray-600 mb-1">Active Conversations</p>
              <div className="flex items-center justify-center space-x-1 text-green-500">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">+8% from last week</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">98%</div>
              <p className="text-sm text-gray-600 mb-1">User Satisfaction</p>
              <div className="flex items-center justify-center space-x-1 text-yellow-500">
                <Star className="h-4 w-4" />
                <span className="text-sm">4.9/5 average rating</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;