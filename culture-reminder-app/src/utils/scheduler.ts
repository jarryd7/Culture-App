import type { CultureItem, TimeWindow, NotificationSettings } from '../types';
import {
  getActiveTimeWindows,
  filterEligibleItems,
  selectRandomItem,
  showNotification,
} from './notifications';

export class NotificationScheduler {
  private intervalId: number | null = null;
  private checkIntervalMs = 15 * 60 * 1000; // Check every 15 minutes
  private notifiedWindows = new Set<string>(); // Track which windows have notified in current period

  start(
    items: CultureItem[],
    settings: NotificationSettings,
    onItemNotified: (itemId: string, windowId: string) => void
  ): void {
    if (!settings.enabled) {
      this.stop();
      return;
    }

    // Clear any existing interval
    this.stop();

    // Check immediately on start
    this.checkAndNotify(items, settings, onItemNotified);

    // Then check periodically
    this.intervalId = window.setInterval(() => {
      this.checkAndNotify(items, settings, onItemNotified);
    }, this.checkIntervalMs);
  }

  stop(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.notifiedWindows.clear();
  }

  private checkAndNotify(
    items: CultureItem[],
    settings: NotificationSettings,
    onItemNotified: (itemId: string, windowId: string) => void
  ): void {
    // Get currently active time windows
    const activeWindows = getActiveTimeWindows(settings.timeWindows);

    activeWindows.forEach(window => {
      // Check if we've already notified for this window in this period
      if (this.notifiedWindows.has(window.id)) {
        return;
      }

      // Get eligible items for this window's categories
      const eligibleItems = filterEligibleItems(
        items,
        window.categories,
        settings.notificationCooldownDays
      );

      // Select a random item
      const selectedItem = selectRandomItem(eligibleItems);

      if (selectedItem) {
        // Show notification
        showNotification(selectedItem);

        // Mark this window as notified
        this.notifiedWindows.add(window.id);

        // Callback to update state
        onItemNotified(selectedItem.id, window.id);

        // Reset the notified windows set after the window ends
        this.scheduleWindowReset(window.id, window.endHour, window.endMinute);
      }
    });

    // Clean up notifiedWindows for windows that are no longer active
    this.cleanupNotifiedWindows(activeWindows);
  }

  private scheduleWindowReset(windowId: string, endHour: number, endMinute: number): void {
    const now = new Date();
    const windowEnd = new Date(now);
    windowEnd.setHours(endHour, endMinute, 0, 0);

    // If the window end is in the past today, it's already over
    if (windowEnd < now) {
      return;
    }

    const timeUntilEnd = windowEnd.getTime() - now.getTime();

    setTimeout(() => {
      this.notifiedWindows.delete(windowId);
    }, timeUntilEnd);
  }

  private cleanupNotifiedWindows(activeWindows: TimeWindow[]): void {
    const activeWindowIds = new Set(activeWindows.map(w => w.id));
    const notifiedWindowIds = Array.from(this.notifiedWindows);

    notifiedWindowIds.forEach(id => {
      if (!activeWindowIds.has(id)) {
        this.notifiedWindows.delete(id);
      }
    });
  }

  isRunning(): boolean {
    return this.intervalId !== null;
  }
}
