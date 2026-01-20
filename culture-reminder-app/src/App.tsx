import { useState } from 'react';
import type { CultureItem } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useItems } from './hooks/useItems';
import { useNotifications } from './hooks/useNotifications';
import { getActiveItems, getCompletedItems } from './utils/storage';
import { Header } from './components/Header';
import { ItemList } from './components/ItemList';
import { ItemForm } from './components/ItemForm';
import { NotificationSettings } from './components/NotificationSettings';

type Tab = 'active' | 'completed' | 'settings';

function App() {
  const [state, setState] = useLocalStorage();
  const {
    items,
    createItem,
    editItem,
    removeItem,
    markAsCompleted,
    markAsInProgress,
    updateLastNotified,
  } = useItems(state, setState);

  const {
    settings,
    permissionGranted,
    enableNotifications,
    disableNotifications,
    updateTimeWindow,
    updateCooldownDays,
  } = useNotifications(state, setState, updateLastNotified);

  const [activeTab, setActiveTab] = useState<Tab>('active');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<CultureItem | null>(null);

  const activeItems = getActiveItems(items);
  const completedItems = getCompletedItems(items);

  const handleAddNew = () => {
    setEditingItem(null);
    setShowForm(true);
  };

  const handleEdit = (item: CultureItem) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleFormSubmit = (formData: Omit<CultureItem, 'id' | 'dateAdded'>) => {
    if (editingItem) {
      editItem(editingItem.id, formData);
    } else {
      createItem(formData);
    }
    setShowForm(false);
    setEditingItem(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  const handleToggleStatus = (id: string, newStatus: string) => {
    if (newStatus === 'completed') {
      markAsCompleted(id);
    } else if (newStatus === 'in-progress') {
      markAsInProgress(id);
    } else {
      editItem(id, { status: 'want-to-try' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAddNew={handleAddNew}
        activeItemsCount={activeItems.length}
        completedItemsCount={completedItems.length}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'active' && (
          <ItemList
            items={activeItems}
            onEdit={handleEdit}
            onDelete={removeItem}
            onToggleStatus={handleToggleStatus}
            showCompleted={false}
          />
        )}

        {activeTab === 'completed' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Completed Items</h2>
              <p className="text-gray-600 mt-1">
                Track everything you've watched, listened to, and read this year.
              </p>
            </div>
            <ItemList
              items={completedItems}
              onEdit={handleEdit}
              onDelete={removeItem}
              onToggleStatus={handleToggleStatus}
              showCompleted={true}
            />
          </div>
        )}

        {activeTab === 'settings' && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Notification Settings</h2>
              <p className="text-gray-600 mt-1">
                Configure when and how you want to receive culture reminders.
              </p>
            </div>
            <NotificationSettings
              enabled={settings.enabled}
              permissionGranted={permissionGranted}
              timeWindows={settings.timeWindows}
              cooldownDays={settings.notificationCooldownDays}
              onEnableNotifications={enableNotifications}
              onDisableNotifications={disableNotifications}
              onUpdateTimeWindow={updateTimeWindow}
              onUpdateCooldownDays={updateCooldownDays}
            />
          </div>
        )}
      </main>

      {showForm && (
        <ItemForm
          item={editingItem || undefined}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}
    </div>
  );
}

export default App;
