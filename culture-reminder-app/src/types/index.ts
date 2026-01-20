export type Category =
  | 'music-artist'
  | 'music-album'
  | 'podcast'
  | 'movie'
  | 'tv-show'
  | 'book'
  | 'custom';

export type ItemStatus = 'want-to-try' | 'in-progress' | 'completed';

export type Priority = 'low' | 'medium' | 'high';

export interface CultureItem {
  id: string;
  title: string;
  category: Category;
  customCategory?: string; // For 'custom' category type
  notes?: string;
  status: ItemStatus;
  priority?: Priority;
  dateAdded: string; // ISO date string
  dateCompleted?: string; // ISO date string
  lastNotified?: string; // ISO date string
}

export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface TimeWindow {
  id: string;
  name: string;
  startHour: number; // 0-23
  startMinute: number; // 0-59
  endHour: number; // 0-23
  endMinute: number; // 0-59
  categories: Category[];
  activeDays: DayOfWeek[];
  enabled: boolean;
  frequency: 'daily' | 'every-other-day' | 'weekly';
  lastNotificationDate?: string; // ISO date string
}

export interface NotificationSettings {
  enabled: boolean;
  timeWindows: TimeWindow[];
  notificationCooldownDays: number; // Don't notify same item within X days
}

export interface AppState {
  items: CultureItem[];
  notificationSettings: NotificationSettings;
  permissionGranted: boolean;
}

// Default notification time windows
export const DEFAULT_TIME_WINDOWS: Omit<TimeWindow, 'id'>[] = [
  {
    name: 'Morning Reading',
    startHour: 6,
    startMinute: 0,
    endHour: 9,
    endMinute: 0,
    categories: ['book', 'podcast'],
    activeDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
    enabled: true,
    frequency: 'daily',
  },
  {
    name: 'Morning Commute',
    startHour: 7,
    startMinute: 0,
    endHour: 9,
    endMinute: 0,
    categories: ['music-artist', 'music-album', 'podcast'],
    activeDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
    enabled: true,
    frequency: 'daily',
  },
  {
    name: 'Lunch Break',
    startHour: 12,
    startMinute: 0,
    endHour: 14,
    endMinute: 0,
    categories: ['podcast', 'book'],
    activeDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
    enabled: true,
    frequency: 'daily',
  },
  {
    name: 'Evening Commute',
    startHour: 17,
    startMinute: 0,
    endHour: 19,
    endMinute: 0,
    categories: ['music-artist', 'music-album', 'podcast'],
    activeDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
    enabled: true,
    frequency: 'daily',
  },
  {
    name: 'Evening Entertainment',
    startHour: 18,
    startMinute: 0,
    endHour: 22,
    endMinute: 0,
    categories: ['movie', 'tv-show'],
    activeDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
    enabled: true,
    frequency: 'daily',
  },
  {
    name: 'Night Reading',
    startHour: 20,
    startMinute: 0,
    endHour: 23,
    endMinute: 0,
    categories: ['book'],
    activeDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
    enabled: true,
    frequency: 'daily',
  },
];

// Helper function to get display name for category
export const getCategoryDisplayName = (category: Category, customCategory?: string): string => {
  if (category === 'custom' && customCategory) {
    return customCategory;
  }

  const categoryNames: Record<Category, string> = {
    'music-artist': 'Music Artist',
    'music-album': 'Music Album',
    'podcast': 'Podcast',
    'movie': 'Movie',
    'tv-show': 'TV Show',
    'book': 'Book',
    'custom': 'Custom',
  };

  return categoryNames[category];
};

// Helper function to get category icon emoji
export const getCategoryIcon = (category: Category): string => {
  const categoryIcons: Record<Category, string> = {
    'music-artist': '🎤',
    'music-album': '🎵',
    'podcast': '🎙️',
    'movie': '🎬',
    'tv-show': '📺',
    'book': '📚',
    'custom': '⭐',
  };

  return categoryIcons[category];
};
