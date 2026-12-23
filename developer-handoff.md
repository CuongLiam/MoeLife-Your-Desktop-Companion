# MoeLife — Developer Handoff Guide

> **Tagline:** *Make your desktop feel alive.*
> **Figma Master File:** https://www.figma.com/design/aITu16wj036E2VrIxrcPHU/MOELIFE
> **Related Specs:** [product-brief.md](./product-brief.md) • [design-tokens.json](./design-tokens.json) • [character-pack-spec.md](./character-pack-spec.md)

---

## 1. Provisional Architecture & Tech Stack
- **Shell:** Tauri (Rust + WebView) — lightweight RAM/CPU for always-on desktop companion
- **UI:** React + TypeScript (strict) + CSS variables / Tailwind mapped from [design-tokens.json](./design-tokens.json)
- **Font:** `Nunito` (Regular / Medium / SemiBold / Bold / ExtraBold), `tabular-nums` on all clocks, timers & stats
- **Storage:** SQLite (local-first; WAL mode; forward-only versioned migrations)
- **Multi-window:** `Main Dashboard` (`1440×900`, frameless, `220px` sidebar, `48px` title bar) + `Desktop Overlay` (transparent, always-on-top, click-through outside pet/widgets)

---

## 2. Asset Map (Local Workspace)
| Folder | Contents | Usage |
|---|---|---|
| `Giao Diện/Backgrounds/` | 8 clean empty 16:9 room PNGs (`Morning`, `Sunset`, `Night`, `Rain`, `Snow`, `Minimalist`, `Cyberpunk`, `Spring Blossom`) | Runtime dynamic `[Slot] Room_Backdrop` |
| `character design sheets/inori yuzuriha/` | `flat_2D`, `turnaround`, `expression_sheet (12)`, `pose_sheet (12)` | Prototype `inori-yuzuriha-chibi` Character Pack |
| `Giao Diện/Basic UI/` | 10 base UI reference screens + `Pastel_anime_mouse_cursor_set` | Visual reference & cursor artwork |
| `Giao Diện/specific/` | 69 interaction state reference images grouped by screen (`Home`, `Characters`, `Room`, `widget`, `Diary`, `shop`, `Setting`, `profile`) | Interaction behavior reference |

---

## 3. Interaction Map (`Button → Action → Resulting State`)

### Global Chrome (All Main UI Screens)
| Control | Action / State |
|---|---|
| Left Sidebar (`Home`, `Character`, `Room`, `Widgets`, `Diary`, `Shop`, `Settings`) | Switch main view; active pill uses lavender → sakura gradient |
| Title Bar `Bell (badge)` | Open `Notifications` dropdown (`Mark all read`, `Notification Settings`) |
| Title Bar `Minimize / Maximize / Close` | Native frameless window controls (optionally hide to tray/pet on close) |
| Bottom-Left Avatar Card (`Lv.3 • XP`) | Open `Quick Profile Popover` → `Overview` / `Achievements` / `Edit Profile` / `Account & Cloud Sync` / `Sign In` |

### `Home`
| Control | Action / State |
|---|---|
| `Clock & Weather` | Open Weather popover (hourly + 3-day forecast, change city, `Sync Room Sky & Weather`) |
| `To-do List` / `+` | Open right-side `To-do Drawer` (add/check task, priority, tag, `+XP`) |
| `Pomodoro` | Open `Focus Studio Modal` (`Focus / Short / Long Break`, ambience pills, `Pin to Desktop`) → triggers pet `focus_studying` |
| `PC Usage` | Open `PC Usage & Screen Time` modal (CPU/RAM/GPU/Temp, app time list, `Local Only` badge) |
| `Character Status` | Open status popover (`Happiness / Fullness / Energy`, `Pet / Feed / Rest`) |
| `Daily Quest` | Open `Daily Quests` modal (`Claim Reward` grants Star Coins + XP) |
| `Music` pill | Open mini player + Ambience Mixer (`Rain / Keyboard / Cat Purr`) |
| `Now Playing: <Game>` | Open Active Game popover (`Smart Pause Overlay`, `Hide Floating Widgets`, `Exclude App`) |
| `Minimize to Desktop` CTA | Hide Main Dashboard, activate/focus `Desktop Overlay` pet & pinned mini widgets |

