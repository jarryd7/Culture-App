# Culture Reminder App

A web application that helps you save cultural content items (music, podcasts, movies, TV shows, books, etc.) and sends you browser notifications at relevant times throughout the day.

## Features

### Core Functionality
- **Add and Manage Items**: Save culture items with title, category, notes, priority, and status
- **Categories**: Music Artists, Music Albums, Podcasts, Movies, TV Shows, Books, and Custom categories
- **Status Tracking**: Track items as "Want to Try", "In Progress", or "Completed"
- **Completed Archive**: View all completed items from the year in a dedicated "Completed" section
- **Priority Levels**: Set priority (High, Medium, Low) to influence notification selection

### Smart Notifications
- **Time-based Windows**: Configure different notification times for different content types
  - Morning Reading (6-9 AM): Books, Podcasts
  - Morning Commute (7-9 AM): Music, Podcasts
  - Lunch Break (12-2 PM): Podcasts, Books
  - Evening Commute (5-7 PM): Music, Podcasts
  - Evening Entertainment (6-10 PM): Movies, TV Shows
  - Night Reading (8-11 PM): Books
- **Customizable**: Edit time ranges, active days, categories, and frequency for each window
- **Smart Selection**: Priority-weighted random selection of items
- **Cooldown Period**: Configurable days before re-notifying about the same item (default: 7 days)
- **Frequency Control**: Set notifications to daily, every other day, or weekly per window

### User Experience
- **Search and Filter**: Search items by title/notes and filter by category
- **LocalStorage**: All data saved locally in your browser
- **Clean UI**: Modern, responsive design with Tailwind CSS

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Modern web browser with notification support

### Installation

1. Navigate to the project directory:
```bash
cd culture-reminder-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to the URL shown (typically `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Usage Guide

### Adding Items

1. Click the **"+ Add New"** button in the header
2. Fill in the form:
   - **Title**: Name of the item (required)
   - **Category**: Select the type of content (required)
   - **Custom Category**: If you selected "Custom", provide a name
   - **Status**: Current status (Want to Try, In Progress, Completed)
   - **Priority**: Optional priority level (affects notification frequency)
   - **Notes**: Optional additional information
3. Click **"Add Item"** to save

### Managing Items

- **Edit**: Click the "Edit" button on any item card
- **Mark Complete**: Click "Mark Complete" to move item to Completed section
- **Start**: Click "Start" to change status to "In Progress"
- **Delete**: Click "Delete" to permanently remove an item
- **Restore**: From Completed section, click "Restore" to move back to Active

### Setting Up Notifications

1. Go to the **"Notification Settings"** tab
2. Click **"Enable"** to request browser notification permission
3. Configure your notification preferences:
   - Adjust **Cooldown Days** (how long before re-notifying about same item)
   - Enable/disable individual time windows
   - Edit time ranges and active days for each window
   - Select which categories to include in each window
   - Set frequency (daily, every other day, weekly)

### How Notifications Work

- The app checks every 15 minutes if any time window is active
- If a window is active, it randomly selects an eligible item from the window's categories
- Priority influences selection: High priority items are chosen 50% of the time, Medium 35%, Low 15%
- Items that were recently notified (within cooldown period) are excluded
- Completed items are excluded from notifications
- Only one notification is sent per time window

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **State Management**: React Hooks + LocalStorage
- **Notifications**: Web Notifications API

## Project Structure

```
culture-reminder-app/
├── src/
│   ├── components/       # React components
│   │   ├── Header.tsx
│   │   ├── ItemCard.tsx
│   │   ├── ItemForm.tsx
│   │   ├── ItemList.tsx
│   │   └── NotificationSettings.tsx
│   ├── hooks/           # Custom React hooks
│   │   ├── useItems.ts
│   │   ├── useLocalStorage.ts
│   │   └── useNotifications.ts
│   ├── types/           # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/           # Utility functions
│   │   ├── notifications.ts
│   │   ├── scheduler.ts
│   │   └── storage.ts
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── package.json
└── vite.config.ts
```

## Browser Compatibility

- Chrome/Edge 89+
- Firefox 88+
- Safari 15.4+
- Any modern browser with Web Notifications API support

## Limitations

- Notifications only work when the browser tab is open (unless installed as PWA)
- Data is stored locally - clearing browser data will delete your items
- No cloud sync between devices
- iOS Safari has limited notification support

## Future Enhancements

- PWA support for background notifications
- Import from external services (Spotify, Goodreads, IMDb, etc.)
- Statistics and insights dashboard
- Cloud sync and multi-device support
- Mobile app (iOS/Android)
- Sharing lists with others
- Smart recommendations based on history

## License

MIT
