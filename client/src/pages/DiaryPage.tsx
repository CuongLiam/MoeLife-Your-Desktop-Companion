import { useState } from "react";
import { GlassCard } from "../components/ui/GlassCard";

interface DiaryEntry {
  dateMood: string;
  mood: string;
  title: string;
  tags: string;
}

const ENTRIES: DiaryEntry[] = [
  {
    dateMood: "Apr 24 • Happy",
    mood: "Happy",
    title: "Finished MoeLife UI draft!",
    tags: "#ui #design #moelife",
  },
  {
    dateMood: "Apr 23 • Peaceful",
    mood: "Peaceful",
    title: "Evening walk after studying (0:18)",
    tags: "#sunset #walk #chill",
  },
  {
    dateMood: "Apr 22 • Excited",
    mood: "Excited",
    title: "Late night gaming session",
    tags: "#gaming #friends #cat",
  },
];

const MOODS = ["All", "Happy", "Peaceful", "Excited", "Tired"];

const SUMMARY_CHIPS = [
  "3/5 Tasks Done",
  "2h 15m Focused",
  "Mood: Happy",
  "Top App: VS Code",
];

export function DiaryPage() {
  const [selectedMood, setSelectedMood] = useState("All");

  const filtered =
    selectedMood === "All"
      ? ENTRIES
      : ENTRIES.filter((e) => e.mood === selectedMood);

  return (
    <div className="flex flex-col gap-5 p-7">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="text-[26px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">My Diary</h1>
        <p className="text-[14px] font-bold text-[#575270] dark:text-[#bfb7df]">
          &lt;&nbsp;&nbsp;April 2025&nbsp;&nbsp;&gt;
        </p>
        <div className="flex-1" />
        <button
          type="button"
          className="cursor-pointer rounded-full bg-[#e57a9e] px-[18px] py-2.5 text-[13px] font-extrabold text-white transition hover:bg-[#d8698f]"
        >
          + Add Photo / Video
        </button>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col gap-5 xl:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          {/* Today's Auto Summary */}
          <GlassCard className="flex flex-wrap items-center gap-3 p-4">
            <p className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
              Today&apos;s Auto Summary:
            </p>
            {SUMMARY_CHIPS.map((chip) => (
              <span
                key={chip}
                className="rounded-full bg-[#ece8fa] px-3 py-1.5 text-[11px] font-bold text-[#231e3d] dark:bg-white/10 dark:text-[#ece7fc]"
              >
                {chip}
              </span>
            ))}
          </GlassCard>

          {/* Diary Entries Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((entry) => (
              <GlassCard key={entry.dateMood} className="flex flex-col gap-2.5 p-3.5">
                <p className="text-[12px] font-extrabold text-[#c95a82] dark:text-[#f4b6c9]">
                  {entry.dateMood}
                </p>
                <div className="flex h-[240px] flex-col items-center justify-center gap-1.5 rounded-[16px] border border-dashed border-[#e57a9e73] bg-[#fdf1f58c] dark:border-[#f4b6c959] dark:bg-[#3a244266]">
                  <p className="text-[12px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                    Photo / Video Slot
                  </p>
                  <p className="text-[10px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                    User uploaded memory
                  </p>
                </div>
                <p className="text-[13px] font-bold text-[#231e3d] dark:text-[#f3effe]">
                  {entry.title}
                </p>
                <p className="text-[11px] font-semibold text-[#6e6599] dark:text-[#a89bff]">
                  {entry.tags}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Mini Calendar & Mood Filter */}
        <GlassCard className="flex w-full shrink-0 flex-col gap-3 p-[18px] xl:h-[520px] xl:w-[280px]">
          <p className="text-[16px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">April 2025</p>
          <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
            Pink dots mark saved memories
          </p>
          <div className="flex h-[220px] flex-col items-center justify-center gap-1.5 rounded-[16px] border border-dashed border-[#e57a9e73] bg-[#ece8fa8c] dark:border-[#a89bff59] dark:bg-white/5">
            <p className="text-[12px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
              Month Calendar Grid
            </p>
            <p className="text-[10px] font-semibold text-[#575270] dark:text-[#bfb7df]">
              14 total memories
            </p>
          </div>
          <p className="mt-1 text-[14px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            Mood Filter
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold">
            {MOODS.map((mood, idx) => (
              <span key={mood} className="flex items-center gap-2">
                {idx > 0 && <span className="text-[#c8bfe0] dark:text-white/25">•</span>}
                <button
                  type="button"
                  onClick={() => setSelectedMood(mood)}
                  className={`cursor-pointer ${
                    mood === selectedMood
                      ? "text-[#c95a82] underline dark:text-[#f4b6c9]"
                      : "text-[#575270] hover:text-[#231e3d] dark:text-[#bfb7df] dark:hover:text-white"
                  }`}
                >
                  {mood}
                </button>
              </span>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