### `Character` (Swappable Models — NO per-piece outfit swapping)
| Control | Action / State |
|---|---|
| `Models` tab + Model Card | Switch active full Character Pack (`sprite` / `rive` / `live2d` / `spine`) via `manifest.json` |
| `+ Import Pack` | Open Import Modal (drag folder/`.zip`, validate schema & extensions, safety check, max 50 MB) |
| `Expressions` / `Animations` / `Behaviors` tabs | Preview 12 expressions, ~20 states (with `fallbackState: idle`), toggle reactions & roam frequency |
| `Bond Lv.3` badge | Open Bond Level popover (days together, tasks finished, milestones) |
| `Pet` / `Feed` / `Wave` / `Test Reaction` | Trigger immediate animation + dialogue + XP/stat update |
| `Front / Side / Back` | Rotate preview model view |

### `Room`
| Control | Action / State |
|---|---|
| `Morning / Sunset / Night` & `Sunny / Rain / Snow` | Swap `Room_Backdrop` + ambient lighting overlay immediately |
| `Rooms` / `Furniture` / `Lighting` / `Themes` tabs | Switch room preset, place/select furniture (`Move / Rotate / Flip / Layer / Delete`), adjust warmth/lamp glow |
| `Apply to Home` | Persist active room preset & show confirmation toast |

### `Widgets`
| Control | Action / State |
|---|---|
| Category chips & Search | Filter widget cards (`All / Productivity / Lifestyle / Entertainment / System`) |
| Pin / Toggle on each card | Show/hide widget on `Desktop Overlay` |
| `Show Overlay Preview` | Display draggable floating widget preview over dashboard |
| `To-do` / `Quick Notes` / `Calendar` / `Pomodoro` / `Music` / `PC Monitor` / `Clock & Weather` | Open dedicated expanded modal (editable specs in Figma `Batch 1`, `2B`) |
| `Alarms & Reminders` | Open Clock modal (`Alarms` \| `Reminders` \| `Timer & Stopwatch`) |
| `+ Add Alarm` / Edit | Open full Clock-style `Edit Alarm` (time wheel, repeat `M–S`, label, sound/voice, snooze, volume/fade-in, pet wake-up toggle) |

### `Diary`
| Control | Action / State |
|---|---|
| `Grid / Timeline` toggle | Switch between 3-column memory grid and vertical timeline |
| `+ Add Photo / Video` | Open `New Diary Entry` modal (upload media, mood, caption, tags, auto-attached daily summary) |
| Memory Card (photo/video) | Open Lightbox / Video Player (`Favorite`, `Edit`, `Delete`) |
| `Today's Auto Summary` / Calendar date / Mood Filter | Filter or jump directly to matching day/mood memories |

### `Shop`
| Control | Action / State |
|---|---|
| Category tabs (`All / Foods / Accessories / Rooms / Cursors / Audio`) | Filter shop grid |
| Banner `Preview` | Open `Cozy Spring Set` bundle preview modal |
| Item Card (unowned / owned) | Open `Confirm Purchase` modal (`balance → after`) or `Equip Now` modal |
| `1,240 Star Coins` pill | Open `Star Coins History` popover (100% earned free in-app) |

### `Settings` & `Desktop Overlay`
| Control | Action / State |
|---|---|
| 11 Inner Menu Tabs | `Appearance`, `Character`, `Room`, `Widgets`, `Overlay`, `Notifications`, `Audio`, `Startup`, `Language`, `Data & Backup`, `About` (all built in Figma `Settings.png` + `Batch 4A`) |
| Overlay Click-Through | Pass mouse events through transparent overlay pixels; capture only on pet `hitBox` & open menus |
| Window-Edge Walking | Poll foreground window bounds conservatively; handle DPI scaling & multi-monitor offsets; fall/land cleanly if window minimizes/closes |
| Radial Quick Menu | 5 unique actions: `Home`, `Focus`, `Pause`, `Mute`, `Settings` |

---

## 4. Non-Negotiable Engineering & Privacy Rules
1. **Local-First Privacy:** PC screen time & Diary media stay **100% local by default**; Cloud Sync is optional with screen time OFF by default.
2. **Smart Pause:** Auto-pause/hide roaming pet & heavy effects during fullscreen games/videos.
3. **Custom Cursor Fallback:** Define exact hotspot coordinates (`48×48 @2x`) and always provide an OS-cursor toggle in `Settings > Overlay`.
4. **Pack Import Security:** Validate `manifest.json`, whitelist extensions, block `../` path traversal, enforce size caps, never execute pack scripts.
5. **No Hardcoded Secrets:** Weather API keys and any future sync keys must live in environment variables or OS keychain.
6. **Offline Resilience:** Clock, Pomodoro, Todo, Notes, Diary, and local Character Packs must work with zero internet.
