import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { GlassCard } from "../components/ui/GlassCard";
import { Modal } from "../components/ui/Modal";
import { ProgressBar } from "../components/ui/ProgressBar";
import { ToggleSwitch } from "../components/ui/ToggleSwitch";
import { useMoeLife } from "../context/MoeLifeContext";
import type { WidgetConfig } from "../types/models";

const CATEGORIES = ["All", "Productivity", "Lifestyle", "Entertainment", "System"];

export function WidgetsPage() {
  const {
    widgets,
    toggleWidgetDesktop,
    todos,
    toggleTodo,
    addTodo,
    deleteTodo,
    notes,
    addNote,
    alarms,
    toggleAlarm,
    addAlarm,
  } = useMoeLife();

  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedWidget, setSelectedWidget] = useState<WidgetConfig | null>(null);

  // Local modal form states
  const [newTodo, setNewTodo] = useState("");
  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteContent, setNewNoteContent] = useState("");
  const [alarmTab, setAlarmTab] = useState<"Alarms" | "Timer">("Alarms");
  const [newAlarmTime, setNewAlarmTime] = useState("09:00");
  const [newAlarmLabel, setNewAlarmLabel] = useState("");

  const filtered =
    activeCategory === "All"
      ? widgets
      : widgets.filter((w) => w.category === activeCategory);

  return (
    <div className="flex flex-col gap-6 p-7">
      {/* Header & Filter Pills */}
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="text-[26px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
          Widgets
        </h1>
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
            key={widget.id}
            onClick={() => setSelectedWidget(widget)}
            className={`flex cursor-pointer flex-col justify-between gap-2.5 p-[18px] transition hover:-translate-y-0.5 ${widget.heightClass}`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <p className="text-[16px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                  {widget.title}
                </p>
                <div onClick={(e) => e.stopPropagation()}>
                  <ToggleSwitch
                    checked={widget.visibleOnDesktop}
                    onChange={() => toggleWidgetDesktop(widget.id)}
                    label={`Show ${widget.title} on desktop`}
                  />
                </div>
              </div>
              <p className="mt-1.5 text-[12px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                {widget.description}
              </p>
            </div>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#ece8fa] px-2.5 py-1 text-[10px] font-extrabold text-[#575270] dark:bg-white/10 dark:text-[#cfc8eb]">
                {widget.category}
              </span>
              <span className="text-[11px] font-bold text-[#8e7cff]">
                Open details →
              </span>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Widget Detail Modal */}
      <Modal
        open={!!selectedWidget}
        onClose={() => setSelectedWidget(null)}
        title={selectedWidget?.title ?? ""}
        subtitle={selectedWidget?.description}
        maxWidthClass="max-w-[540px]"
      >
        {selectedWidget?.id === "todo" && (
          <div className="flex flex-col gap-3">
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                addTodo(newTodo, "Medium");
                setNewTodo("");
              }}
            >
              <input
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder="Add a new task..."
                className="flex-1 rounded-[12px] border border-[#e5dff2] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#231e3d] outline-none focus:border-[#8e7cff] dark:border-white/15 dark:bg-white/10 dark:text-white"
              />
              <button
                type="submit"
                className="flex cursor-pointer items-center gap-1 rounded-[12px] bg-[#8e7cff] px-4 py-2 text-[12px] font-extrabold text-white hover:bg-[#7b67f7]"
              >
                <Plus className="size-4" /> Add
              </button>
            </form>
            <div className="flex flex-col gap-2">
              {todos.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between rounded-[12px] bg-white/60 px-3 py-2.5 dark:bg-white/5"
                >
                  <button
                    type="button"
                    onClick={() => toggleTodo(t.id)}
                    className="flex cursor-pointer items-center gap-2.5 text-left"
                  >
                    <span
                      className={`size-4 rounded-[5px] border border-[#8e7cff] ${
                        t.done ? "bg-[#8e7cff]" : "bg-white dark:bg-transparent"
                      }`}
                    />
                    <span
                      className={`text-[13px] font-semibold ${
                        t.done
                          ? "text-[#6e6599] line-through"
                          : "text-[#231e3d] dark:text-[#f3effe]"
                      }`}
                    >
                      {t.label}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTodo(t.id)}
                    className="cursor-pointer text-[#a59cc4] hover:text-[#e85b35]"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedWidget?.id === "notes" && (
          <div className="flex flex-col gap-3">
            <input
              value={newNoteTitle}
              onChange={(e) => setNewNoteTitle(e.target.value)}
              placeholder="Note title..."
              className="rounded-[12px] border border-[#e5dff2] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#231e3d] outline-none dark:border-white/15 dark:bg-white/10 dark:text-white"
            />
            <textarea
              rows={2}
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              placeholder="Write a quick note..."
              className="rounded-[12px] border border-[#e5dff2] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#231e3d] outline-none dark:border-white/15 dark:bg-white/10 dark:text-white"
            />
            <button
              type="button"
              onClick={() => {
                addNote(newNoteTitle, newNoteContent, "#note");
                setNewNoteTitle("");
                setNewNoteContent("");
              }}
              className="self-end cursor-pointer rounded-full bg-[#e57a9e] px-4 py-1.5 text-[12px] font-extrabold text-white hover:bg-[#d8698f]"
            >
              + Save Note
            </button>
            <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
              {notes.map((n) => (
                <div
                  key={n.id}
                  className="rounded-[14px] bg-[#fdf1f5] p-3 dark:bg-white/10"
                >
                  <p className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                    {n.title}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                    {n.content}
                  </p>
                  <p className="mt-1.5 text-[10px] font-bold text-[#c95a82] dark:text-[#f4b6c9]">
                    {n.tag}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedWidget?.id === "alarms" && (
          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              {(["Alarms", "Timer"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setAlarmTab(tab)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-[12px] font-extrabold ${
                    alarmTab === tab
                      ? "bg-[#fadbe5] text-[#c95a82] dark:bg-[#e57a9e33] dark:text-[#f4b6c9]"
                      : "bg-[#ece8fa] text-[#575270] dark:bg-white/10 dark:text-[#cfc8eb]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {alarmTab === "Alarms" ? (
              <>
                <div className="flex gap-2">
                  <input
                    type="time"
                    value={newAlarmTime}
                    onChange={(e) => setNewAlarmTime(e.target.value)}
                    className="rounded-[12px] border border-[#e5dff2] bg-white px-3 py-2 text-[13px] font-bold dark:border-white/15 dark:bg-white/10 dark:text-white"
                  />
                  <input
                    value={newAlarmLabel}
                    onChange={(e) => setNewAlarmLabel(e.target.value)}
                    placeholder="Label..."
                    className="flex-1 rounded-[12px] border border-[#e5dff2] bg-white px-3 py-2 text-[13px] font-semibold dark:border-white/15 dark:bg-white/10 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addAlarm(newAlarmTime, newAlarmLabel, "Daily");
                      setNewAlarmLabel("");
                    }}
                    className="cursor-pointer rounded-[12px] bg-[#8e7cff] px-3.5 text-[12px] font-extrabold text-white"
                  >
                    Add
                  </button>
                </div>
                {alarms.map((al) => (
                  <div
                    key={al.id}
                    className="flex items-center justify-between rounded-[14px] bg-white/60 px-4 py-3 dark:bg-white/5"
                  >
                    <div>
                      <p className="text-[16px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                        {al.time}
                      </p>
                      <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                        {al.label} • {al.repeat}
                      </p>
                    </div>
                    <ToggleSwitch
                      checked={al.enabled}
                      onChange={() => toggleAlarm(al.id)}
                    />
                  </div>
                ))}
              </>
            ) : (
              <div className="flex flex-col items-center gap-2 py-6">
                <p className="text-[40px] font-extrabold text-[#e85b35] dark:text-[#ff8a65]">
                  05:00
                </p>
                <p className="text-[12px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                  Quick countdown timer preview
                </p>
              </div>
            )}
          </div>
        )}

        {selectedWidget?.id === "pc" && (
          <div className="flex flex-col gap-3">
            {[
              { label: "CPU Usage", value: 28, color: "bg-[#8e7cff]" },
              { label: "RAM Usage", value: 61, color: "bg-[#e57a9e]" },
              { label: "GPU Usage", value: 15, color: "bg-[#6bb8ff]" },
              { label: "CPU Temp", value: 54, color: "bg-[#f7a833]" },
            ].map((m) => (
              <div key={m.label} className="flex flex-col gap-1">
                <div className="flex justify-between text-[12px] font-bold text-[#575270] dark:text-[#cfc8eb]">
                  <span>{m.label}</span>
                  <span>{m.label === "CPU Temp" ? `${m.value}°C` : `${m.value}%`}</span>
                </div>
                <ProgressBar value={m.value} colorClass={m.color} heightClass="h-[10px]" />
              </div>
            ))}
          </div>
        )}

        {selectedWidget &&
          !["todo", "notes", "alarms", "pc"].includes(selectedWidget.id) && (
            <div className="flex flex-col items-center gap-2 rounded-[16px] border border-dashed border-[#e57a9e73] bg-[#fdf1f58c] p-8 text-center dark:border-[#f4b6c959] dark:bg-white/5">
              <p className="text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                {selectedWidget.title}
              </p>
              <p className="text-[12px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                {selectedWidget.description}
              </p>
            </div>
          )}
      </Modal>
    </div>
  );
}
