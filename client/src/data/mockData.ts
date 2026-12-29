import type {
  AlarmItem,
  AppSettings,
  CharacterStats,
  CoinTransaction,
  CollectionItem,
  DiaryEntry,
  NotificationItem,
  OutfitItem,
  QuickNote,
  TodoItem,
  UserProfile,
  WidgetConfig,
} from "../types/models";

export const INITIAL_PROFILE: UserProfile = {
  id: "usr-001",
  initials: "IY",
  displayName: "Inori Y.",
  handle: "@moelife_user",
  bio: "Building cozy habits & focusing with MoeLife every day ♡",
  level: 3,
  xp: 120,
  xpMax: 300,
  starCoins: 1240,
  bondLevel: 3,
};

export const INITIAL_CHARACTER: CharacterStats = {
  name: "Inori",
  mood: "Happy",
  happiness: 90,
  fullness: 70,
  energy: 80,
};

export const INITIAL_OUTFITS: OutfitItem[] = [
  { id: "out-1", name: "Default Coral Dress", category: "Outfits", unlocked: true, equipped: true },
  { id: "out-2", name: "Cozy Cat Hoodie", category: "Outfits", unlocked: true },
  { id: "out-3", name: "School Uniform", category: "Outfits", unlocked: true },
  { id: "out-4", name: "Headphones (Lv.4)", category: "Accessories", unlocked: false, requiredLevel: 4 },
  { id: "out-5", name: "Glasses (Lv.3)", category: "Accessories", unlocked: true },
  { id: "out-6", name: "Cat Ears", category: "Accessories", unlocked: true },
  { id: "out-7", name: "Scarf", category: "Accessories", unlocked: true },
  { id: "out-8", name: "Maid Outfit (Lv.5)", category: "Outfits", unlocked: false, requiredLevel: 5 },
  { id: "out-9", name: "Raincoat (Lv.6)", category: "Outfits", unlocked: false, requiredLevel: 6 },
];

export const EXPRESSIONS = [
  "Happy",
  "Shy",
  "Sleepy",
  "Focused",
  "Pout",
  "Excited",
  "Surprised",
  "Relaxed",
  "Thinking",
  "Wink",
  "Proud",
  "Teary",
];

export const ANIMATIONS = [
  { id: "anim-1", name: "Idle Breathing", duration: "Loop", category: "Idle" },
  { id: "anim-2", name: "Friendly Wave", duration: "2.4s", category: "Greeting" },
  { id: "anim-3", name: "Headpat Blush", duration: "1.8s", category: "Reaction" },
  { id: "anim-4", name: "Sleepy Yawn", duration: "3.1s", category: "Idle" },
  { id: "anim-5", name: "Excited Jump", duration: "1.5s", category: "Reaction" },
  { id: "anim-6", name: "Focus Typing", duration: "Loop", category: "Work" },
];

export const INITIAL_TODOS: TodoItem[] = [
  { id: "todo-1", label: "Finish UI design", done: true, priority: "High" },
  { id: "todo-2", label: "Study Japanese", done: true, priority: "Medium" },
  { id: "todo-3", label: "Play Valorant", done: false, priority: "Low" },
  { id: "todo-4", label: "Read Manga", done: false, priority: "Low" },
  { id: "todo-5", label: "Workout", done: false, priority: "High" },
];

export const INITIAL_NOTES: QuickNote[] = [
  {
    id: "note-1",
    title: "UI Polish Ideas",
    content: "Refine dark mode glass opacity and add subtle hover lift on cards.",
    tag: "#design",
    color: "pink",
  },
  {
    id: "note-2",
    title: "Japanese Vocab",
    content: "集中 (しゅうちゅう) = focus, 休憩 (きゅうけい) = break.",
    tag: "#study",
    color: "lavender",
  },
  {
    id: "note-3",
    title: "Weekend Plan",
    content: "Finish reading chapter 12, go for a sunset walk.",
    tag: "#life",
    color: "amber",
  },
];

export const INITIAL_ALARMS: AlarmItem[] = [
  { id: "al-1", time: "08:00", label: "Morning Wake Up", repeat: "Weekdays", enabled: true },
  { id: "al-2", time: "14:20", label: "20-20-20 Eye Break", repeat: "Every 20m", enabled: true },
  { id: "al-3", time: "23:30", label: "Wind Down & Sleep", repeat: "Daily", enabled: false },
];

export const INITIAL_DIARY: DiaryEntry[] = [
  {
    id: "dia-1",
    date: "Apr 24",
    mood: "Happy",
    title: "Finished MoeLife UI draft!",
    content: "Wrapped up all 7 screens and added a clean dark mode toggle.",
    tags: ["#ui", "#design", "#moelife"],
    mediaType: "photo",
  },
  {
    id: "dia-2",
    date: "Apr 23",
    mood: "Peaceful",
    title: "Evening walk after studying",
    content: "The sunset sky was super pastel pink today.",
    tags: ["#sunset", "#walk", "#chill"],
    mediaType: "video",
    duration: "0:18",
  },
  {
    id: "dia-3",
    date: "Apr 22",
    mood: "Excited",
    title: "Late night gaming session",
    content: "Played 3 ranked games with friends and hit a new peak!",
    tags: ["#gaming", "#friends", "#cat"],
    mediaType: "photo",
  },
];

