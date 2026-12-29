import { createContext, useContext, useState } from "react";
import {
  INITIAL_ALARMS,
  INITIAL_CHARACTER,
  INITIAL_COLLECTION,
  INITIAL_DIARY,
  INITIAL_NOTES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFILE,
  INITIAL_SETTINGS,
  INITIAL_TODOS,
  INITIAL_TRANSACTIONS,
  INITIAL_WIDGETS,
} from "../data/mockData";
import type {
  AlarmItem,
  AppSettings,
  CharacterStats,
  CoinTransaction,
  CollectionItem,
  DiaryEntry,
  MoodType,
  NotificationItem,
  QuickNote,
  TodoItem,
  UserProfile,
  WidgetConfig,
} from "../types/models";

interface MoeLifeContextValue {
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  character: CharacterStats;
  triggerReaction: (action: "Pet" | "Feed" | "Wave" | "Test Reaction") => string;
  todos: TodoItem[];
  toggleTodo: (id: string) => void;
  addTodo: (label: string, priority: TodoItem["priority"]) => void;
  deleteTodo: (id: string) => void;
  notes: QuickNote[];
  addNote: (title: string, content: string, tag: string) => void;
  alarms: AlarmItem[];
  toggleAlarm: (id: string) => void;
  addAlarm: (time: string, label: string, repeat: string) => void;
  diaryEntries: DiaryEntry[];
  addDiaryEntry: (entry: Omit<DiaryEntry, "id">) => void;
  collection: CollectionItem[];
  buyOrEquipItem: (id: string) => { ok: boolean; message: string };
  transactions: CoinTransaction[];
  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;
  widgets: WidgetConfig[];
  toggleWidgetDesktop: (id: string) => void;
  settings: AppSettings;
  updateSettings: (patch: Partial<AppSettings>) => void;
}

const MoeLifeContext = createContext<MoeLifeContextValue | undefined>(undefined);

export function MoeLifeProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [character, setCharacter] = useState<CharacterStats>(INITIAL_CHARACTER);
  const [todos, setTodos] = useState<TodoItem[]>(INITIAL_TODOS);
  const [notes, setNotes] = useState<QuickNote[]>(INITIAL_NOTES);
  const [alarms, setAlarms] = useState<AlarmItem[]>(INITIAL_ALARMS);
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>(INITIAL_DIARY);
  const [collection, setCollection] = useState<CollectionItem[]>(INITIAL_COLLECTION);
  const [transactions, setTransactions] = useState<CoinTransaction[]>(INITIAL_TRANSACTIONS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [widgets, setWidgets] = useState<WidgetConfig[]>(INITIAL_WIDGETS);
  const [settings, setSettings] = useState<AppSettings>(INITIAL_SETTINGS);

  const updateProfile = (patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const triggerReaction = (action: "Pet" | "Feed" | "Wave" | "Test Reaction") => {
    const reactions: Record<typeof action, { mood: MoodType; dH: number; dF: number; dE: number; msg: string }> = {
      Pet: { mood: "Shy", dH: 5, dF: 0, dE: 2, msg: "Ehehe~ that feels nice! ♡" },
      Feed: { mood: "Happy", dH: 4, dF: 12, dE: 5, msg: "Yum! Thank you for the snack! 🍰" },
      Wave: { mood: "Excited", dH: 3, dF: 0, dE: -2, msg: "Hi hi! Ready to focus together? ✨" },
      "Test Reaction": { mood: "Focused", dH: 0, dF: 0, dE: 0, msg: "Previewing reaction animation!" },
    };
    const r = reactions[action];
    setCharacter((prev) => ({
      ...prev,
      mood: r.mood,
      happiness: Math.min(100, Math.max(0, prev.happiness + r.dH)),
      fullness: Math.min(100, Math.max(0, prev.fullness + r.dF)),
      energy: Math.min(100, Math.max(0, prev.energy + r.dE)),
    }));
    return r.msg;
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const addTodo = (label: string, priority: TodoItem["priority"]) => {
    if (!label.trim()) return;
    setTodos((prev) => [
      { id: `todo-${Date.now()}`, label: label.trim(), done: false, priority },
      ...prev,
    ]);
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const addNote = (title: string, content: string, tag: string) => {
    if (!title.trim() && !content.trim()) return;
    setNotes((prev) => [
      {
        id: `note-${Date.now()}`,
        title: title.trim() || "Untitled Note",
        content: content.trim(),
        tag: tag.trim() || "#note",
        color: "lavender",
      },
      ...prev,
    ]);
  };

  const toggleAlarm = (id: string) => {
    setAlarms((prev) => prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)));
  };

  const addAlarm = (time: string, label: string, repeat: string) => {
    setAlarms((prev) => [
      ...prev,
      { id: `al-${Date.now()}`, time, label: label.trim() || "Reminder", repeat, enabled: true },
    ]);
  };

  const addDiaryEntry = (entry: Omit<DiaryEntry, "id">) => {
    setDiaryEntries((prev) => [{ ...entry, id: `dia-${Date.now()}` }, ...prev]);
  };

  const buyOrEquipItem = (id: string) => {
    const item = collection.find((c) => c.id === id);
    if (!item) return { ok: false, message: "Item not found" };

    if (item.status === "Equipped") {
      return { ok: true, message: `${item.name} is already equipped.` };
    }

    if (item.status === "Owned") {
      setCollection((prev) =>
        prev.map((c) =>
          c.id === id
            ? { ...c, status: "Equipped" }
            : c.category === item.category && c.status === "Equipped"
              ? { ...c, status: "Owned" }
              : c
        )
      );
      return { ok: true, message: `Equipped ${item.name}!` };
    }

    if (profile.starCoins < item.price) {
      return { ok: false, message: "Not enough Star Coins." };
    }

    setProfile((prev) => ({ ...prev, starCoins: prev.starCoins - item.price }));
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        label: `Purchased ${item.name}`,
        amount: -item.price,
        date: "Today",
      },
      ...prev,
    ]);
    setCollection((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: "Owned" } : c))
    );
    return { ok: true, message: `Purchased ${item.name}!` };
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const toggleWidgetDesktop = (id: string) => {
    setWidgets((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, visibleOnDesktop: !w.visibleOnDesktop } : w
      )
    );
  };

  const updateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  return (
    <MoeLifeContext.Provider
      value={{
        profile,
        updateProfile,
        character,
        triggerReaction,
        todos,
        toggleTodo,
        addTodo,
        deleteTodo,
        notes,
        addNote,
        alarms,
        toggleAlarm,
        addAlarm,
        diaryEntries,
        addDiaryEntry,
        collection,
        buyOrEquipItem,
        transactions,
        notifications,
        markAllNotificationsRead,
        widgets,
        toggleWidgetDesktop,
        settings,
        updateSettings,
      }}
    >
      {children}
    </MoeLifeContext.Provider>
  );
}

export function useMoeLife() {
  const ctx = useContext(MoeLifeContext);
  if (!ctx) throw new Error("useMoeLife must be used within MoeLifeProvider");
  return ctx;
}
