import { useState } from "react";
import { GlassCard } from "../components/ui/GlassCard";

const THEMES = ["Kawaii", "Cozy", "Minimal", "Cyber"];
const TIMES = ["Morning", "Sunset", "Night"];
const WEATHERS = ["Sunny", "Rain", "Snow"];
const FURNITURE = [
  "Cat Cushion",
  "Desk Lamp",
  "Bookshelf",
  "Potted Plant",
  "Plushie",
  "Monitor Setup",
];

export function RoomPage() {
  const [theme, setTheme] = useState("Kawaii");
  const [time, setTime] = useState("Sunset");
  const [weather, setWeather] = useState("Sunny");

  return (
    <div className="flex min-h-full flex-col gap-6 p-7 lg:flex-row">
      {/* Left Canvas Column */}
      <div className="flex flex-1 flex-col gap-4">
        {/* Toolbar */}
        <GlassCard className="flex flex-wrap items-center gap-4 px-4 py-3">
          <p className="text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">Room Editor</p>
          <div className="flex items-center gap-1.5 text-[12px] font-bold">
            {TIMES.map((t, idx) => (
              <span key={t} className="flex items-center gap-1.5">
                {idx > 0 && <span className="text-[#c8bfe0] dark:text-white/25">•</span>}
                <button
                  type="button"
                  onClick={() => setTime(t)}
                  className={`cursor-pointer ${
                    t === time
                      ? "text-[#e85b35] dark:text-[#ff8a65]"
                      : "text-[#575270] hover:text-[#231e3d] dark:text-[#bfb7df] dark:hover:text-white"
                  }`}
                >
                  {t === time ? `[${t}]` : t}
                </button>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-[12px] font-bold">
            {WEATHERS.map((w, idx) => (
              <span key={w} className="flex items-center gap-1.5">
                {idx > 0 && <span className="text-[#c8bfe0] dark:text-white/25">•</span>}
                <button
                  type="button"
                  onClick={() => setWeather(w)}
                  className={`cursor-pointer ${
                    w === weather
                      ? "text-[#6bb8ff]"
                      : "text-[#575270] hover:text-[#231e3d] dark:text-[#bfb7df] dark:hover:text-white"
                  }`}
                >
                  {w === weather ? `[${w}]` : w}
                </button>
              </span>
            ))}
          </div>
        </GlassCard>

        {/* Room Canvas */}
        <div className="flex min-h-[560px] flex-1 flex-col items-center justify-center rounded-[20px] border border-dashed border-[#e57a9e73] bg-[#ece8fa8c] px-6 text-center dark:border-[#a89bff59] dark:bg-[#2c244866]">
          <p className="text-[14px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            [Slot] Live Room Canvas + Furniture Grid
          </p>
          <p className="mt-1.5 text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
            Supports Kawaii Anime, Cozy Room, Minimalist, Pastel, Cyberpunk, Nature, Fantasy
          </p>
        </div>
      </div>

      {/* Right Room Drawer */}
      <GlassCard className="flex w-full flex-col gap-4 p-[22px] lg:w-[380px] lg:shrink-0">
        <p className="text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">Themes</p>
        <div className="flex flex-wrap gap-2">
          {THEMES.map((t) => {
            const active = t === theme;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTheme(t)}
                className={`cursor-pointer rounded-[12px] px-3 py-2.5 text-[12px] font-bold transition ${
                  active
                    ? "bg-[#fadbe5] text-[#c95a82] dark:bg-[#e57a9e33] dark:text-[#f4b6c9]"
                    : "bg-[#ece8fa] text-[#231e3d] hover:bg-[#e1dbf5] dark:bg-white/10 dark:text-[#ece7fc] dark:hover:bg-white/15"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        <p className="mt-1 text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">Furniture</p>
        <div className="grid grid-cols-2 gap-3">
          {FURNITURE.map((item) => (
            <div
              key={item}
              className="flex h-[120px] cursor-grab flex-col items-center justify-center gap-1.5 rounded-[20px] border border-dashed border-[#e57a9e73] bg-[#fffaff8c] transition hover:bg-white/90 dark:border-[#f4b6c959] dark:bg-white/5 dark:hover:bg-white/10"
            >
              <p className="text-[14px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">{item}</p>
              <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                Drag to place
              </p>
            </div>
          ))}
        </div>

        <div className="flex-1" />

        <button
          type="button"
          className="w-full cursor-pointer rounded-full bg-[#8e7cff] px-5 py-3 text-[13px] font-extrabold text-white transition hover:bg-[#7b67f7]"
        >
          Apply to Home
        </button>
      </GlassCard>
    </div>
  );
}
