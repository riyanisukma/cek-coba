import { AppItem, NotificationItem, WallpaperOption } from '../types/ios';

export const WALLPAPERS: WallpaperOption[] = [
  {
    id: 'custom-pin',
    name: 'Custom Wallpaper',
    type: 'image',
    url: 'https://i.pinimg.com/736x/c0/7f/d2/c07fd20de8db49bb0de54dee353c652c.jpg',
    textColor: 'light',
  },
  {
    id: 'nebula',
    name: 'iOS Ribbon Nebula',
    type: 'image',
    url: '/src/assets/images/ios_wallpaper_nebula_1793170867386.jpg',
    textColor: 'light',
  },
  {
    id: 'mountain',
    name: 'Alpine Twilight',
    type: 'image',
    url: '/src/assets/images/ios_wallpaper_mountain_1793170867554.jpg',
    textColor: 'light',
  },
  {
    id: 'midnight',
    name: 'Titanium Midnight',
    type: 'gradient',
    gradient: 'linear-gradient(135deg, #090A0F 0%, #151828 50%, #1A2035 100%)',
    textColor: 'light',
  },
  {
    id: 'sunset-amber',
    name: 'Solar Amber',
    type: 'gradient',
    gradient: 'linear-gradient(160deg, #1b092b 0%, #4a154b 40%, #a43859 75%, #e07a5f 100%)',
    textColor: 'light',
  },
  {
    id: 'aurora-emerald',
    name: 'Aurora Emerald',
    type: 'gradient',
    gradient: 'linear-gradient(145deg, #021B1A 0%, #064E3B 40%, #047857 70%, #10B981 100%)',
    textColor: 'light',
  },
];

export const DOCK_APPS: AppItem[] = [
  { id: 'phone', name: 'Phone', iconType: 'phone', badge: 1, category: 'Utilities' },
  { id: 'safari', name: 'Safari', iconType: 'safari', category: 'Utilities' },
  { id: 'messages', name: 'Messages', iconType: 'messages', badge: 3, category: 'Social' },
  { id: 'music', name: 'Music', iconType: 'music', category: 'Entertainment' },
];

export const HOMESCREEN_PAGE_1_APPS: AppItem[] = [
  { id: 'photos', name: 'Photos', iconType: 'photos', category: 'Entertainment' },
  { id: 'camera', name: 'Camera', iconType: 'camera', category: 'Utilities' },
  { id: 'mail', name: 'Mail', iconType: 'mail', badge: 8, category: 'Productivity' },
  { id: 'maps', name: 'Maps', iconType: 'maps', category: 'Utilities' },
  { id: 'notes', name: 'Notes', iconType: 'notes', category: 'Productivity' },
  { id: 'health', name: 'Health', iconType: 'health', category: 'Utilities' },
  { id: 'settings', name: 'Settings', iconType: 'settings', badge: 1, category: 'Utilities' },
  { id: 'calendar', name: 'Calendar', iconType: 'calendar', category: 'Productivity' },
  { id: 'files', name: 'Files', iconType: 'files', category: 'Productivity' },
];

export const HOMESCREEN_PAGE_2_APPS: AppItem[] = [
  { id: 'wallet', name: 'Wallet', iconType: 'wallet', category: 'Finance' },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    app: 'Messages',
    icon: 'messages',
    title: 'Sarah Jenkins',
    message: 'Are we still meeting up for coffee at 3pm? Let me know!',
    time: '4m ago',
    unread: true,
  },
  {
    id: 'n2',
    app: 'Fitness',
    icon: 'health',
    title: 'Move Goal Closed!',
    message: 'Awesome work! You reached 520 / 500 kcal today. Keep the streak going!',
    time: '28m ago',
    unread: true,
  },
  {
    id: 'n3',
    app: 'Calendar',
    icon: 'calendar',
    title: 'Design Review & Architecture',
    message: 'In 35 minutes · Room 4B / Google Meet',
    time: '45m ago',
    unread: false,
  },
];
