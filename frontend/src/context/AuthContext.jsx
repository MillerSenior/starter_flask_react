import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

// Auth action types
const AUTH_ACTIONS = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_FAILURE: 'LOGIN_FAILURE',
  LOGOUT: 'LOGOUT',
  REGISTER_START: 'REGISTER_START',
  REGISTER_SUCCESS: 'REGISTER_SUCCESS',
  REGISTER_FAILURE: 'REGISTER_FAILURE',
  LOAD_USER_START: 'LOAD_USER_START',
  LOAD_USER_SUCCESS: 'LOAD_USER_SUCCESS',
  LOAD_USER_FAILURE: 'LOAD_USER_FAILURE',
};

// Initial state
const initialState = {
  user: null,
  token: localStorage.getItem('access_token'),
  isLoading: false,
  isAuthenticated: false,
  error: null,
};

// Reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN_START:
    case AUTH_ACTIONS.REGISTER_START:
    case AUTH_ACTIONS.LOAD_USER_START:
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case AUTH_ACTIONS.LOGIN_SUCCESS:
    case AUTH_ACTIONS.REGISTER_SUCCESS:
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };

    case AUTH_ACTIONS.LOAD_USER_SUCCESS:
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        user: action.payload,
        error: null,
      };

    case AUTH_ACTIONS.LOGIN_FAILURE:
    case AUTH_ACTIONS.REGISTER_FAILURE:
    case AUTH_ACTIONS.LOAD_USER_FAILURE:
      return {
        ...state,
        isLoading: false,
        isAuthenticated: false,
        user: null,
        token: null,
        error: action.payload,
      };

    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        error: null,
      };

    default:
      return state;
  }
};

// Auth Provider
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  // Load user from token on app start
  useEffect(() => {
    const loadUser = async () => {
      if (state.token) {
        try {
          console.log('[AUTH CONTEXT] Loading user from token...');
          dispatch({ type: AUTH_ACTIONS.LOAD_USER_START });
          const response = await authAPI.getCurrentUser();
          console.log('[AUTH CONTEXT] User loaded from /me endpoint:', response.data.user);
          console.log('[AUTH CONTEXT] User role from /me:', response.data.user?.role);
          dispatch({
            type: AUTH_ACTIONS.LOAD_USER_SUCCESS,
            payload: response.data.user
          });
        } catch (error) {
          console.error('[AUTH CONTEXT] Failed to load user:', error.response?.data?.error);
          dispatch({
            type: AUTH_ACTIONS.LOAD_USER_FAILURE,
            payload: error.response?.data?.error || 'Failed to load user'
          });
          localStorage.removeItem('access_token');
          localStorage.removeItem('user');
        }
      }
    };

    loadUser();
  }, [state.token]);

  // Login
  const login = async (credentials) => {
    try {
      console.log('[AUTH CONTEXT] Login attempt with:', credentials.username);
      dispatch({ type: AUTH_ACTIONS.LOGIN_START });
      const response = await authAPI.login(credentials);
      const { user, access_token } = response.data;

      console.log('[AUTH CONTEXT] Login response received:', response.data);
      console.log('[AUTH CONTEXT] User object:', user);
      console.log('[AUTH CONTEXT] User role:', user?.role);
      
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('user', JSON.stringify(user));

      dispatch({
        type: AUTH_ACTIONS.LOGIN_SUCCESS,
        payload: { user, token: access_token }
      });

      console.log('[AUTH CONTEXT] Login success, dispatched user:', user);
      return { success: true, user };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Login failed';
      console.error('[AUTH CONTEXT] Login failed:', errorMessage);
      dispatch({
        type: AUTH_ACTIONS.LOGIN_FAILURE,
        payload: errorMessage
      });
      return { success: false, error: errorMessage };
    }
  };

  // Register
  const register = async (userData) => {
    try {
      dispatch({ type: AUTH_ACTIONS.REGISTER_START });
      const response = await authAPI.register(userData);
      const { user, access_token } = response.data;

      localStorage.setItem('access_token', access_token);
      localStorage.setItem('user', JSON.stringify(user));

      dispatch({
        type: AUTH_ACTIONS.REGISTER_SUCCESS,
        payload: { user, token: access_token }
      });

      return { success: true, user };
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Registration failed';
      dispatch({
        type: AUTH_ACTIONS.REGISTER_FAILURE,
        payload: errorMessage
      });
      return { success: false, error: errorMessage };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
  };

  // Refresh user data from backend
  const refreshUser = async () => {
    if (state.token && !isRefreshing) {
      try {
        console.log('[AUTH CONTEXT] Refreshing user data...');
        setIsRefreshing(true);
        dispatch({ type: AUTH_ACTIONS.LOAD_USER_START });
        const response = await authAPI.getCurrentUser();
        console.log('[AUTH CONTEXT] User data refreshed:', response.data.user);
        console.log('[AUTH CONTEXT] Updated user role:', response.data.user?.role);
        dispatch({
          type: AUTH_ACTIONS.LOAD_USER_SUCCESS,
          payload: response.data.user
        });
        return response.data.user;
      } catch (error) {
        console.error('[AUTH CONTEXT] Failed to refresh user:', error.response?.data?.error);
        dispatch({
          type: AUTH_ACTIONS.LOAD_USER_FAILURE,
          payload: error.response?.data?.error || 'Failed to refresh user'
        });
        return null;
      } finally {
        setIsRefreshing(false);
      }
    }
    return null;
  };

  // Check if user is admin
  const isAdmin = () => {
    const result = state.user?.role === 'admin';
    console.log('[AUTH CONTEXT] isAdmin() called');
    console.log('[AUTH CONTEXT] Current user:', state.user);
    console.log('[AUTH CONTEXT] User role:', state.user?.role);
    console.log('[AUTH CONTEXT] isAdmin result:', result);

    return result;
  };

  const value = {
    ...state,
    login,
    register,
    logout,
    refreshUser,
    isAdmin,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export { AuthContext };
export default AuthContext;