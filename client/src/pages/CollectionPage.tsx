import { useState } from "react";
import { GlassCard } from "../components/ui/GlassCard";
import { Modal } from "../components/ui/Modal";
import { useMoeLife } from "../context/MoeLifeContext";
import type { CollectionCategory, CollectionItem } from "../types/models";

const CATEGORIES: CollectionCategory[] = [
  "All",
  "Outfits",
  "Accessories",
  "Rooms",
  "Audio",
  "Cursors",
];

export function CollectionPage() {
  const { collection, profile, transactions, buyOrEquipItem } = useMoeLife();
  const [category, setCategory] = useState<CollectionCategory>("All");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [coinsOpen, setCoinsOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const filtered =
    category === "All"
      ? collection
      : collection.filter((item) => item.category === category);

  const handleAction = (item: CollectionItem) => {
    const res = buyOrEquipItem(item.id);
    setFeedback(res.message);
    setSelectedItem(null);
    setTimeout(() => setFeedback(null), 2500);
  };

  return (
    <div className="flex flex-col gap-6 p-7">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3.5">
        <h1 className="text-[26px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
          Collection
        </h1>
        <div className="flex-1" />
        <button
          type="button"
          onClick={() => setCoinsOpen(true)}
          className="glass-card cursor-pointer rounded-full px-4 py-2.5 transition hover:scale-105"
        >
          <p className="text-[13px] font-extrabold text-[#d88918] dark:text-[#f7c266]">
            {profile.starCoins.toLocaleString()} Star Coins &nbsp;•&nbsp; Lv.{profile.level}
          </p>
        </button>
      </div>

      {feedback && (
        <div className="rounded-[14px] bg-[#fadbe5] px-4 py-2.5 text-[13px] font-extrabold text-[#c95a82] dark:bg-[#e57a9e33] dark:text-[#f4b6c9]">
          {feedback}
        </div>
      )}

      {/* Featured Banner */}
      <div className="flex flex-wrap items-center gap-4 rounded-[22px] bg-gradient-to-r from-[#fadbe5] to-[#fde4b1] px-7 py-6 dark:from-[#4b2d47] dark:to-[#4f3d28]">
        <div className="flex flex-col gap-1">
          <p className="text-[22px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            Cozy Spring Set
          </p>
          <p className="text-[13px] font-semibold text-[#575270] dark:text-[#ddd5ef]">
            Unlock the complete spring aesthetic with exclusive outfits, headset &amp; cat paw cursor!
          </p>
        </div>
        <div className="flex-1" />
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          className="glass-card cursor-pointer rounded-full px-4 py-3 text-[13px] font-extrabold text-[#231e3d] transition hover:bg-white dark:text-[#f3effe] dark:hover:bg-white/15"
        >
          Preview Set
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-extrabold transition ${
              cat === category
                ? "bg-[#fadbe5] text-[#c95a82] dark:bg-[#e57a9e33] dark:text-[#f4b6c9]"
                : "text-[#575270] hover:bg-white/60 dark:text-[#cfc8eb] dark:hover:bg-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => {
          const statusColor =
            item.status === "Equipped"
              ? "text-[#c95a82] dark:text-[#f4b6c9]"
              : item.status === "Owned"
                ? "text-[#6e5ce6] dark:text-[#a89bff]"
                : "text-[#d88918] dark:text-[#f7c266]";
          return (
            <GlassCard
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="flex h-[236px] cursor-pointer flex-col items-center gap-2.5 p-4 transition hover:-translate-y-0.5"
            >
              <div className="flex h-[128px] w-full items-center justify-center rounded-[16px] border border-dashed border-[#e57a9e73] bg-[#fdf1f58c] dark:border-[#f4b6c959] dark:bg-[#3a244266]">
                <span className="text-[12px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                  {item.name}
                </span>
              </div>
              <p className="text-[14px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                {item.name}
              </p>
              <p className={`text-[12px] font-bold ${statusColor}`}>
                {item.status === "Locked" ? `${item.price} Coins` : item.status}
              </p>
            </GlassCard>
          );
        })}
      </div>

      {/* Preview Set Modal */}
      <Modal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title="Cozy Spring Set"
        subtitle="Includes Pastel Headset, Sakura Hairpin, Cozy Cardigan & Cat Paw Cursor"
        maxWidthClass="max-w-[500px]"
      >
        <div className="flex h-[220px] items-center justify-center rounded-[18px] border border-dashed border-[#e57a9e73] bg-gradient-to-br from-[#fadbe580] to-[#fde4b180]">
          <p className="text-[14px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
            [Preview] Full Cozy Spring Bundle
          </p>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setPreviewOpen(false)}
            className="cursor-pointer rounded-full bg-[#ece8fa] px-4 py-2 text-[12px] font-extrabold text-[#575270] dark:bg-white/10 dark:text-[#cfc8eb]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => setPreviewOpen(false)}
            className="cursor-pointer rounded-full bg-[#e57a9e] px-5 py-2 text-[12px] font-extrabold text-white hover:bg-[#d8698f]"
          >
            Unlock Bundle (800 Coins)
          </button>
        </div>
      </Modal>

      {/* Item Detail Modal */}
      <Modal
        open={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.name ?? ""}
        subtitle={selectedItem?.category}
        maxWidthClass="max-w-[420px]"
      >
        {selectedItem && (
          <div className="flex flex-col gap-4">
            <div className="flex h-[160px] items-center justify-center rounded-[16px] border border-dashed border-[#e57a9e73] bg-[#fdf1f58c] dark:bg-[#3a244266]">
              <span className="text-[13px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                {selectedItem.name}
              </span>
            </div>
            <p className="text-[13px] font-semibold text-[#575270] dark:text-[#bfb7df]">
              {selectedItem.description}
            </p>
            <button
              type="button"
              onClick={() => handleAction(selectedItem)}
              className="w-full cursor-pointer rounded-full bg-[#8e7cff] py-2.5 text-[13px] font-extrabold text-white hover:bg-[#7b67f7]"
            >
              {selectedItem.status === "Equipped"
                ? "Equipped"
                : selectedItem.status === "Owned"
                  ? "Equip Now"
                  : `Buy for ${selectedItem.price} Star Coins`}
            </button>
          </div>
        )}
      </Modal>

      {/* Star Coins History Modal */}
      <Modal
        open={coinsOpen}
        onClose={() => setCoinsOpen(false)}
        title="Star Coins History"
        subtitle={`Current Balance: ${profile.starCoins.toLocaleString()} Coins`}
        maxWidthClass="max-w-[440px]"
      >
        <div className="flex flex-col gap-2">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between rounded-[12px] bg-white/60 px-4 py-2.5 dark:bg-white/5"
            >
              <div>
                <p className="text-[13px] font-bold text-[#231e3d] dark:text-[#f3effe]">
                  {tx.label}
                </p>
                <p className="text-[10px] font-semibold text-[#575270] dark:text-[#bfb7df]">
                  {tx.date}
                </p>
              </div>
              <span
                className={`text-[13px] font-extrabold ${
                  tx.amount >= 0 ? "text-[#1e9e68]" : "text-[#e85b35]"
                }`}
              >
                {tx.amount >= 0 ? `+${tx.amount}` : tx.amount}
              </span>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
