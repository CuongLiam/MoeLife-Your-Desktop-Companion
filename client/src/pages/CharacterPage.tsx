import { useState } from "react";
import { Heart, Upload } from "lucide-react";
import { GlassCard } from "../components/ui/GlassCard";
import { Modal } from "../components/ui/Modal";
import { ProgressBar } from "../components/ui/ProgressBar";
import { useMoeLife } from "../context/MoeLifeContext";
import { ANIMATIONS, EXPRESSIONS, INITIAL_OUTFITS } from "../data/mockData";

const STUDIO_TABS = ["Outfits", "Accessories", "Expressions", "Animations", "Behaviors"] as const;
type StudioTab = (typeof STUDIO_TABS)[number];

const REACTIONS: Array<"Pet" | "Feed" | "Wave" | "Test Reaction"> = [
  "Pet",
  "Feed",
  "Wave",
  "Test Reaction",
];

const BEHAVIORS = [
  { id: "beh-1", label: "Follow Cursor with Eyes", desc: "Inori subtly tracks mouse movement", enabled: true },
  { id: "beh-2", label: "Auto-Sleep After Idle", desc: "Yawns & naps after 15 minutes idle", enabled: true },
  { id: "beh-3", label: "Celebrate Completed Tasks", desc: "Cheers when you tick off a To-do", enabled: true },
  { id: "beh-4", label: "Quiet Mode in Fullscreen", desc: "Pauses popups during games/movies", enabled: true },
];

