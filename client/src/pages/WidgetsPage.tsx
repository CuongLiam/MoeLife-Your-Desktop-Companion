import { useState } from "react";
import { GlassCard } from "../components/ui/GlassCard";

const CATEGORIES = ["All", "Productivity", "Lifestyle", "Entertainment", "System"];

interface WidgetItem {
  title: string;
  description: string;
  category: string;
  spanClass?: string;
  heightClass: string;
}

const WIDGETS: WidgetItem[] = [
  {
    title: "To-do List",
    description: "2 / 5 done • High/Med/Low priorities",
    category: "Productivity",
    heightClass: "h-[236px]",
  },
  {
    title: "Quick Notes",
    description: "Pinned pastel sticky notes with tags",
    category: "Productivity",
    heightClass: "h-[176px]",
  },
  {
    title: "Music & Game Activity",
    description: "Sparkling Days • Active Game: Valorant (45m)",
    category: "Entertainment",
    heightClass: "h-[236px]",
  },
  {
    title: "Pomodoro Timer",
    description: "25:00 Focus • Today total: 2h 15m",
    category: "Productivity",
    heightClass: "h-[220px]",
  },
  {
    title: "Calendar",
    description: "April 2025 • Upcoming: Team Sync 15:00",
    category: "Lifestyle",
    heightClass: "h-[220px]",
  },
  {
    title: "Alarms & Reminders",
    description: "08:00 Morning • 20-20-20 Eye Break",
    category: "Lifestyle",
    heightClass: "h-[140px]",
  },
  {
    title: "PC Resource Monitor",
    description: "CPU 28% • RAM 61% • GPU 15% • Temp 54°C",
    category: "System",
    heightClass: "h-[180px]",
  },
  {
    title: "Clock & Weather",
    description: "16:24 • 24°C Sunny • 5-hour forecast",
    category: "Lifestyle",
    heightClass: "h-[220px]",
  },
];

export function WidgetsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? WIDGETS
      : WIDGETS.filter((w) => w.category === activeCategory);

  return (
    <div className="flex flex-col gap-6 p-7">
      {/* Header & Filter Pills */}
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="text-[26px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">Widgets</h1>
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-extrabold transition ${
                  active
                    ? "bg-[#fadbe5] text-[#c95a82] dark:bg-[#e57a9e33] dark:text-[#f4b6c9]"
                    : "text-[#575270] hover:bg-white/60 dark:text-[#cfc8eb] dark:hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Widget Cards Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((widget) => (
          <GlassCard
            key={widget.title}
            className={`flex flex-col gap-2.5 p-[18px] ${widget.heightClass}`}
          >
            <p className="text-[16px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
              {widget.title}
            </p>
            <p className="text-[12px] font-semibold text-[#575270] dark:text-[#bfb7df]">
              {widget.description}
            </p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
