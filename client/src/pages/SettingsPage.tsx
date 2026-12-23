import { useState } from "react";
import { GlassCard } from "../components/ui/GlassCard";

const SETTINGS_MENU = [
  "Appearance",
  "Character",
  "Room",
  "Widgets",
  "Overlay",
  "Notifications",
  "Audio",
  "Startup",
  "Language",
  "Data & Backup",
  "About",
];

const SETTINGS_CARDS = [
  {
    title: "Theme Mode",
    description: "Kawaii Anime (Active)  •  Cozy Room  •  Minimalist  •  Cyberpunk",
  },
  {
    title: "Desktop Overlay",
    description:
      "Always on Top: ON  •  Click-Through Outside Pet: ON  •  Smart Pause in Fullscreen: ON  •  Opacity: 82%",
  },
  {
    title: "Custom Cursor",
    description:
      "Use MoeLife Custom Cursor: ON  •  Default Cat  |  Pink Paw  |  Star Sparkle  |  Chibi Moe",
  },
  {
    title: "Privacy & PC Tracking",
    description: "Track Foreground App Usage (Local Only): ON  •  Clear History button",
  },
  {
    title: "Startup & Language",
    description: "Launch with Windows: ON  •  Language: English / Tiếng Việt",
  },
];

export function SettingsPage() {
  const [activeSection, setActiveSection] = useState("Overlay");

  return (
    <div className="flex min-h-full flex-col gap-6 p-7 lg:flex-row">
      {/* Left Settings Menu */}
      <GlassCard className="flex w-full flex-col gap-2 p-[18px] lg:w-[240px] lg:shrink-0">
        <h1 className="px-1 text-[20px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
          Settings
        </h1>
        {SETTINGS_MENU.map((item) => {
          const active = item === activeSection;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setActiveSection(item)}
              className={`w-full cursor-pointer rounded-[12px] px-3 py-[9px] text-left text-[13px] transition ${
                active
                  ? "bg-[#fadbe5] font-extrabold text-[#c95a82] dark:bg-[#e57a9e33] dark:text-[#f4b6c9]"
                  : "font-bold text-[#575270] hover:bg-white/60 dark:text-[#cfc8eb] dark:hover:bg-white/10"
              }`}
            >
              {item}
            </button>
          );
        })}
      </GlassCard>

      {/* Right Settings Content */}
      <GlassCard className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h2 className="text-[22px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            Overlay &amp; Appearance
          </h2>
          <p className="mt-1 text-[13px] font-semibold text-[#575270] dark:text-[#bfb7df]">
            Customize your desktop companion, click-through behavior, and local privacy.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {SETTINGS_CARDS.map((card) => (
            <div
              key={card.title}
              className="flex flex-col gap-1.5 rounded-[16px] border border-[#e5dff2] bg-[#ffffffeb] px-5 py-[18px] dark:border-white/10 dark:bg-white/5"
            >
              <p className="text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                {card.title}
              </p>
              <p className="text-[12px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <p className="text-[11px] font-semibold text-[#6e6599] dark:text-[#a89bff]">
          All screen time &amp; diary data stays stored locally on your device.
        </p>
      </GlassCard>
    </div>
  );
}
