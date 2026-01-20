import { useState } from 'react';
import type { TimeWindow, Category, DayOfWeek } from '../types';
import { getCategoryDisplayName } from '../types';

interface NotificationSettingsProps {
  enabled: boolean;
  permissionGranted: boolean;
  timeWindows: TimeWindow[];
  cooldownDays: number;
  onEnableNotifications: () => Promise<boolean>;
  onDisableNotifications: () => void;
  onUpdateTimeWindow: (windowId: string, updates: Partial<TimeWindow>) => void;
  onUpdateCooldownDays: (days: number) => void;
}

export const NotificationSettings = ({
  enabled,
  permissionGranted,
  timeWindows,
  cooldownDays,
  onEnableNotifications,
  onDisableNotifications,
  onUpdateTimeWindow,
  onUpdateCooldownDays,
}: NotificationSettingsProps) => {
  const [editingWindow, setEditingWindow] = useState<string | null>(null);

  const handleEnableNotifications = async () => {
    const granted = await onEnableNotifications();
    if (!granted) {
      alert('Notification permission was denied. Please enable notifications in your browser settings.');
    }
  };

  const formatTime = (hour: number, minute: number) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    const displayMinute = minute.toString().padStart(2, '0');
    return `${displayHour}:${displayMinute} ${period}`;
  };

  const allCategories: Category[] = ['music-artist', 'music-album', 'podcast', 'movie', 'tv-show', 'book'];
  const allDays: DayOfWeek[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  const toggleCategory = (windowId: string, category: Category, currentCategories: Category[]) => {
    const newCategories = currentCategories.includes(category)
      ? currentCategories.filter(c => c !== category)
      : [...currentCategories, category];

    if (newCategories.length === 0) {
      alert('At least one category must be selected');
      return;
    }

    onUpdateTimeWindow(windowId, { categories: newCategories });
  };

  const toggleDay = (windowId: string, day: DayOfWeek, currentDays: DayOfWeek[]) => {
    const newDays = currentDays.includes(day)
      ? currentDays.filter(d => d !== day)
      : [...currentDays, day];

    if (newDays.length === 0) {
      alert('At least one day must be selected');
      return;
    }

    onUpdateTimeWindow(windowId, { activeDays: newDays });
  };

  return (
    <div className="space-y-6">
      {/* Notification Toggle */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Browser Notifications</h3>
            <p className="text-sm text-gray-600 mt-1">
              {permissionGranted
                ? 'Notifications are enabled. You will receive reminders during your configured time windows.'
                : 'Enable notifications to receive culture reminders at the right times.'}
            </p>
          </div>
          <button
            onClick={enabled ? onDisableNotifications : handleEnableNotifications}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              enabled
                ? 'bg-red-600 text-white hover:bg-red-700'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {enabled ? 'Disable' : 'Enable'}
          </button>
        </div>
      </div>

      {/* Cooldown Settings */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Notification Cooldown</h3>
        <p className="text-sm text-gray-600 mb-4">
          Don't notify me about the same item within:
        </p>
        <div className="flex items-center gap-3">
          <input
            type="number"
            min="1"
            max="30"
            value={cooldownDays}
            onChange={(e) => onUpdateCooldownDays(parseInt(e.target.value) || 1)}
            className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <span className="text-gray-700">days</span>
        </div>
      </div>

      {/* Time Windows */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Time Windows</h3>
        <p className="text-sm text-gray-600 mb-4">
          Configure when you want to receive notifications for different types of content.
        </p>

        <div className="space-y-4">
          {timeWindows.map(window => (
            <div
              key={window.id}
              className={`border rounded-lg p-4 transition-all ${
                window.enabled ? 'border-blue-200 bg-blue-50' : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h4 className="font-semibold text-gray-900">{window.name}</h4>
                    <span className="text-sm text-gray-600">
                      {formatTime(window.startHour, window.startMinute)} - {formatTime(window.endHour, window.endMinute)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    {window.frequency === 'daily' && 'Every day'}
                    {window.frequency === 'every-other-day' && 'Every other day'}
                    {window.frequency === 'weekly' && 'Once a week'}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingWindow(editingWindow === window.id ? null : window.id)}
                    className="px-3 py-1 text-sm text-blue-600 hover:bg-blue-100 rounded transition-colors"
                  >
                    {editingWindow === window.id ? 'Close' : 'Edit'}
                  </button>
                  <button
                    onClick={() => onUpdateTimeWindow(window.id, { enabled: !window.enabled })}
                    className={`px-3 py-1 text-sm rounded transition-colors ${
                      window.enabled
                        ? 'bg-green-600 text-white hover:bg-green-700'
                        : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                    }`}
                  >
                    {window.enabled ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>

              {/* Categories */}
              <div className="mb-3">
                <div className="flex flex-wrap gap-2">
                  {window.categories.map(cat => (
                    <span
                      key={cat}
                      className="px-2 py-1 bg-white border border-gray-300 rounded text-xs font-medium text-gray-700"
                    >
                      {getCategoryDisplayName(cat)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Editing Panel */}
              {editingWindow === window.id && (
                <div className="mt-4 pt-4 border-t border-gray-300 space-y-4">
                  {/* Time Range */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time Range</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="time"
                        value={`${window.startHour.toString().padStart(2, '0')}:${window.startMinute.toString().padStart(2, '0')}`}
                        onChange={(e) => {
                          const [hour, minute] = e.target.value.split(':').map(Number);
                          onUpdateTimeWindow(window.id, { startHour: hour, startMinute: minute });
                        }}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <span>to</span>
                      <input
                        type="time"
                        value={`${window.endHour.toString().padStart(2, '0')}:${window.endMinute.toString().padStart(2, '0')}`}
                        onChange={(e) => {
                          const [hour, minute] = e.target.value.split(':').map(Number);
                          onUpdateTimeWindow(window.id, { endHour: hour, endMinute: minute });
                        }}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Frequency */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Frequency</label>
                    <select
                      value={window.frequency}
                      onChange={(e) => onUpdateTimeWindow(window.id, { frequency: e.target.value as TimeWindow['frequency'] })}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="daily">Daily</option>
                      <option value="every-other-day">Every Other Day</option>
                      <option value="weekly">Weekly</option>
                    </select>
                  </div>

                  {/* Categories */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Categories</label>
                    <div className="flex flex-wrap gap-2">
                      {allCategories.map(cat => (
                        <button
                          key={cat}
                          onClick={() => toggleCategory(window.id, cat, window.categories)}
                          className={`px-3 py-1 rounded text-sm transition-colors ${
                            window.categories.includes(cat)
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {getCategoryDisplayName(cat)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Active Days */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Active Days</label>
                    <div className="flex flex-wrap gap-2">
                      {allDays.map(day => (
                        <button
                          key={day}
                          onClick={() => toggleDay(window.id, day, window.activeDays)}
                          className={`px-3 py-1 rounded text-sm transition-colors capitalize ${
                            window.activeDays.includes(day)
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {day.slice(0, 3)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
