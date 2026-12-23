import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import bellIcon from "../../assets/icons/bell.svg";
import minIcon from "../../assets/icons/min.svg";
import maxIcon from "../../assets/icons/max.svg";
import closeIcon from "../../assets/icons/close.svg";

export function TitleBar() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className="flex h-12 shrink-0 items-center border-b border-[#e5dff2] bg-[#fffaffd9] pl-7 pr-5 transition-colors dark:border-white/10 dark:bg-[#1b1630e6]">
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
        <button
          type="button"
          aria-label="Notifications"
          className="cursor-pointer opacity-80 transition hover:opacity-100"
        >
          <img src={bellIcon} alt="" className="size-4 dark:invert dark:opacity-85" />
        </button>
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
