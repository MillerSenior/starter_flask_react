import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useAuth } from '../hooks/useAuth';
import { useUsers } from '../hooks/useUsers';
import { useMessages } from '../hooks/useMessages';
import {
  Users,
  MessageSquare,
  TrendingUp,
  Activity,
  Heart,
  Share2,
  Star,
  UserPlus
} from 'lucide-react';

const Home = () => {
  const { user, isAdmin } = useAuth();
  const { users, fetchUsers, fetchUserStats, userStats } = useUsers();
  const { unreadCount, fetchUnreadCount } = useMessages();
  const [welcomeMessage, setWelcomeMessage] = useState('');

  useEffect(() => {
    const loadStats = async () => {
      if (isAdmin()) {
        await fetchUserStats();
      } else {
        await fetchUsers();
        await fetchUnreadCount();
      }
    };

    loadStats();
  }, [isAdmin, fetchUsers, fetchUserStats, fetchUnreadCount]);

  useEffect(() => {
    // Set dynamic welcome message based on time of day
    const hour = new Date().getHours();
    if (hour < 12) {
      setWelcomeMessage('Good morning');
    } else if (hour < 18) {
      setWelcomeMessage('Good afternoon');
    } else {
      setWelcomeMessage('Good evening');
    }
  }, []);

  const userCount = isAdmin() ? userStats?.total_users || 0 : users.length;

  const AdminDashboard = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          {welcomeMessage}, {user?.username}! 👋
        </h1>
        <p className="text-blue-100">
          Welcome to your admin dashboard. Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats?.total_users || 0}</div>
            <p className="text-xs text-muted-foreground">
              Registered users
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admin Users</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats?.admin_users || 0}</div>
            <p className="text-xs text-muted-foreground">
              Administrators
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Regular Users</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats?.regular_users || 0}</div>
            <p className="text-xs text-muted-foreground">
              Standard users
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{unreadCount}</div>
            <p className="text-xs text-muted-foreground">
              Unread messages
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common administrative tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="h-16 flex-col space-y-2" variant="outline">
              <Users size={24} />
              <span>Manage Users</span>
            </Button>
            <Button className="h-16 flex-col space-y-2" variant="outline">
              <MessageSquare size={24} />
              <span>View Messages</span>
            </Button>
            <Button className="h-16 flex-col space-y-2" variant="outline">
              <Activity size={24} />
              <span>View Activity</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const RegularUserDashboard = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          {welcomeMessage}, {user?.username}! 👋
        </h1>
        <p className="text-green-100">
          Welcome back! We're glad to have you here.
        </p>
      </div>

      {/* User Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Community</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {userCount}+
            </div>
            <p className="text-sm text-gray-600">
              Amazing users like you!
            </p>
            <div className="mt-4 flex items-center space-x-1 text-sm text-gray-500">
              <Heart className="h-4 w-4 text-red-500" />
              <span>Join our growing community</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5" />
              <span>Messages</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600 mb-2">
              {unreadCount}
            </div>
            <p className="text-sm text-gray-600">
              Unread messages
            </p>
            {unreadCount > 0 && (
              <div className="mt-4">
                <Button size="sm" className="w-full">
                  Check Messages
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Your Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600 mb-2">
              Active
            </div>
            <p className="text-sm text-gray-600">
              Keep up the great work!
            </p>
            <div className="mt-4 flex items-center space-x-1 text-sm text-gray-500">
              <Activity className="h-4 w-4" />
              <span>Last seen recently</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Features Section */}
      <Card>
        <CardHeader>
          <CardTitle>What's New</CardTitle>
          <CardDescription>
            Check out the latest features and updates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Share2 className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium mb-1">Enhanced Messaging</h4>
                <p className="text-sm text-gray-600">
                  Chat seamlessly with admin support for quick assistance.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Star className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium mb-1">User Dashboard</h4>
                <p className="text-sm text-gray-600">
                  Personalized dashboard with your activity and stats.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600">
                Our admin team is here to assist you with any questions.
              </p>
            </div>
            <Button>
              <MessageSquare className="h-4 w-4 mr-2" />
              Contact Admin
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div>
      {isAdmin() ? <AdminDashboard /> : <RegularUserDashboard />}
    </div>
  );
};

export default Home;