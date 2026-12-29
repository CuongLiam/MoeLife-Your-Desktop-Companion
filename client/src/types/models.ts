export type ThemeMode = "light" | "dark";

export type MoodType = "Happy" | "Peaceful" | "Excited" | "Tired" | "Shy" | "Focused";

export type RoomTheme = "Kawaii" | "Cozy" | "Minimal" | "Cyber";
export type TimeOfDay = "Morning" | "Sunset" | "Night";
export type WeatherType = "Sunny" | "Rain" | "Snow";

export interface UserProfile {
  id: string;
  initials: string;
  displayName: string;
  handle: string;
  bio: string;
  level: number;
  xp: number;
  xpMax: number;
  starCoins: number;
  bondLevel: number;
}

export interface CharacterStats {
  name: string;
  mood: MoodType;
  happiness: number;
  fullness: number;
  energy: number;
}

export interface OutfitItem {
  id: string;
  name: string;
  category: "Outfits" | "Accessories";
  unlocked: boolean;
  requiredLevel?: number;
  equipped?: boolean;
}

export interface TodoItem {
  id: string;
  label: string;
  done: boolean;
  priority: "High" | "Medium" | "Low";
}

export interface QuickNote {
  id: string;
  title: string;
  content: string;
  tag: string;
  color: "pink" | "lavender" | "amber" | "sky";
}

export interface AlarmItem {
  id: string;
  time: string;
  label: string;
  repeat: string;
  enabled: boolean;
}

export interface DiaryEntry {
  id: string;
  date: string;
  mood: MoodType;
  title: string;
  content: string;
  tags: string[];
  mediaType?: "photo" | "video";
  duration?: string;
}

export type CollectionCategory =
  | "All"
  | "Outfits"
  | "Accessories"
  | "Rooms"
  | "Audio"
  | "Cursors";

export interface CollectionItem {
  id: string;
  name: string;
  category: Exclude<CollectionCategory, "All">;
  price: number;
  status: "Equipped" | "Owned" | "Locked";
  description: string;
}

export interface CoinTransaction {
  id: string;
  label: string;
  amount: number;
  date: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  read: boolean;
}

export interface WidgetConfig {
  id: string;
  title: string;
  description: string;
  category: "Productivity" | "Lifestyle" | "Entertainment" | "System";
  heightClass: string;
  visibleOnDesktop: boolean;
}

export interface AppSettings {
  roomTheme: RoomTheme;
  alwaysOnTop: boolean;
  clickThrough: boolean;
  smartPauseFullscreen: boolean;
  overlayOpacity: number;
  useCustomCursor: boolean;
  cursorStyle: "Default Cat" | "Pink Paw" | "Star Sparkle" | "Chibi Moe";
  trackForegroundApps: boolean;
  launchWithWindows: boolean;
  language: "English" | "Tiếng Việt";
  soundVolume: number;
  notificationsEnabled: boolean;
}
