import { useState } from "react";
import { GlassCard } from "../components/ui/GlassCard";

const STUDIO_TABS = ["Outfits", "Accessories", "Expressions", "Animations", "Behaviors"];

const OUTFITS = [
  "Default Coral Dress",
  "Cozy Cat Hoodie",
  "School Uniform",
  "Headphones (Lv.4)",
  "Glasses (Lv.3)",
  "Cat Ears",
  "Scarf",
  "Maid Outfit (Lv.5)",
  "Raincoat (Lv.6)",
];

const EXPRESSIONS = ["Happy", "Shy", "Sleepy", "Focused", "Pout", "Excited"];
const REACTIONS = ["Pet", "Feed", "Wave", "Test Reaction"];

export function CharacterPage() {
  const [activeTab, setActiveTab] = useState("Outfits");
  const [selectedOutfit, setSelectedOutfit] = useState("Default Coral Dress");

  return (
    <div className="flex min-h-full flex-col gap-6 p-7 lg:flex-row">
      {/* Left Stage */}
      <div className="flex flex-1 flex-col gap-5">
        <div className="flex min-h-[540px] flex-1 flex-col items-center justify-center rounded-[20px] border border-dashed border-[#e57a9e73] bg-[#fadbe58c] px-6 text-center dark:border-[#f4b6c959] dark:bg-[#3a244266]">
          <p className="text-[14px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            [Slot] Inori Full-Body Stage (Front / Side / Back)
          </p>
          <p className="mt-1.5 text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
            Turnaround &amp; Animation preview area • Bond Lv.3 • Happy
          </p>
        </div>

        {/* Quick Reactions */}
        <div className="flex flex-wrap items-center gap-3">
          {REACTIONS.map((reaction) => (
            <button
              key={reaction}
              type="button"
              className="glass-card cursor-pointer rounded-full px-4 py-2.5 text-[13px] font-extrabold text-[#231e3d] transition hover:bg-white dark:text-[#f3effe] dark:hover:bg-white/15"
            >
              {reaction}
            </button>
          ))}
        </div>
      </div>

      {/* Right Customization Panel */}
      <GlassCard className="flex w-full flex-col gap-[18px] p-6 lg:w-[560px] lg:shrink-0">
        <h1 className="text-[22px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
          Character Studio
        </h1>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2">
          {STUDIO_TABS.map((tab) => {
            const active = tab === activeTab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-extrabold transition ${
                  active
                    ? "bg-[#fadbe5] text-[#c95a82] dark:bg-[#e57a9e33] dark:text-[#f4b6c9]"
                    : "bg-[#ece8fa] text-[#575270] hover:bg-[#e1dbf5] dark:bg-white/10 dark:text-[#cfc8eb] dark:hover:bg-white/15"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Outfit Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {OUTFITS.map((outfit) => {
            const selected = outfit === selectedOutfit;
            return (
              <button
                key={outfit}
                type="button"
                onClick={() => setSelectedOutfit(outfit)}
                className={`flex h-[124px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[16px] px-3 py-4 transition ${
                  selected
                    ? "border-2 border-[#e85b35] bg-white/60 dark:border-[#ff8a65] dark:bg-white/10"
                    : "border border-[#e5dff2] bg-white/30 hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                }`}
              >
                <div className="flex size-14 items-center justify-center rounded-[20px] border border-dashed border-[#e57a9e73] bg-[#ece8fa8c] dark:border-[#f4b6c959] dark:bg-white/10">
                  <span className="text-[14px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                    IMG
                  </span>
                </div>
                <span className="text-center text-[11px] font-bold text-[#231e3d] dark:text-[#ece7fc]">
                  {outfit}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Expression Preview */}
        <div className="flex flex-col gap-2.5">
          <p className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            Quick Expression Preview (12 from reference sheet)
          </p>
          <div className="flex flex-wrap gap-2.5">
            {EXPRESSIONS.map((exp) => (
              <div
                key={exp}
                className="flex size-[78px] cursor-pointer items-center justify-center rounded-[20px] border border-dashed border-[#e57a9e73] bg-[#fdf1f58c] transition hover:border-[#e57a9e] dark:border-[#f4b6c959] dark:bg-[#3a244266]"
              >
                <span className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                  {exp}
                </span>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
