import { NavLink } from "react-router-dom";
import catLogo from "../../assets/icons/cat-logo.svg";
import { NAV_ITEMS } from "../../constants/navigation";

export function Sidebar() {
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

      {/* Profile Footer */}
      <div className="flex w-full flex-col items-center gap-2 rounded-[18px] border border-white/12 bg-[#312a52e6] px-3 py-[14px]">
        <div className="flex size-12 items-center justify-center rounded-full border-2 border-white/80 bg-[#f4b6c9]">
          <span className="text-[14px] font-extrabold text-[#231e3d]">IY</span>
        </div>
        <p className="text-[13px] font-extrabold text-white">Lv.3</p>
        <div className="h-[7px] w-[156px] overflow-hidden rounded-full bg-[#1a1530]">
          <div className="h-full w-[40%] rounded-full bg-[#f7a833]" />
        </div>
        <p className="text-[11px] font-semibold text-[#d5cff0]">120 / 300 XP</p>
      </div>
    </aside>
  );
}
