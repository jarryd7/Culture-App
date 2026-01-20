interface HeaderProps {
  activeTab: 'active' | 'completed' | 'settings';
  onTabChange: (tab: 'active' | 'completed' | 'settings') => void;
  onAddNew: () => void;
  activeItemsCount: number;
  completedItemsCount: number;
}

export const Header = ({ activeTab, onTabChange, onAddNew, activeItemsCount, completedItemsCount }: HeaderProps) => {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">Culture Reminder</h1>
            <span className="text-sm text-gray-500 hidden sm:inline">
              Stay inspired by your curated content
            </span>
          </div>
          {activeTab !== 'settings' && (
            <button
              onClick={onAddNew}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
            >
              + Add New
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 -mb-px">
          <button
            onClick={() => onTabChange('active')}
            className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'active'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
            }`}
          >
            Active ({activeItemsCount})
          </button>
          <button
            onClick={() => onTabChange('completed')}
            className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'completed'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
            }`}
          >
            Completed ({completedItemsCount})
          </button>
          <button
            onClick={() => onTabChange('settings')}
            className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'settings'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
            }`}
          >
            Notification Settings
          </button>
        </div>
      </div>
    </header>
  );
};
