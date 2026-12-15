export interface AppItem {
  id: string;
  name: string;
  iconType: 'messages' | 'phone' | 'safari' | 'music' | 'photos' | 'camera' | 'mail' | 'settings' | 'weather' | 'clock' | 'notes' | 'maps' | 'reminders' | 'calculator' | 'health' | 'appstore' | 'files' | 'stocks' | 'podcasts' | 'shortcuts' | 'calendar' | 'wallet';
  badge?: number;
  color?: string;
  category: 'Utilities' | 'Social' | 'Entertainment' | 'Productivity' | 'Finance';
  canDelete?: boolean;
}

export type DynamicIslandMode = 'idle' | 'music' | 'timer' | 'call' | 'expanded-music' | 'expanded-timer';

export interface NotificationItem {
  id: string;
  app: string;
  icon: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
}

export interface WallpaperOption {
  id: string;
  name: string;
  type: 'image' | 'gradient';
  url?: string;
  gradient?: string;
  textColor: 'light' | 'dark';
}
