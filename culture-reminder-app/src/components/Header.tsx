interface HeaderProps {
  activeTab: 'active' | 'completed' | 'settings';
  onTabChange: (tab: 'active' | 'completed' | 'settings') => void;
  onAddNew: () => void;
  activeItemsCount: number;
  completedItemsCount: number;
}

export const Header = ({ activeTab, onTabChange, onAddNew, activeItemsCount, completedItemsCount }: HeaderProps) => {
  return (
    <header className="bg-gradient-to-r from-purple-600 via-purple-700 to-indigo-700 shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎭</span>
            <div>
              <h1 className="text-2xl font-bold text-white">Culture Reminder</h1>
              <p className="text-purple-200 text-sm hidden sm:block">Your personalized culture companion</p>
            </div>
          </div>
          {activeTab !== 'settings' && (
            <button
              onClick={onAddNew}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white rounded-lg hover:from-amber-500 hover:to-orange-600 transition-all font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200"
            >
              <span className="flex items-center gap-2">
                <span className="text-lg">+</span>
                <span>Add New</span>
              </span>
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 pb-0">
          <button
            onClick={() => onTabChange('active')}
            className={`px-6 py-3 font-semibold text-sm rounded-t-lg transition-all duration-200 ${
              activeTab === 'active'
                ? 'bg-white text-purple-700 shadow-md'
                : 'bg-purple-500/30 text-white hover:bg-purple-500/50'
            }`}
          >
            <span className="flex items-center gap-2">
              <span>📋</span>
              <span>Active</span>
              <span className={`ml-1 px-2 py-0.5 rounded-full text-xs font-bold ${
                activeTab === 'active' ? 'bg-purple-100 text-purple-700' : 'bg-white/20 text-white'
              }`}>
                {activeItemsCount}
              </span>
            </span>
          </button>
          <button
            onClick={() => onTabChange('completed')}
            className={`px-6 py-3 font-semibold text-sm rounded-t-lg transition-all duration-200 ${
              activeTab === 'completed'
                ? 'bg-white text-purple-700 shadow-md'
                : 'bg-purple-500/30 text-white hover:bg-purple-500/50'
            }`}
          >
            <span className="flex items-center gap-2">
              <span>✅</span>
              <span>Completed</span>
              <span className={`ml-1 px-2 py-0.5 rounded-full text-xs font-bold ${
                activeTab === 'completed' ? 'bg-purple-100 text-purple-700' : 'bg-white/20 text-white'
              }`}>
                {completedItemsCount}
              </span>
            </span>
          </button>
          <button
            onClick={() => onTabChange('settings')}
            className={`px-6 py-3 font-semibold text-sm rounded-t-lg transition-all duration-200 ${
              activeTab === 'settings'
                ? 'bg-white text-purple-700 shadow-md'
                : 'bg-purple-500/30 text-white hover:bg-purple-500/50'
            }`}
          >
            <span className="flex items-center gap-2">
              <span>⚙️</span>
              <span>Settings</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
