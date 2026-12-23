import { GlassCard } from "../components/ui/GlassCard";

interface CollectionItem {
  name: string;
  status: string;
  statusColor: string;
}

const ITEMS: CollectionItem[] = [
  { name: "Pastel Headset", status: "Equipped", statusColor: "text-[#c95a82]" },
  { name: "Sakura Hairpin", status: "150 Coins", statusColor: "text-[#d88918]" },
  { name: "Rain Ambience Pack", status: "300 Coins", statusColor: "text-[#d88918]" },
  { name: "Minimalist Room", status: "600 Coins", statusColor: "text-[#d88918]" },
  { name: "Cat Paw Cursor", status: "Owned", statusColor: "text-[#6e5ce6]" },
  { name: "Twilight Desk Lamp", status: "180 Coins", statusColor: "text-[#d88918]" },
  { name: "Cozy Cardigan", status: "250 Coins", statusColor: "text-[#d88918]" },
  { name: "Spring Blossom BG", status: "450 Coins", statusColor: "text-[#d88918]" },
];

export function CollectionPage() {
  return (
    <div className="flex flex-col gap-6 p-7">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3.5">
        <h1 className="text-[26px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">Collection</h1>
        <div className="flex-1" />
        <GlassCard className="rounded-full px-4 py-2.5">
          <p className="text-[13px] font-extrabold text-[#d88918] dark:text-[#f7c266]">
            1,240 Star Coins &nbsp;•&nbsp; Lv.3
          </p>
        </GlassCard>
      </div>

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
          className="glass-card cursor-pointer rounded-full px-4 py-3 text-[13px] font-extrabold text-[#231e3d] transition hover:bg-white dark:text-[#f3effe] dark:hover:bg-white/15"
        >
          Preview Set
        </button>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => (
          <GlassCard
            key={item.name}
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
            <p className={`text-[12px] font-bold ${item.statusColor}`}>
              {item.status}
            </p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
