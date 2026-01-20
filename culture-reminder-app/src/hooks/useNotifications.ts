import { useEffect, useRef } from 'react';
import type { AppState, TimeWindow } from '../types';
import { NotificationScheduler } from '../utils/scheduler';
import {
  requestNotificationPermission,
  isNotificationPermissionGranted,
} from '../utils/notifications';

export const useNotifications = (
  state: AppState,
  setState: React.Dispatch<React.SetStateAction<AppState>>,
  updateLastNotified: (itemId: string) => void
) => {
  const schedulerRef = useRef<NotificationScheduler | null>(null);

  // Initialize scheduler
  useEffect(() => {
    schedulerRef.current = new NotificationScheduler();

    return () => {
      schedulerRef.current?.stop();
    };
  }, []);

  // Start/stop scheduler based on settings
  useEffect(() => {
    if (!schedulerRef.current) return;

    if (state.notificationSettings.enabled && state.permissionGranted) {
      schedulerRef.current.start(
        state.items,
        state.notificationSettings,
        (itemId: string, windowId: string) => {
          // Update item's last notified time
          updateLastNotified(itemId);

          // Update window's last notification date
          setState(prevState => ({
            ...prevState,
            notificationSettings: {
              ...prevState.notificationSettings,
              timeWindows: prevState.notificationSettings.timeWindows.map(window =>
                window.id === windowId
                  ? { ...window, lastNotificationDate: new Date().toISOString() }
                  : window
              ),
            },
          }));
        }
      );
    } else {
      schedulerRef.current.stop();
    }
  }, [state.items, state.notificationSettings, state.permissionGranted, updateLastNotified, setState]);

  const enableNotifications = async () => {
    const granted = await requestNotificationPermission();
    if (granted) {
      setState(prevState => ({
        ...prevState,
        permissionGranted: true,
        notificationSettings: {
          ...prevState.notificationSettings,
          enabled: true,
        },
      }));
    }
    return granted;
  };

  const disableNotifications = () => {
    setState(prevState => ({
      ...prevState,
      notificationSettings: {
        ...prevState.notificationSettings,
        enabled: false,
      },
    }));
  };

  const updateTimeWindow = (windowId: string, updates: Partial<TimeWindow>) => {
    setState(prevState => ({
      ...prevState,
      notificationSettings: {
        ...prevState.notificationSettings,
        timeWindows: prevState.notificationSettings.timeWindows.map(window =>
          window.id === windowId ? { ...window, ...updates } : window
        ),
      },
    }));
  };

  const addTimeWindow = (window: Omit<TimeWindow, 'id'>) => {
    const newWindow: TimeWindow = {
      ...window,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };

    setState(prevState => ({
      ...prevState,
      notificationSettings: {
        ...prevState.notificationSettings,
        timeWindows: [...prevState.notificationSettings.timeWindows, newWindow],
      },
    }));
  };

  const deleteTimeWindow = (windowId: string) => {
    setState(prevState => ({
      ...prevState,
      notificationSettings: {
        ...prevState.notificationSettings,
        timeWindows: prevState.notificationSettings.timeWindows.filter(
          window => window.id !== windowId
        ),
      },
    }));
  };

  const updateCooldownDays = (days: number) => {
    setState(prevState => ({
      ...prevState,
      notificationSettings: {
        ...prevState.notificationSettings,
        notificationCooldownDays: days,
      },
    }));
  };

  return {
    settings: state.notificationSettings,
    permissionGranted: state.permissionGranted,
    isPermissionGranted: isNotificationPermissionGranted(),
    enableNotifications,
    disableNotifications,
    updateTimeWindow,
    addTimeWindow,
    deleteTimeWindow,
    updateCooldownDays,
  };
};