export function CharacterPage() {
  const { character, profile, triggerReaction } = useMoeLife();
  const [activeTab, setActiveTab] = useState<StudioTab>("Outfits");
  const [selectedOutfit, setSelectedOutfit] = useState("Default Coral Dress");
  const [selectedExpression, setSelectedExpression] = useState("Happy");
  const [reactionBubble, setReactionBubble] = useState<string | null>(null);
  const [viewAngle, setViewAngle] = useState<"Front" | "Side" | "Back">("Front");
  const [bondOpen, setBondOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [behaviorState, setBehaviorState] = useState(
    () => Object.fromEntries(BEHAVIORS.map((b) => [b.id, b.enabled]))
  );

  const handleReaction = (action: "Pet" | "Feed" | "Wave" | "Test Reaction") => {
    const msg = triggerReaction(action);
    setReactionBubble(msg);
    setTimeout(() => setReactionBubble(null), 2600);
  };

  const filteredOutfits = INITIAL_OUTFITS.filter((item) =>
    activeTab === "Accessories" ? item.category === "Accessories" : item.category === "Outfits"
  );

  return (
    <div className="flex min-h-full flex-col gap-6 p-7 lg:flex-row">
      {/* Left Stage */}
      <div className="flex flex-1 flex-col gap-5">
        <div className="relative flex min-h-[540px] flex-1 flex-col items-center justify-center rounded-[20px] border border-dashed border-[#e57a9e73] bg-[#fadbe58c] px-6 text-center dark:border-[#f4b6c959] dark:bg-[#3a244266]">
          {/* Top Stage Controls */}
          <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setBondOpen(true)}
              className="glass-card flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-extrabold text-[#c95a82] transition hover:scale-105 dark:text-[#f4b6c9]"
            >
              <Heart className="size-3.5 fill-current" /> Bond Lv.{profile.bondLevel}
            </button>

            <div className="flex items-center gap-1 rounded-full bg-white/70 p-1 dark:bg-white/10">
              {(["Front", "Side", "Back"] as const).map((angle) => (
                <button
                  key={angle}
                  type="button"
                  onClick={() => setViewAngle(angle)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-extrabold transition ${
                    viewAngle === angle
                      ? "bg-[#231e3d] text-white dark:bg-[#8e7cff]"
                      : "text-[#575270] dark:text-[#cfc8eb]"
                  }`}
                >
                  {angle}
                </button>
              ))}
            </div>
          </div>

          {/* Reaction Bubble */}
          {reactionBubble && (
            <GlassCard className="absolute left-1/2 top-20 -translate-x-1/2 rounded-[18px] px-4 py-2.5">
              <p className="whitespace-nowrap text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                {reactionBubble}
              </p>
            </GlassCard>
          )}

          <p className="text-[14px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            [Slot] {character.name} Full-Body Stage ({viewAngle} View)
          </p>
          <p className="mt-1.5 text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
            Turnaround &amp; Animation preview area • Mood: {character.mood} • Expression: {selectedExpression}
          </p>
        </div>

        {/* Quick Reactions + Import */}
        <div className="flex flex-wrap items-center gap-3">
          {REACTIONS.map((reaction) => (
            <button
              key={reaction}
              type="button"
              onClick={() => handleReaction(reaction)}
              className="glass-card cursor-pointer rounded-full px-4 py-2.5 text-[13px] font-extrabold text-[#231e3d] transition hover:bg-white active:scale-95 dark:text-[#f3effe] dark:hover:bg-white/15"
            >
              {reaction}
            </button>
          ))}
          <div className="flex-1" />
          <button
            type="button"
            onClick={() => setImportOpen(true)}
            className="flex cursor-pointer items-center gap-1.5 rounded-full bg-[#8e7cff] px-4 py-2.5 text-[12px] font-extrabold text-white transition hover:bg-[#7b67f7]"
          >
            <Upload className="size-3.5" /> Import Model
          </button>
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

        {/* Dynamic Tab Content */}
        {(activeTab === "Outfits" || activeTab === "Accessories") && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filteredOutfits.map((outfit) => {
              const selected = outfit.name === selectedOutfit;
              return (
                <button
                  key={outfit.id}
                  type="button"
                  onClick={() => outfit.unlocked && setSelectedOutfit(outfit.name)}
                  className={`flex h-[124px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[16px] px-3 py-4 transition ${
                    selected
                      ? "border-2 border-[#e85b35] bg-white/60 dark:border-[#ff8a65] dark:bg-white/10"
                      : "border border-[#e5dff2] bg-white/30 hover:bg-white/60 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                  } ${!outfit.unlocked ? "opacity-60" : ""}`}
                >
                  <div className="flex size-14 items-center justify-center rounded-[20px] border border-dashed border-[#e57a9e73] bg-[#ece8fa8c] dark:border-[#f4b6c959] dark:bg-white/10">
                    <span className="text-[12px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                      {outfit.unlocked ? "IMG" : "LOCK"}
                    </span>
                  </div>
                  <span className="text-center text-[11px] font-bold text-[#231e3d] dark:text-[#ece7fc]">
                    {outfit.name}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {activeTab === "Expressions" && (
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            {EXPRESSIONS.map((exp) => {
              const active = exp === selectedExpression;
              return (
                <button
                  key={exp}
                  type="button"
                  onClick={() => setSelectedExpression(exp)}
                  className={`flex h-[84px] cursor-pointer items-center justify-center rounded-[18px] border transition ${
                    active
                      ? "border-2 border-[#e57a9e] bg-[#fadbe5] dark:bg-[#e57a9e33]"
                      : "border-dashed border-[#e57a9e73] bg-[#fdf1f58c] hover:border-[#e57a9e] dark:border-[#f4b6c959] dark:bg-[#3a244266]"
                  }`}
                >
                  <span className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                    {exp}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {activeTab === "Animations" && (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {ANIMATIONS.map((anim) => (
              <button
                key={anim.id}
                type="button"
                onClick={() => setReactionBubble(`Playing: ${anim.name}`)}
                className="flex cursor-pointer items-center justify-between rounded-[14px] border border-[#e5dff2] bg-white/60 px-4 py-3 text-left transition hover:bg-white dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <div>
                  <p className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                    {anim.name}
                  </p>
                  <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                    {anim.category} • {anim.duration}
                  </p>
                </div>
                <span className="rounded-full bg-[#ece8fa] px-2.5 py-1 text-[10px] font-extrabold text-[#8e7cff] dark:bg-white/10">
                  Play
                </span>
              </button>
            ))}
          </div>
        )}

        {activeTab === "Behaviors" && (
          <div className="flex flex-col gap-2.5">
            {BEHAVIORS.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between rounded-[14px] border border-[#e5dff2] bg-white/60 px-4 py-3 dark:border-white/10 dark:bg-white/5"
              >
                <div>
                  <p className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                    {b.label}
                  </p>
                  <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                    {b.desc}
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={!!behaviorState[b.id]}
                  onChange={() =>
                    setBehaviorState((prev) => ({ ...prev, [b.id]: !prev[b.id] }))
                  }
                  className="size-4 accent-[#8e7cff]"
                />
              </div>
            ))}
          </div>
        )}

        {/* Quick Expression Preview Strip */}
        <div className="mt-auto flex flex-col gap-2.5 pt-2">
          <p className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            Quick Expression Preview (12 from reference sheet)
          </p>
          <div className="flex flex-wrap gap-2.5">
            {EXPRESSIONS.slice(0, 6).map((exp) => (
              <button
                key={exp}
                type="button"
                onClick={() => setSelectedExpression(exp)}
                className={`flex size-[72px] cursor-pointer items-center justify-center rounded-[18px] border border-dashed transition ${
                  selectedExpression === exp
                    ? "border-[#e57a9e] bg-[#fadbe5] dark:bg-[#e57a9e33]"
                    : "border-[#e57a9e73] bg-[#fdf1f58c] hover:border-[#e57a9e] dark:border-[#f4b6c959] dark:bg-[#3a244266]"
                }`}
              >
                <span className="text-[12px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                  {exp}
                </span>
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Bond Level Modal */}
      <Modal
        open={bondOpen}
        onClose={() => setBondOpen(false)}
        title={`Bond Level ${profile.bondLevel}`}
        subtitle="Interact daily to unlock new outfits & reactions"
        maxWidthClass="max-w-[420px]"
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-[12px] font-bold text-[#575270] dark:text-[#cfc8eb]">
              <span>Progress to Lv.{profile.bondLevel + 1}</span>
              <span>
                {profile.xp} / {profile.xpMax} XP
              </span>
            </div>
            <ProgressBar value={profile.xp} max={profile.xpMax} colorClass="bg-[#e57a9e]" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-[12px] bg-[#fdf1f5] p-3 dark:bg-[#e57a9e26]">
              <p className="text-[16px] font-extrabold text-[#c95a82] dark:text-[#f4b6c9]">
                {character.happiness}%
              </p>
              <p className="text-[10px] font-bold text-[#575270] dark:text-[#bfb7df]">
                Happiness
              </p>
            </div>
            <div className="rounded-[12px] bg-[#fff4df] p-3 dark:bg-[#f7a83326]">
              <p className="text-[16px] font-extrabold text-[#d88918] dark:text-[#f7c266]">
                {character.fullness}%
              </p>
              <p className="text-[10px] font-bold text-[#575270] dark:text-[#bfb7df]">
                Fullness
              </p>
            </div>
            <div className="rounded-[12px] bg-[#ece8fa] p-3 dark:bg-white/10">
              <p className="text-[16px] font-extrabold text-[#6e5ce6] dark:text-[#a89bff]">
                {character.energy}%
              </p>
              <p className="text-[10px] font-bold text-[#575270] dark:text-[#bfb7df]">
                Energy
              </p>
            </div>
          </div>
        </div>
      </Modal>

      {/* Import Model Modal */}
      <Modal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        title="Import Character Model"
        subtitle="Supports Live2D (.model3.json), VRM, or PNG sprite packs"
        maxWidthClass="max-w-[440px]"
      >
        <div className="flex flex-col items-center gap-3 rounded-[18px] border-2 border-dashed border-[#8e7cff80] bg-[#ece8fa80] p-8 text-center dark:bg-white/5">
          <Upload className="size-8 text-[#8e7cff]" />
          <p className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            Drag &amp; drop model pack here
          </p>
          <p className="text-[11px] font-semibold text-[#575270] dark:text-[#bfb7df]">
            UI mock only — backend file import will connect later
          </p>
          <button
            type="button"
            onClick={() => setImportOpen(false)}
            className="mt-2 cursor-pointer rounded-full bg-[#8e7cff] px-5 py-2 text-[12px] font-extrabold text-white hover:bg-[#7b67f7]"
          >
            Choose File
          </button>
        </div>
      </Modal>
    </div>
  );
}