export const INITIAL_COLLECTION: CollectionItem[] = [
  {
    id: "col-1",
    name: "Pastel Headset",
    category: "Accessories",
    price: 200,
    status: "Equipped",
    description: "Cozy pastel wireless headset with cat ear accents.",
  },
  {
    id: "col-2",
    name: "Sakura Hairpin",
    category: "Accessories",
    price: 150,
    status: "Locked",
    description: "Delicate spring cherry blossom hairpin for Inori.",
  },
  {
    id: "col-3",
    name: "Rain Ambience Pack",
    category: "Audio",
    price: 300,
    status: "Locked",
    description: "Lo-fi window rain and soft café chatter soundscapes.",
  },
  {
    id: "col-4",
    name: "Minimalist Room",
    category: "Rooms",
    price: 600,
    status: "Locked",
    description: "Clean sunlit Scandinavian desk setup for deep focus.",
  },
  {
    id: "col-5",
    name: "Cat Paw Cursor",
    category: "Cursors",
    price: 120,
    status: "Owned",
    description: "Adorable animated pink cat paw cursor theme.",
  },
  {
    id: "col-6",
    name: "Twilight Desk Lamp",
    category: "Rooms",
    price: 180,
    status: "Locked",
    description: "Warm sunset-reactive desk lamp prop.",
  },
  {
    id: "col-7",
    name: "Cozy Cardigan",
    category: "Outfits",
    price: 250,
    status: "Locked",
    description: "Soft cream knitted cardigan for chilly evenings.",
  },
  {
    id: "col-8",
    name: "Spring Blossom BG",
    category: "Rooms",
    price: 450,
    status: "Locked",
    description: "Animated drifting sakura petals background.",
  },
];

export const INITIAL_TRANSACTIONS: CoinTransaction[] = [
  { id: "tx-1", label: "Daily Quest Completed", amount: 120, date: "Apr 24" },
  { id: "tx-2", label: "Pomodoro Focus Streak (2h)", amount: 80, date: "Apr 24" },
  { id: "tx-3", label: "Purchased Cat Paw Cursor", amount: -120, date: "Apr 22" },
  { id: "tx-4", label: "Diary Streak Bonus (7 days)", amount: 200, date: "Apr 21" },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: "not-1", title: "Daily Quest: 1 / 3 tasks completed!", time: "2m ago", read: false },
  { id: "not-2", title: "Inori says: Ready for a 25m focus session?", time: "18m ago", read: false },
  { id: "not-3", title: "Cozy Spring Set is now featured in Collection", time: "2h ago", read: true },
];

export const INITIAL_WIDGETS: WidgetConfig[] = [
  {
    id: "todo",
    title: "To-do List",
    description: "2 / 5 done • High/Med/Low priorities",
    category: "Productivity",
    heightClass: "h-[236px]",
    visibleOnDesktop: true,
  },
  {
    id: "notes",
    title: "Quick Notes",
    description: "Pinned pastel sticky notes with tags",
    category: "Productivity",
    heightClass: "h-[176px]",
    visibleOnDesktop: true,
  },
  {
    id: "music",
    title: "Music & Game Activity",
    description: "Sparkling Days • Active Game: Valorant (45m)",
    category: "Entertainment",
    heightClass: "h-[236px]",
    visibleOnDesktop: true,
  },
  {
    id: "pomodoro",
    title: "Pomodoro Timer",
    description: "25:00 Focus • Today total: 2h 15m",
    category: "Productivity",
    heightClass: "h-[220px]",
    visibleOnDesktop: true,
  },
  {
    id: "calendar",
    title: "Calendar",
    description: "April 2025 • Upcoming: Team Sync 15:00",
    category: "Lifestyle",
    heightClass: "h-[220px]",
    visibleOnDesktop: false,
  },
  {
    id: "alarms",
    title: "Alarms & Reminders",
    description: "08:00 Morning • 20-20-20 Eye Break",
    category: "Lifestyle",
    heightClass: "h-[140px]",
    visibleOnDesktop: true,
  },
  {
    id: "pc",
    title: "PC Resource Monitor",
    description: "CPU 28% • RAM 61% • GPU 15% • Temp 54°C",
    category: "System",
    heightClass: "h-[180px]",
    visibleOnDesktop: true,
  },
  {
    id: "clock",
    title: "Clock & Weather",
    description: "16:24 • 24°C Sunny • 5-hour forecast",
    category: "Lifestyle",
    heightClass: "h-[220px]",
    visibleOnDesktop: true,
  },
];

export const INITIAL_SETTINGS: AppSettings = {
  roomTheme: "Kawaii",
  alwaysOnTop: true,
  clickThrough: true,
  smartPauseFullscreen: true,
  overlayOpacity: 82,
  useCustomCursor: true,
  cursorStyle: "Default Cat",
  trackForegroundApps: true,
  launchWithWindows: true,
  language: "English",
  soundVolume: 65,
  notificationsEnabled: true,
};
