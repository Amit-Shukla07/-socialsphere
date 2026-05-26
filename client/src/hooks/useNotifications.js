import { useCallback, useEffect, useState } from 'react';
import * as notificationApi from '../services/notificationService.js';
import { useAuth } from '../context/AuthContext.jsx';

export const useNotifications = () => {
  const { isAuthenticated } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);

  const refreshUnread = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      const { data } = await notificationApi.getUnreadCount();
      setUnreadCount(data.data.count);
    } catch {
      setUnreadCount(0);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshUnread();
    const interval = setInterval(refreshUnread, 30000);
    return () => clearInterval(interval);
  }, [refreshUnread]);

  return { unreadCount, refreshUnread };
};
