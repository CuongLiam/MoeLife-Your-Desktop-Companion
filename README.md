# MoeLife — Product Brief

> **Tagline:** *Make your desktop feel alive.*
> **Formula:** `MoeLife = Productivity + Virtual Companion + Desktop Customization + Cozy Entertainment`
> **Phase:** Design-First (Pre-Figma Concept Generation → Figma System → Development)

---

## 1. Product Vision & Problem Statement (Product Manager)

### Vision
MoeLife turns a plain desktop into a cozy, personalized living space combining an interactive 2D virtual companion, everyday productivity utilities, system monitoring, and light entertainment.

### Problem
Users open their PC every day for study, work, gaming, and relaxation, juggling fragmented apps (notes, to-do, clock/alarm, weather, music player, live wallpaper, system monitor). Each runs separately with no unified space or emotional warmth.

### Core Value Proposition
1. **All-in-One Hub** — Clock, Weather, Calendar, To-do, Pomodoro, Notes, Alarm/Reminder, Music Player, Diary, and PC Usage in one cohesive space.
2. **Living Companion** — A reactive 2D character that responds to focus sessions, completed tasks, breaks, startup greetings, weather, and mouse interactions.
3. **Deep Personalization** — Customize character, outfits, room, lighting, widgets, themes, and custom cursors.
4. **Healthy Habits** — Gentle reminders, Pomodoro rhythm, and end-of-day reflection without harsh guilt-tripping.
5. **Cozy Entertainment** — Light reactions, music ambience, active game badge display, mini-games, and daily visual Diary.

### Broad Appeal (Theme Scalability)
MoeLife is **not** locked to anime fans only. The architecture separates layout tokens from theme packs so long-term themes can span:
- `Kawaii Anime` *(default launch theme)*
- `Cozy Room`
- `Minimalist`
- `Pastel`
- `Cyberpunk`
- `Nature`
- `Fantasy`

Even without the character visible, users benefit from the unified **Widgets + Desktop Overlay + Resource Monitor**.

### Reference Positioning
| Product | What MoeLife Learns | How MoeLife Differentiates |
|---|---|---|
| **Wallpaper Engine** | Cozy live desktop & customization | Adds real productivity widgets & companion |
| **Rainmeter** | Desktop widgets & PC stats | Zero-config, friendly visual UI for everyone |
| **Shimeji** | Window-edge desktop pets | Syncs character state with Pomodoro, tasks & time |
| **Focus To-Do** | To-do + Pomodoro workflow | Lives inside a personalized desktop companion space |

---

## 2. Information Architecture & Modules

### A. Main App (Center of Control)
Frameless desktop window (`16:9`, designed at `1440×900` / `1920×1080`). Fixed compact left sidebar across every screen:

| Nav Item | Role | Key Content |
|---|---|---|
| **Home** | Overview dashboard | Character stage, Clock, Weather, Calendar preview, To-do, Pomodoro, Quick Notes, PC Usage mini-bar, Entertainment (Music / Active Game), Quick Access, `Minimize to Desktop` CTA |
| **Character** | Companion management | Active character, Costume slots, Expression & Pose preview, Animation gallery (~20 states), Bond/Level/XP, Behavior reactions |
| **Room** | Virtual space editor | Room selector, background/sky sync, furniture placement (desk, bed, chair, plants), lighting & weather atmosphere, theme switcher |
| **Widgets** | Productivity & System center | Full views for To-do, Pomodoro (+ focus stats), Calendar, Notes, Alarm & Reminders, PC Resource Monitor (CPU/RAM/GPU/Temp/App Time), Music + Active Game badge |
| **Diary** | Daily memories journal | Daily photo/video upload entries, mood tag, quick caption, auto-attached summary (tasks done, focus time, top apps/games) |
| **Collection** | Unlocks & customization | Outfits, accessories, room props, cursor/crosshair packs, sound packs unlocked via XP/Daily Quests |
| **Settings** | System control | Appearance, Character, Room, Widgets, Overlay, Notifications, Audio, Startup, Language, Data (Backup/Restore), About |

