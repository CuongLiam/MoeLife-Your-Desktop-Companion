import { useState } from "react";
import { GlassCard } from "../components/ui/GlassCard";
import { ToggleSwitch } from "../components/ui/ToggleSwitch";
import { useMoeLife } from "../context/MoeLifeContext";
import type { AppSettings, RoomTheme } from "../types/models";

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
] as const;

type SettingsSection = (typeof SETTINGS_MENU)[number];

const THEMES: RoomTheme[] = ["Kawaii", "Cozy", "Minimal", "Cyber"];
const CURSORS: AppSettings["cursorStyle"][] = [
  "Default Cat",
  "Pink Paw",
  "Star Sparkle",
  "Chibi Moe",
];

export function SettingsPage() {
  const { settings, updateSettings } = useMoeLife();
  const [activeSection, setActiveSection] = useState<SettingsSection>("Overlay");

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
            {activeSection === "Overlay" ? "Overlay & Appearance" : activeSection}
          </h2>
          <p className="mt-1 text-[13px] font-semibold text-[#575270] dark:text-[#bfb7df]">
            Customize your desktop companion, click-through behavior, and local privacy.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {/* Theme Mode */}
          <div className="flex flex-col gap-2.5 rounded-[16px] border border-[#e5dff2] bg-[#ffffffeb] px-5 py-[18px] dark:border-white/10 dark:bg-white/5">
            <p className="text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
              Theme Mode
            </p>
            <div className="flex flex-wrap gap-2">
              {THEMES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => updateSettings({ roomTheme: t })}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-extrabold transition ${
                    settings.roomTheme === t
                      ? "bg-[#fadbe5] text-[#c95a82] dark:bg-[#e57a9e33] dark:text-[#f4b6c9]"
                      : "bg-[#ece8fa] text-[#575270] dark:bg-white/10 dark:text-[#cfc8eb]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Overlay */}
          <div className="flex flex-col gap-3 rounded-[16px] border border-[#e5dff2] bg-[#ffffffeb] px-5 py-[18px] dark:border-white/10 dark:bg-white/5">
            <p className="text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
              Desktop Overlay
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#575270] dark:text-[#cfc8eb]">
                Always on Top
              </span>
              <ToggleSwitch
                checked={settings.alwaysOnTop}
                onChange={(v) => updateSettings({ alwaysOnTop: v })}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#575270] dark:text-[#cfc8eb]">
                Click-Through Outside Pet
              </span>
              <ToggleSwitch
                checked={settings.clickThrough}
                onChange={(v) => updateSettings({ clickThrough: v })}
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#575270] dark:text-[#cfc8eb]">
                Smart Pause in Fullscreen
              </span>
              <ToggleSwitch
                checked={settings.smartPauseFullscreen}
                onChange={(v) => updateSettings({ smartPauseFullscreen: v })}
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[12px] font-semibold text-[#575270] dark:text-[#cfc8eb]">
                Opacity ({settings.overlayOpacity}%)
              </span>
              <input
                type="range"
                min={30}
                max={100}
                value={settings.overlayOpacity}
                onChange={(e) =>
                  updateSettings({ overlayOpacity: Number(e.target.value) })
                }
                className="w-48 accent-[#8e7cff]"
              />
            </div>
          </div>

          {/* Custom Cursor */}
          <div className="flex flex-col gap-2.5 rounded-[16px] border border-[#e5dff2] bg-[#ffffffeb] px-5 py-[18px] dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                Custom Cursor
              </p>
              <ToggleSwitch
                checked={settings.useCustomCursor}
                onChange={(v) => updateSettings({ useCustomCursor: v })}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {CURSORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => updateSettings({ cursorStyle: c })}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    settings.cursorStyle === c
                      ? "bg-[#8e7cff] text-white"
                      : "bg-[#ece8fa] text-[#575270] dark:bg-white/10 dark:text-[#cfc8eb]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Privacy & PC Tracking */}
          <div className="flex items-center justify-between rounded-[16px] border border-[#e5dff2] bg-[#ffffffeb] px-5 py-[18px] dark:border-white/10 dark:bg-white/5">
            <div>
              <p className="text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                Privacy &amp; PC Tracking
              </p>
              <p className="text-[12px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                Track Foreground App Usage (Local Only)
              </p>
            </div>
            <ToggleSwitch
              checked={settings.trackForegroundApps}
              onChange={(v) => updateSettings({ trackForegroundApps: v })}
            />
          </div>

          {/* Startup & Language */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-[#e5dff2] bg-[#ffffffeb] px-5 py-[18px] dark:border-white/10 dark:bg-white/5">
            <div>
              <p className="text-[15px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                Startup &amp; Language
              </p>
              <p className="text-[12px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                Launch with Windows • {settings.language}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={settings.language}
                onChange={(e) =>
                  updateSettings({
                    language: e.target.value as AppSettings["language"],
                  })
                }
                className="rounded-full border border-[#e5dff2] bg-white px-3 py-1.5 text-[12px] font-bold dark:border-white/15 dark:bg-[#241e3e] dark:text-white"
              >
                <option value="English">English</option>
                <option value="Tiếng Việt">Tiếng Việt</option>
              </select>
              <ToggleSwitch
                checked={settings.launchWithWindows}
                onChange={(v) => updateSettings({ launchWithWindows: v })}
              />
            </div>
          </div>
        </div>

        <p className="text-[11px] font-semibold text-[#6e6599] dark:text-[#a89bff]">
          All screen time &amp; diary data stays stored locally on your device.
        </p>
      </GlassCard>
    </div>
  );
}
