import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { useUsers } from '../../hooks/useUsers';
import {
  Users,
  UserPlus,
  Search,
  Filter,
  Download,
  TrendingUp,
  Activity
} from 'lucide-react';

const UsersCard = () => {
  const { userStats, fetchUserStats, users, fetchUsers } = useUsers();

  React.useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchUserStats(), fetchUsers()]);
    };
    loadData();
  }, [fetchUserStats, fetchUsers]);

  const totalUsers = userStats?.total_users || 0;
  const adminUsers = userStats?.admin_users || 0;
  const regularUsers = userStats?.regular_users || 0;
  const activeUsers = users.filter(user => {
    // Consider users active if they've been seen in the last 7 days
    const lastSeen = new Date(user.updated_at);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return lastSeen > weekAgo;
  }).length;

  const userGrowth = 12; // This would come from your API
  const newUsersThisMonth = 8; // This would come from your API

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center space-x-2">
          <Users className="h-5 w-5 text-blue-600" />
          <CardTitle className="text-lg">Users Overview</CardTitle>
        </div>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Filter
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Main Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{totalUsers}</div>
              <p className="text-sm text-blue-600 font-medium">Total Users</p>
              <div className="flex items-center justify-center space-x-1 mt-1 text-green-500">
                <TrendingUp className="h-3 w-3" />
                <span className="text-xs">+{userGrowth}%</span>
              </div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{activeUsers}</div>
              <p className="text-sm text-green-600 font-medium">Active Users</p>
              <div className="flex items-center justify-center space-x-1 mt-1 text-green-500">
                <Activity className="h-3 w-3" />
                <span className="text-xs">Last 7 days</span>
              </div>
            </div>
          </div>

          {/* User Types */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-sm font-medium">Admin Users</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-bold">{adminUsers}</span>
                <Badge variant="secondary" className="text-xs">
                  {((adminUsers / totalUsers) * 100).toFixed(1)}%
                </Badge>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium">Regular Users</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-bold">{regularUsers}</span>
                <Badge variant="secondary" className="text-xs">
                  {((regularUsers / totalUsers) * 100).toFixed(1)}%
                </Badge>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">New this month</span>
              <span className="text-sm font-medium text-green-600">+{newUsersThisMonth}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${Math.min((newUsersThisMonth / totalUsers) * 100, 100)}%` }}
              ></div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2 pt-3">
            <Button variant="outline" size="sm" className="flex-1">
              <UserPlus className="h-4 w-4 mr-2" />
              Add User
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default UsersCard;