### B. Widgets Module (Works in Main App & Desktop Overlay)
1. **Productivity**: To-do List, Pomodoro Timer, Calendar, Notes, Alarm & Reminder.
2. **Lifestyle**: Clock & Weather, Pet Companion widget.
3. **Entertainment**: Music Player (API/license-aware integration planned separately) + **Active Game Logo** badge when a game is detected running.
4. **System**: Resource Monitor / PC Usage (CPU, RAM, GPU if supported, temperature if exposed by OS/hardware, foreground app screen time).

### C. Desktop Overlay (Signature Feature)
- Floating transparent widgets + roaming 2D character directly over the user's desktop and active window edges.
- Drag & resize widgets, toggle visibility per widget, adjust opacity, pin Always-on-Top or Send-to-Desktop-Layer.
- Click-through toggle (ignore mouse outside interactive pet/widgets).
- Smart Pause for fullscreen games/videos.
- Save/restore Desktop Layout presets.

---

## 3. Character Design Anchor (Reference Sheets)

- **Reference Folder:** `character design sheets/inori yuzuriha/`
  - `Chibi_character_flat_2D_illustra…_ac613125.png` (Front flat render)
  - `Chibi_character_turnaround_sheet…_365ce8e3.png` (Front, 3/4, Side, Back-3/4, Back)
  - `Chibi_character_expression_sheet_ce2c7967.png` (12 facial expressions)
  - `Chibi_character_pose_sheet_a44becf4.png` (12 full-body poses)
- **Visual Identity & Color Palette:**
  - Hair: Soft Sakura Pink (`#F4B6C9`) with twin low pigtails and crimson hairpin (`#C93B3B`).
  - Eyes: Warm Crimson/Amber (`#B9372E` → `#F49C45` gradient).
  - Outfit: Flowing coral-orange (`#E85B35`) & sunset gold (`#F7A833`) layered ribbons with charcoal-black thigh-high boots/stockings (`#2B2D35`) and pearl-white ribbons (`#FAF7F8`).
- **Existing Assets Covered (from sheets):**
  - **12 Expressions**: Neutral, Happy smile, Excited laugh, Crying, Angry, Sleepy/unimpressed, Shocked, Worried, Shy tilt, Blushing, Pouting, Content closed-eyes smile.
  - **12 Poses**: Standing idle, Stretching/yawning, Sitting cross-legged, Sleeping on pillow, Walking, Running, Jumping happy, Waving hello, Pointing/presenting, Celebrating, Peeking from vertical edge, Sitting on ledge/window edge.
- **Additional Animations Needed (to reach ~20):**
  `climbing_window_edge`, `falling`, `landing`, `dragged_by_cursor`, `headpat_reaction`, `focus_studying/reading`, `eating_snack`, `holding_umbrella/weather_react`.

> **IP / Distribution Note (Product Builder):** Keep the character system 100% modular/pack-based. Using a fan-art character like Inori Yuzuriha is great for personal prototyping and design exploration, while a future public release should ship with original mascot character packs (with optional user-imported packs).

---

## 4. A Day with MoeLife
- **08:00** — Starts with Windows; character greets user; Clock, Weather & today's schedule appear.
- **08:15** — Plan day in To-do List & check Calendar.
- **09:00** — Start Pomodoro; compact timer floats on Desktop; character switches to Focus pose.
- **10:00** — Break reminder; quick music or playful interaction.
- **14:00** — Continue tasks, capture quick Notes, monitor PC usage.
- **22:00** — Review completed tasks & focus time, swap outfit/room decor, upload a photo/video moment to **Diary**.

---

## 5. MVP Scoping (For Design & First Build)
- **Design First (Current Phase):** Generate unified UI concept images → Build Figma Design System → Design `Home`, `Desktop Overlay`, `Character`, `Room`, `Widgets`, `Diary`, `Collection`, `Settings`, `Custom Cursors`.
- **v0.1 Engineering Scope (After Design Sign-off):** Frameless Dashboard (`Home`, `Todo`, `Notes`, `Pomodoro`, `Clock/Weather`, `Settings`), basic Desktop Overlay (pet idle/walk/drag/edge-sit + Pomodoro/Clock float), local SQLite storage, custom cursor toggle.
- **v1.0+ Expansion:** Full Room editor, Diary media gallery, Resource Monitor sensors, Active Game logo detection, Music API integration, Theme packs & community Workshop.
