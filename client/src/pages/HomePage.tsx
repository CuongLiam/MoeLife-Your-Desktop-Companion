import { useState } from "react";
import { GlassCard } from "../components/ui/GlassCard";
import { ProgressBar } from "../components/ui/ProgressBar";

interface TodoItem {
  id: number;
  label: string;
  done: boolean;
}

const INITIAL_TODOS: TodoItem[] = [
  { id: 1, label: "Finish UI design", done: true },
  { id: 2, label: "Study Japanese", done: true },
  { id: 3, label: "Play Valorant", done: false },
  { id: 4, label: "Read Manga", done: false },
  { id: 5, label: "Workout", done: false },
];

export function HomePage() {
  const [todos, setTodos] = useState<TodoItem[]>(INITIAL_TODOS);

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <div className="flex min-h-full gap-5 p-6">
      {/* Left Main Stage Column */}
      <div className="relative flex min-w-0 flex-1 flex-col gap-4">
        {/* Greeting Pill */}
        <div className="flex items-center">
          <GlassCard className="rounded-full px-4 py-2.5">
            <p className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
              Good afternoon! • 16:24
            </p>
          </GlassCard>
        </div>

        {/* Character Stage */}
        <div className="relative flex min-h-[540px] flex-1 flex-col items-center justify-center rounded-[20px] border border-dashed border-[#e57a9e73] bg-[#fadbe58c] px-6 text-center dark:border-[#f4b6c959] dark:bg-[#3a244266]">
          {/* Speech Bubble */}
          <GlassCard className="absolute left-1/2 top-14 -translate-x-1/2 rounded-[18px] px-4 py-3">
            <p className="whitespace-nowrap text-[14px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
              Welcome back! Ready to focus? ♡
            </p>
          </GlassCard>

          <p className="text-[14px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            [Slot] Room_Backdrop + Inori Character Stage
          </p>
          <p className="mt-1.5 text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
            Syncs lighting with real local time (16:24 Sunset) &amp; weather
          </p>
        </div>

        {/* Bottom Status + Daily Quest Row */}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[340px_1fr]">
          <GlassCard className="flex flex-col gap-2.5 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                Character Status
              </p>
              <p className="text-[12px] font-bold text-[#c95a82] dark:text-[#f4b6c9]">Mood: Happy</p>
            </div>
            <div className="flex items-center gap-3">
              <p className="w-[100px] shrink-0 text-[12px] font-bold text-[#575270] dark:text-[#cfc8eb]">
                Happiness 90%
              </p>
              <ProgressBar value={90} colorClass="bg-[#e57a9e]" className="flex-1" />
            </div>
            <div className="flex items-center gap-3">
              <p className="w-[100px] shrink-0 text-[12px] font-bold text-[#575270] dark:text-[#cfc8eb]">
                Fullness 70%
              </p>
              <ProgressBar value={70} colorClass="bg-[#f7a833]" className="flex-1" />
            </div>
            <div className="flex items-center gap-3">
              <p className="w-[100px] shrink-0 text-[12px] font-bold text-[#575270] dark:text-[#cfc8eb]">
                Energy 80%
              </p>
              <ProgressBar value={80} colorClass="bg-[#8e7cff]" className="flex-1" />
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col justify-center gap-2 p-4">
            <p className="text-[14px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
              Daily Quest — Complete 3 tasks today
            </p>
            <ProgressBar
              value={1}
              max={3}
              colorClass="bg-[#f7a833]"
              heightClass="h-[10px]"
            />
            <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
              1 / 3 completed • Reward: 120 Star Coins
            </p>
          </GlassCard>
        </div>
      </div>

      {/* Right Widget Rail */}
      <aside className="flex w-[340px] shrink-0 flex-col gap-3.5">
        {/* Clock & Weather */}
        <GlassCard className="flex items-center justify-between gap-4 p-[18px]">
          <div className="flex flex-col gap-0.5">
            <p className="text-[36px] font-extrabold leading-none text-[#231e3d] dark:text-[#f3effe]">
              16:24
            </p>
            <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
              Thu, Apr 24 • 2025
            </p>
          </div>
          <div className="flex flex-col items-end gap-0.5">
            <p className="text-[22px] font-extrabold leading-none text-[#e85b35] dark:text-[#ff8a65]">
              24°C
            </p>
            <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
              Sunny • Tokyo, JP
            </p>
          </div>
        </GlassCard>

        {/* To-do List */}
        <GlassCard className="flex flex-col gap-2 p-4">
          <p className="text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            To-do List &nbsp;•&nbsp; {doneCount} / {todos.length}
          </p>
          {todos.map((todo) => (
            <button
              key={todo.id}
              type="button"
              onClick={() => toggleTodo(todo.id)}
              className="flex cursor-pointer items-center gap-2.5 text-left"
            >
              <span
                className={`size-[15px] shrink-0 rounded-[5px] border border-[#8e7cff99] transition ${
                  todo.done ? "bg-[#8e7cff]" : "bg-white dark:bg-white/10"
                }`}
              />
              <span
                className={`text-[13px] font-semibold ${
                  todo.done
                    ? "text-[#6e6599] line-through dark:text-[#8f86b8]"
                    : "text-[#231e3d] dark:text-[#ece7fc]"
                }`}
              >
                {todo.label}
              </span>
            </button>
          ))}
        </GlassCard>

        {/* Pomodoro + PC Usage */}
        <div className="grid grid-cols-2 gap-3">
          <GlassCard className="flex h-[147px] flex-col items-center justify-center gap-1.5 p-3.5">
            <p className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">Pomodoro</p>
            <p className="text-[26px] font-extrabold leading-none text-[#e85b35] dark:text-[#ff8a65]">
              25:00
            </p>
            <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">Focus Time</p>
          </GlassCard>

          <GlassCard className="flex flex-col justify-center gap-1.5 p-3.5">
            <p className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">PC Usage</p>
            <p className="text-[11px] font-bold text-[#575270] dark:text-[#cfc8eb]">CPU 24%</p>
            <ProgressBar value={24} colorClass="bg-[#8e7cff]" heightClass="h-[6px]" />
            <p className="text-[11px] font-bold text-[#575270] dark:text-[#cfc8eb]">RAM 58%</p>
            <ProgressBar value={58} colorClass="bg-[#e57a9e]" heightClass="h-[6px]" />
            <p className="text-[11px] font-bold text-[#575270] dark:text-[#cfc8eb]">GPU 12%</p>
            <ProgressBar value={12} colorClass="bg-[#6bb8ff]" heightClass="h-[6px]" />
          </GlassCard>
        </div>

        {/* Entertainment */}
        <GlassCard className="flex flex-col gap-1.5 p-3.5">
          <p className="text-[12px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            Now Playing • Music
          </p>
          <p className="text-[12px] font-semibold text-[#575270] dark:text-[#bfb7df]">
            Sparkling Days — MoeBeat
          </p>
          <p className="text-[11px] font-bold text-[#e85b35] dark:text-[#ff8a65]">
            Active Game: Valorant (45m)
          </p>
        </GlassCard>

        {/* Minimize to Desktop CTA */}
        <button
          type="button"
          className="w-full cursor-pointer rounded-full bg-[#231e3d] px-5 py-3.5 text-[13px] font-extrabold text-white transition hover:bg-[#312a52] dark:bg-gradient-to-r dark:from-[#8e7cff] dark:to-[#e57a9e] dark:hover:opacity-90"
        >
          Minimize to Desktop ♡ &nbsp;&gt;
        </button>
      </aside>
    </div>
  );
}
