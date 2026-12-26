import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import { GlassCard } from "../components/ui/GlassCard";
import { Modal } from "../components/ui/Modal";
import { useMoeLife } from "../context/MoeLifeContext";
import type { MoodType } from "../types/models";

const MOODS: Array<"All" | MoodType> = ["All", "Happy", "Peaceful", "Excited", "Tired"];

const SUMMARY_CHIPS = [
  "3/5 Tasks Done",
  "2h 15m Focused",
  "Mood: Happy",
  "Top App: VS Code",
];

const MEMORY_DAYS = new Set([2, 5, 8, 12, 14, 17, 19, 21, 22, 23, 24]);

export function DiaryPage() {
  const { diaryEntries, addDiaryEntry } = useMoeLife();
  const [selectedMood, setSelectedMood] = useState<"All" | MoodType>("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [addOpen, setAddOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newMood, setNewMood] = useState<MoodType>("Happy");
  const [newTags, setNewTags] = useState("#daily #moelife");
  const [mediaType, setMediaType] = useState<"photo" | "video">("photo");

  const filtered =
    selectedMood === "All"
      ? diaryEntries
      : diaryEntries.filter((e) => e.mood === selectedMood);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addDiaryEntry({
      date: "Apr 24",
      mood: newMood,
      title: newTitle.trim(),
      content: newContent.trim(),
      tags: newTags.split(/\s+/).filter(Boolean),
      mediaType,
      duration: mediaType === "video" ? "0:15" : undefined,
    });
    setNewTitle("");
    setNewContent("");
    setAddOpen(false);
  };

  return (
    <div className="flex flex-col gap-5 p-7">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="text-[26px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
          My Diary
        </h1>
        <p className="text-[14px] font-bold text-[#575270] dark:text-[#bfb7df]">
          &lt;&nbsp;&nbsp;April 2025&nbsp;&nbsp;&gt;
        </p>

        {/* Grid / List View Toggle */}
        <div className="flex items-center gap-1 rounded-full bg-white/70 p-1 dark:bg-white/10">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            aria-label="Grid view"
            className={`cursor-pointer rounded-full p-1.5 transition ${
              viewMode === "grid"
                ? "bg-[#fadbe5] text-[#c95a82] dark:bg-[#e57a9e33] dark:text-[#f4b6c9]"
                : "text-[#575270] dark:text-[#cfc8eb]"
            }`}
          >
            <LayoutGrid className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            aria-label="List view"
            className={`cursor-pointer rounded-full p-1.5 transition ${
              viewMode === "list"
                ? "bg-[#fadbe5] text-[#c95a82] dark:bg-[#e57a9e33] dark:text-[#f4b6c9]"
                : "text-[#575270] dark:text-[#cfc8eb]"
            }`}
          >
            <List className="size-4" />
          </button>
        </div>

        <div className="flex-1" />
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="cursor-pointer rounded-full bg-[#e57a9e] px-[18px] py-2.5 text-[13px] font-extrabold text-white transition hover:bg-[#d8698f]"
        >
          + Add Photo / Video
        </button>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col gap-5 xl:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          {/* Today's Auto Summary */}
          <GlassCard
            onClick={() => setSummaryOpen(true)}
            className="flex cursor-pointer flex-wrap items-center gap-3 p-4 transition hover:bg-white dark:hover:bg-white/10"
          >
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

          {/* Diary Entries */}
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col gap-4"
            }
          >
            {filtered.map((entry) => (
              <GlassCard
                key={entry.id}
                className={`flex gap-3 p-3.5 ${
                  viewMode === "grid" ? "flex-col" : "flex-row items-center"
                }`}
              >
                <div
                  className={`flex flex-col items-center justify-center gap-1 rounded-[16px] border border-dashed border-[#e57a9e73] bg-[#fdf1f58c] dark:border-[#f4b6c959] dark:bg-[#3a244266] ${
                    viewMode === "grid" ? "h-[220px] w-full" : "h-[96px] w-[120px] shrink-0"
                  }`}
                >
                  <p className="text-[12px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                    {entry.mediaType === "video" ? `Video (${entry.duration})` : "Photo Slot"}
                  </p>
                  <p className="text-[10px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                    User memory
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-[12px] font-extrabold text-[#c95a82] dark:text-[#f4b6c9]">
                    {entry.date} • {entry.mood}
                  </p>
                  <p className="text-[13px] font-bold text-[#231e3d] dark:text-[#f3effe]">
                    {entry.title}
                  </p>
                  {viewMode === "list" && (
                    <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                      {entry.content}
                    </p>
                  )}
                  <p className="text-[11px] font-semibold text-[#6e6599] dark:text-[#a89bff]">
                    {entry.tags.join(" ")}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Mini Calendar & Mood Filter */}
        <GlassCard className="flex w-full shrink-0 flex-col gap-3 p-[18px] xl:w-[280px]">
          <p className="text-[16px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            April 2025
          </p>
          <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
            Pink dots mark saved memories
          </p>
          <div className="grid grid-cols-7 gap-1 rounded-[16px] bg-[#ece8fa8c] p-3 text-center dark:bg-white/5">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i} className="text-[10px] font-extrabold text-[#575270] dark:text-[#bfb7df]">
                {d}
              </span>
            ))}
            <span />
            {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
              const hasMemory = MEMORY_DAYS.has(day);
              return (
                <div
                  key={day}
                  className={`flex flex-col items-center justify-center rounded-lg py-1 text-[11px] font-bold ${
                    day === 24
                      ? "bg-[#e57a9e] text-white"
                      : "text-[#231e3d] dark:text-[#ece7fc]"
                  }`}
                >
                  <span>{day}</span>
                  {hasMemory && day !== 24 && (
                    <span className="mt-0.5 size-1 rounded-full bg-[#e57a9e]" />
                  )}
                </div>
              );
            })}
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

      {/* Add Photo / Video Entry Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Diary Memory"
        subtitle="Capture a photo or video moment"
        maxWidthClass="max-w-[460px]"
      >
        <form onSubmit={handleAdd} className="flex flex-col gap-3">
          <div className="flex gap-2">
            {(["photo", "video"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setMediaType(type)}
                className={`flex-1 cursor-pointer rounded-full py-2 text-[12px] font-extrabold capitalize ${
                  mediaType === type
                    ? "bg-[#fadbe5] text-[#c95a82] dark:bg-[#e57a9e33] dark:text-[#f4b6c9]"
                    : "bg-[#ece8fa] text-[#575270] dark:bg-white/10 dark:text-[#cfc8eb]"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Memory title..."
            required
            className="rounded-[12px] border border-[#e5dff2] bg-white px-3.5 py-2 text-[13px] font-semibold outline-none dark:border-white/15 dark:bg-white/10 dark:text-white"
          />
          <textarea
            rows={3}
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="What happened today?"
            className="rounded-[12px] border border-[#e5dff2] bg-white px-3.5 py-2 text-[13px] font-semibold outline-none dark:border-white/15 dark:bg-white/10 dark:text-white"
          />
          <div className="grid grid-cols-2 gap-2">
            <select
              value={newMood}
              onChange={(e) => setNewMood(e.target.value as MoodType)}
              className="rounded-[12px] border border-[#e5dff2] bg-white px-3 py-2 text-[12px] font-bold dark:border-white/15 dark:bg-[#241e3e] dark:text-white"
            >
              <option value="Happy">Happy</option>
              <option value="Peaceful">Peaceful</option>
              <option value="Excited">Excited</option>
              <option value="Tired">Tired</option>
            </select>
            <input
              value={newTags}
              onChange={(e) => setNewTags(e.target.value)}
              placeholder="#tags"
              className="rounded-[12px] border border-[#e5dff2] bg-white px-3 py-2 text-[12px] font-semibold dark:border-white/15 dark:bg-white/10 dark:text-white"
            />
          </div>
          <button
            type="submit"
            className="mt-2 cursor-pointer rounded-full bg-[#e57a9e] py-2.5 text-[13px] font-extrabold text-white hover:bg-[#d8698f]"
          >
            Save Memory
          </button>
        </form>
      </Modal>

      {/* Today's Auto Summary Modal */}
      <Modal
        open={summaryOpen}
        onClose={() => setSummaryOpen(false)}
        title="Today's Auto Summary"
        subtitle="Generated locally from your desktop activity"
        maxWidthClass="max-w-[440px]"
      >
        <div className="grid grid-cols-2 gap-3">
          {SUMMARY_CHIPS.map((chip) => (
            <div
              key={chip}
              className="rounded-[14px] bg-[#ece8fa] p-4 text-center text-[13px] font-extrabold text-[#231e3d] dark:bg-white/10 dark:text-[#f3effe]"
            >
              {chip}
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
