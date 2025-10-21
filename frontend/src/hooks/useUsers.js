import { useState, useEffect, useCallback } from 'react';
import { usersAPI } from '../services/api';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [userStats, setUserStats] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all users
  const fetchUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await usersAPI.getUsers();
      setUsers(response.data.users);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch users');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch user statistics (admin only)
  const fetchUserStats = useCallback(async () => {
    try {
      setError(null);
      const response = await usersAPI.getUserStats();
      setUserStats(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch user stats');
    }
  }, []);

  // Update user
  const updateUser = useCallback(async (userId, userData) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await usersAPI.updateUser(userId, userData);

      // Update user in local state
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === userId ? response.data.user : user
        )
      );

      return { success: true, user: response.data.user };
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to update user';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Delete user
  const deleteUser = useCallback(async (userId) => {
    try {
      setIsLoading(true);
      setError(null);
      await usersAPI.deleteUser(userId);

      // Remove user from local state
      setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));

      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to delete user';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Get single user
  const getUser = useCallback(async (userId) => {
    try {
      setError(null);
      const response = await usersAPI.getUser(userId);
      return { success: true, user: response.data.user };
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to fetch user';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    users,
    userStats,
    isLoading,
    error,
    fetchUsers,
    fetchUserStats,
    updateUser,
    deleteUser,
    getUser,
    clearError,
  };
};