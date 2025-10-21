import { useState, useEffect, useCallback, useRef } from 'react';
import { messagesAPI } from '../services/api';

export const useMessages = () => {
  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [currentThread, setCurrentThread] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const pollingIntervalRef = useRef(null);

  // Fetch all messages
  const fetchMessages = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await messagesAPI.getMessages();
      setMessages(response.data.messages);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch messages');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch conversations
  const fetchConversations = useCallback(async () => {
    try {
      setError(null);
      const response = await messagesAPI.getConversations();
      setConversations(response.data.conversations);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch conversations');
    }
  }, []);

  // Fetch message thread
  const fetchMessageThread = useCallback(async (otherUserId) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await messagesAPI.getMessageThread(otherUserId);
      setCurrentThread(response.data.messages);
      return { success: true, messages: response.data.messages, otherUser: response.data.other_user };
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to fetch message thread';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Send message
  const sendMessage = useCallback(async (messageData) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await messagesAPI.sendMessage(messageData);
      const newMessage = response.data.message_data;

      // Update current thread if we're viewing it
      setCurrentThread(prev => [...prev, newMessage]);

      // Update conversations list
      await fetchConversations();

      return { success: true, message: newMessage };
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to send message';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, [fetchConversations]);

  // Mark message as read
  const markMessageRead = useCallback(async (messageId) => {
    try {
      setError(null);
      await messagesAPI.markMessageRead(messageId);

      // Update message in current thread
      setCurrentThread(prev =>
        prev.map(msg =>
          msg.id === messageId ? { ...msg, is_read: true } : msg
        )
      );

      // Update unread count
      setUnreadCount(prev => Math.max(0, prev - 1));

      return { success: true };
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to mark message as read';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  }, []);

  // Get unread count
  const fetchUnreadCount = useCallback(async () => {
    try {
      setError(null);
      const response = await messagesAPI.getUnreadCount();
      setUnreadCount(response.data.unread_count);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch unread count');
    }
  }, []);

  // Start polling for new messages
  const startPolling = useCallback(() => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
    }

    pollingIntervalRef.current = setInterval(() => {
      fetchConversations();
      fetchUnreadCount();
    }, 5000); // Poll every 5 seconds
  }, [fetchConversations, fetchUnreadCount]);

  // Stop polling
  const stopPolling = useCallback(() => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Clear current thread
  const clearCurrentThread = useCallback(() => {
    setCurrentThread([]);
  }, []);

  // Auto-polling effect
  useEffect(() => {
    startPolling();
    return stopPolling;
  }, [startPolling, stopPolling]);

  // Initial data fetch
  useEffect(() => {
    fetchConversations();
    fetchUnreadCount();
  }, [fetchConversations, fetchUnreadCount]);

  return {
    messages,
    conversations,
    currentThread,
    unreadCount,
    isLoading,
    error,
    fetchMessages,
    fetchConversations,
    fetchMessageThread,
    sendMessage,
    markMessageRead,
    fetchUnreadCount,
    startPolling,
    stopPolling,
    clearError,
    clearCurrentThread,
  };
};