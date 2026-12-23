import icHome from "../assets/icons/ic-home.svg";
import icCharacter from "../assets/icons/ic-character.svg";
import icRoom from "../assets/icons/ic-room.svg";
import icWidgets from "../assets/icons/ic-widgets.svg";
import icDiary from "../assets/icons/ic-diary.svg";
import icCollection from "../assets/icons/ic-collection.svg";
import icSettings from "../assets/icons/ic-settings.svg";

export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/", icon: icHome },
  { label: "Character", path: "/character", icon: icCharacter },
  { label: "Room", path: "/room", icon: icRoom },
  { label: "Widgets", path: "/widgets", icon: icWidgets },
  { label: "Diary", path: "/diary", icon: icDiary },
  { label: "Collection", path: "/collection", icon: icCollection },
  { label: "Settings", path: "/settings", icon: icSettings },
];
