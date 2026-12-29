import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Edit3, LogOut, Sparkles } from "lucide-react";
import catLogo from "../../assets/icons/cat-logo.svg";
import { NAV_ITEMS } from "../../constants/navigation";
import { useMoeLife } from "../../context/MoeLifeContext";
import { Modal } from "../ui/Modal";

export function Sidebar() {
  const { profile, updateProfile } = useMoeLife();
  const [profileOpen, setProfileOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [signOutOpen, setSignOutOpen] = useState(false);

  const [draftName, setDraftName] = useState(profile.displayName);
  const [draftBio, setDraftBio] = useState(profile.bio);

  const xpPercent = Math.min(100, Math.round((profile.xp / profile.xpMax) * 100));

  const openEdit = () => {
    setDraftName(profile.displayName);
    setDraftBio(profile.bio);
    setProfileOpen(false);
    setEditOpen(true);
  };

  const saveEdit = () => {
    updateProfile({
      displayName: draftName.trim() || profile.displayName,
      bio: draftBio.trim(),
    });
    setEditOpen(false);
  };

  return (
    <aside className="flex h-full w-[220px] shrink-0 flex-col gap-2 bg-[#231e3df0] px-4 pb-5 pt-6">
      {/* Brand */}
      <div className="flex w-full flex-col items-center gap-1 pb-[18px]">
        <div className="flex size-[52px] items-center justify-center rounded-[18px] border border-[#f4b6c9a6] bg-[#312a52]">
          <img src={catLogo} alt="MoeLife logo" className="size-[30px]" />
        </div>
        <p className="text-[20px] font-extrabold leading-normal text-white">MoeLife</p>
        <p className="text-[11px] font-semibold leading-normal text-[#d5cff0c7]">
          Your Companion
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex w-full flex-col gap-2" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex w-full items-center gap-3 rounded-[14px] px-[14px] py-[10px] text-[14px] transition-all ${
                isActive
                  ? "bg-gradient-to-r from-[#a89bff] to-[#f4b6c9] font-extrabold text-[#231e3d]"
                  : "font-bold text-[#ece8fadb] hover:bg-white/10"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <img
                  src={item.icon}
                  alt=""
                  className={`size-[18px] shrink-0 ${isActive ? "brightness-[0.25]" : "opacity-90"}`}
                />
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="flex-1" />

      {/* Clickable Profile Footer */}
      <button
        type="button"
        onClick={() => setProfileOpen(true)}
        className="flex w-full cursor-pointer flex-col items-center gap-2 rounded-[18px] border border-white/12 bg-[#312a52e6] px-3 py-[14px] transition hover:border-[#f4b6c980] hover:bg-[#3b3362]"
      >
        <div className="flex size-12 items-center justify-center rounded-full border-2 border-white/80 bg-[#f4b6c9]">
          <span className="text-[14px] font-extrabold text-[#231e3d]">
            {profile.initials}
          </span>
        </div>
        <p className="text-[13px] font-extrabold text-white">Lv.{profile.level}</p>
        <div className="h-[7px] w-[156px] overflow-hidden rounded-full bg-[#1a1530]">
          <div
            className="h-full rounded-full bg-[#f7a833] transition-all"
            style={{ width: `${xpPercent}%` }}
          />
        </div>
        <p className="text-[11px] font-semibold text-[#d5cff0]">
          {profile.xp} / {profile.xpMax} XP
        </p>
      </button>

      {/* Profile Modal */}
      <Modal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        title="Profile"
        subtitle="Your MoeLife companion account"
        maxWidthClass="max-w-[420px]"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex size-20 items-center justify-center rounded-full border-4 border-white bg-[#f4b6c9] shadow-md">
            <span className="text-[22px] font-extrabold text-[#231e3d]">
              {profile.initials}
            </span>
          </div>
          <div>
            <p className="text-[18px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
              {profile.displayName}
            </p>
            <p className="text-[12px] font-semibold text-[#575270] dark:text-[#bfb7df]">
              {profile.handle}
            </p>
          </div>
          <p className="text-[13px] font-semibold text-[#575270] dark:text-[#cfc8eb]">
            {profile.bio}
          </p>

          <div className="grid w-full grid-cols-3 gap-2 pt-2">
            <div className="rounded-[14px] bg-[#ece8fa] p-3 dark:bg-white/10">
              <p className="text-[16px] font-extrabold text-[#231e3d] dark:text-[#f3effe]">
                Lv.{profile.level}
              </p>
              <p className="text-[10px] font-bold text-[#575270] dark:text-[#bfb7df]">Level</p>
            </div>
            <div className="rounded-[14px] bg-[#fdf1f5] p-3 dark:bg-[#e57a9e26]">
              <p className="text-[16px] font-extrabold text-[#c95a82] dark:text-[#f4b6c9]">
                Lv.{profile.bondLevel}
              </p>
              <p className="text-[10px] font-bold text-[#575270] dark:text-[#bfb7df]">Bond</p>
            </div>
            <div className="rounded-[14px] bg-[#fff4df] p-3 dark:bg-[#f7a83326]">
              <p className="text-[16px] font-extrabold text-[#d88918] dark:text-[#f7c266]">
                {profile.starCoins.toLocaleString()}
              </p>
              <p className="text-[10px] font-bold text-[#575270] dark:text-[#bfb7df]">Coins</p>
            </div>
          </div>

          <div className="mt-3 flex w-full gap-2">
            <button
              type="button"
              onClick={openEdit}
              className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8e7cff] px-4 py-2.5 text-[13px] font-extrabold text-white transition hover:bg-[#7b67f7]"
            >
              <Edit3 className="size-4" /> Edit Profile
            </button>
            <button
              type="button"
              onClick={() => {
                setProfileOpen(false);
                setSignOutOpen(true);
              }}
              className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#ece8fa] px-4 py-2.5 text-[13px] font-extrabold text-[#575270] transition hover:bg-[#e1dbf5] dark:bg-white/10 dark:text-[#ece7fc]"
            >
              <LogOut className="size-4" /> Sign Out
            </button>
          </div>
        </div>
      </Modal>

      {/* Edit Profile Modal */}
      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit Profile"
        subtitle="Changes are stored in local state (ready for DB)"
        maxWidthClass="max-w-[420px]"
      >
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-[12px] font-bold text-[#575270] dark:text-[#cfc8eb]">
              Display Name
            </span>
            <input
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              className="rounded-[12px] border border-[#e5dff2] bg-white px-3.5 py-2.5 text-[13px] font-semibold text-[#231e3d] outline-none focus:border-[#8e7cff] dark:border-white/15 dark:bg-white/10 dark:text-white"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[12px] font-bold text-[#575270] dark:text-[#cfc8eb]">
              Bio
            </span>
            <textarea
              rows={3}
              value={draftBio}
              onChange={(e) => setDraftBio(e.target.value)}
              className="rounded-[12px] border border-[#e5dff2] bg-white px-3.5 py-2.5 text-[13px] font-semibold text-[#231e3d] outline-none focus:border-[#8e7cff] dark:border-white/15 dark:bg-white/10 dark:text-white"
            />
          </label>
          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="cursor-pointer rounded-full bg-[#ece8fa] px-4 py-2 text-[12px] font-extrabold text-[#575270] dark:bg-white/10 dark:text-[#cfc8eb]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveEdit}
              className="flex cursor-pointer items-center gap-1.5 rounded-full bg-[#e57a9e] px-5 py-2 text-[12px] font-extrabold text-white hover:bg-[#d8698f]"
            >
              <Sparkles className="size-3.5" /> Save
            </button>
          </div>
        </div>
      </Modal>

      {/* Sign Out Confirmation Modal */}
      <Modal
        open={signOutOpen}
        onClose={() => setSignOutOpen(false)}
        title="Sign Out"
        subtitle="Are you sure you want to sign out of MoeLife?"
        maxWidthClass="max-w-[380px]"
      >
        <p className="text-[13px] font-semibold text-[#575270] dark:text-[#bfb7df]">
          All your local screen time, diary entries, and room layout will remain safely saved on this device.
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setSignOutOpen(false)}
            className="cursor-pointer rounded-full bg-[#ece8fa] px-4 py-2 text-[12px] font-extrabold text-[#575270] dark:bg-white/10 dark:text-[#cfc8eb]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => setSignOutOpen(false)}
            className="cursor-pointer rounded-full bg-[#e85b35] px-5 py-2 text-[12px] font-extrabold text-white hover:bg-[#d54d28]"
          >
            Sign Out
          </button>
        </div>
      </Modal>
    </aside>
  );
}
