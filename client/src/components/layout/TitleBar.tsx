import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useMoeLife } from "../../context/MoeLifeContext";
import bellIcon from "../../assets/icons/bell.svg";
import minIcon from "../../assets/icons/min.svg";
import maxIcon from "../../assets/icons/max.svg";
import closeIcon from "../../assets/icons/close.svg";

export function TitleBar() {
  const { theme, toggleTheme } = useTheme();
  const { notifications, markAllNotificationsRead } = useMoeLife();
  const [notifOpen, setNotifOpen] = useState(false);

  const isDark = theme === "dark";
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="relative flex h-12 shrink-0 items-center border-b border-[#e5dff2] bg-[#fffaffd9] pl-7 pr-5 transition-colors dark:border-white/10 dark:bg-[#1b1630e6]">
      <div className="flex-1" />
      <p className="text-[12px] font-bold text-[#575270] dark:text-[#cfc8eb]">
        MoeLife — Your Desktop Companion
      </p>
      <div className="flex-1" />
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          title={isDark ? "Light mode" : "Dark mode"}
          className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-[#ece8fa] text-[#575270] transition hover:bg-[#dfd8f7] dark:bg-white/10 dark:text-[#f7d87c] dark:hover:bg-white/20"
        >
          {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="Notifications"
            className="relative cursor-pointer opacity-80 transition hover:opacity-100"
          >
            <img src={bellIcon} alt="" className="size-4 dark:invert dark:opacity-85" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-2 rounded-full bg-[#e85b35]" />
            )}
          </button>

          {notifOpen && (
            <div className="glass-card absolute right-0 top-9 z-40 w-[300px] rounded-[18px] p-3.5">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                  Notifications
                </p>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="cursor-pointer text-[11px] font-bold text-[#8e7cff] hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="flex flex-col gap-2">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`rounded-[12px] px-3 py-2 text-left ${
                      n.read
                        ? "bg-transparent"
                        : "bg-[#fadbe580] dark:bg-[#e57a9e26]"
                    }`}
                  >
                    <p className="text-[12px] font-bold text-[#231e3d] dark:text-[#f3effe]">
                      {n.title}
                    </p>
                    <p className="text-[10px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                      {n.time}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          aria-label="Minimize"
          className="cursor-pointer opacity-80 transition hover:opacity-100"
        >
          <img src={minIcon} alt="" className="size-[14px] dark:invert dark:opacity-85" />
        </button>
        <button
          type="button"
          aria-label="Maximize"
          className="cursor-pointer opacity-80 transition hover:opacity-100"
        >
          <img src={maxIcon} alt="" className="size-3 dark:invert dark:opacity-85" />
        </button>
        <button
          type="button"
          aria-label="Close"
          className="cursor-pointer opacity-80 transition hover:opacity-100"
        >
          <img src={closeIcon} alt="" className="size-3 dark:invert dark:opacity-85" />
        </button>
      </div>
    </header>
  );
}
