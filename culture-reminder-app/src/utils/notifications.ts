import type { CultureItem, TimeWindow, DayOfWeek, Category } from '../types';
import { getCategoryDisplayName, getCategoryIcon } from '../types';

// Check if browser supports notifications
export const isNotificationSupported = (): boolean => {
  return 'Notification' in window;
};

// Request notification permission
export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!isNotificationSupported()) {
    return false;
  }

  try {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  } catch (err) {
    console.error('Error requesting notification permission:', err);
    return false;
  }
};

// Check if notification permission is granted
export const isNotificationPermissionGranted = (): boolean => {
  if (!isNotificationSupported()) {
    return false;
  }
  return Notification.permission === 'granted';
};

// Get current day of week
const getCurrentDayOfWeek = (): DayOfWeek => {
  const days: DayOfWeek[] = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  return days[new Date().getDay()];
};

// Check if current time is within a time window
export const isWithinTimeWindow = (window: TimeWindow): boolean => {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentDay = getCurrentDayOfWeek();

  // Check if today is an active day
  if (!window.activeDays.includes(currentDay)) {
    return false;
  }

  // Convert times to minutes for easier comparison
  const currentTimeInMinutes = currentHour * 60 + currentMinute;
  const startTimeInMinutes = window.startHour * 60 + window.startMinute;
  const endTimeInMinutes = window.endHour * 60 + window.endMinute;

  return currentTimeInMinutes >= startTimeInMinutes && currentTimeInMinutes <= endTimeInMinutes;
};

// Check if a window should trigger based on frequency
export const shouldTriggerByFrequency = (window: TimeWindow): boolean => {
  if (!window.lastNotificationDate) {
    return true;
  }

  const lastNotified = new Date(window.lastNotificationDate);
  const now = new Date();
  const daysSinceLastNotification = Math.floor(
    (now.getTime() - lastNotified.getTime()) / (1000 * 60 * 60 * 24)
  );

  switch (window.frequency) {
    case 'daily':
      return daysSinceLastNotification >= 1;
    case 'every-other-day':
      return daysSinceLastNotification >= 2;
    case 'weekly':
      return daysSinceLastNotification >= 7;
    default:
      return true;
  }
};

// Get active time windows for current time
export const getActiveTimeWindows = (windows: TimeWindow[]): TimeWindow[] => {
  return windows.filter(
    window =>
      window.enabled &&
      isWithinTimeWindow(window) &&
      shouldTriggerByFrequency(window)
  );
};

// Filter items that haven't been notified recently
export const filterEligibleItems = (
  items: CultureItem[],
  categories: Category[],
  cooldownDays: number
): CultureItem[] => {
  const now = new Date();

  return items.filter(item => {
    // Only include items that are not completed
    if (item.status === 'completed') {
      return false;
    }

    // Check if item category matches
    if (!categories.includes(item.category)) {
      return false;
    }

    // Check cooldown period
    if (item.lastNotified) {
      const lastNotified = new Date(item.lastNotified);
      const daysSinceNotification = Math.floor(
        (now.getTime() - lastNotified.getTime()) / (1000 * 60 * 60 * 24)
      );
      return daysSinceNotification >= cooldownDays;
    }

    return true;
  });
};

// Select a random item from array
export const selectRandomItem = (items: CultureItem[]): CultureItem | null => {
  if (items.length === 0) {
    return null;
  }

  // Prioritize high priority items
  const highPriorityItems = items.filter(item => item.priority === 'high');
  const mediumPriorityItems = items.filter(item => item.priority === 'medium');
  const lowPriorityItems = items.filter(item => !item.priority || item.priority === 'low');

  // Weighted selection: 50% high, 35% medium, 15% low
  const random = Math.random();
  let selectedPool: CultureItem[];

  if (random < 0.5 && highPriorityItems.length > 0) {
    selectedPool = highPriorityItems;
  } else if (random < 0.85 && mediumPriorityItems.length > 0) {
    selectedPool = mediumPriorityItems;
  } else if (lowPriorityItems.length > 0) {
    selectedPool = lowPriorityItems;
  } else {
    // Fallback to all items if no items in selected priority
    selectedPool = items;
  }

  const randomIndex = Math.floor(Math.random() * selectedPool.length);
  return selectedPool[randomIndex];
};

// Show a browser notification
export const showNotification = (item: CultureItem): void => {
  if (!isNotificationPermissionGranted()) {
    console.warn('Notification permission not granted');
    return;
  }

  const categoryIcon = getCategoryIcon(item.category);
  const categoryName = getCategoryDisplayName(item.category, item.customCategory);

  const notification = new Notification(`${categoryIcon} ${categoryName} Suggestion`, {
    body: `How about: ${item.title}${item.notes ? `\n\n${item.notes}` : ''}`,
    icon: '/vite.svg', // You can replace with your own icon
    badge: '/vite.svg',
    tag: item.id,
    requireInteraction: false,
    silent: false,
  });

  notification.onclick = () => {
    window.focus();
    notification.close();
  };

  // Auto-close after 10 seconds
  setTimeout(() => {
    notification.close();
  }, 10000);
};
