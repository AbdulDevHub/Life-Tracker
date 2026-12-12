# 📊 Life Tracker: Habit, Water and Workout Tracker Chrome Extension

<img src=".github/readme-header.webp" alt="Life Tracker: habits, water and workouts in one Chrome extension" width="100%">

[<picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/download-extension.svg?variant=secondary&amp;split=true&amp;mode=dark&amp;logo=googlechrome"><img src="https://shieldcn.dev/badge/download-extension.svg?variant=secondary&amp;split=true&amp;mode=light&amp;logo=googlechrome" alt="Download"></picture>](https://github.com/AbdulDevHub/Life-Tracker/releases/latest)
[<picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/github/AbdulDevHub/Life-Tracker/release.svg?variant=secondary&amp;split=true&amp;mode=dark&amp;logo=ri:LuTag"><img src="https://shieldcn.dev/github/AbdulDevHub/Life-Tracker/release.svg?variant=secondary&amp;split=true&amp;mode=light&amp;logo=ri:LuTag" alt="Latest Release"></picture>](https://github.com/AbdulDevHub/Life-Tracker/releases/latest)
[<picture><source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/license-CC%20BY--NC%204.0.svg?variant=secondary&amp;split=true&amp;mode=dark&amp;logo=ri:LuScale"><img src="https://shieldcn.dev/badge/license-CC%20BY--NC%204.0.svg?variant=secondary&amp;split=true&amp;mode=light&amp;logo=ri:LuScale" alt="License: CC BY-NC 4.0"></picture>](LICENSE.md)

---

## 🧭 Project Overview

Habit apps, water apps and workout apps usually live on your phone, so they get ignored while you work at a computer. Life Tracker puts all three one click away in the Chrome toolbar, each on its own tab so no screen gets cluttered.

It started as two separate extensions: Hydration Hero (a water tracker) and a habit tracker from the Chrome Web Store. Version 2 rebuilds the habit tracker in the same codebase with a wide, landscape popup, gives all three tabs one shared design, and adds an exercise log whose muscle map shows at a glance which muscles you have trained and which you have skipped. Data is saved on your device only, and a backup file lets you move it between browsers.

> Formerly **Hydration Hero**. Version 2 merges the water tracker with a habit tracker and adds workout tracking.

**Contents** | <a href="#-features"><kbd>✨ Features</kbd></a> <a href="#-screenshots"><kbd>📸 Screenshots</kbd></a> <a href="#-installation"><kbd>📦 Install</kbd></a> <a href="#-privacy"><kbd>🔒 Privacy</kbd></a> <a href="#-development"><kbd>🚀 Development</kbd></a> <a href="#-project-structure"><kbd>📁 Structure</kbd></a>

---

## ✨ Features

### Habits

- A landscape month grid (habits × days) for checking off daily habits, with emoji names and a colour per habit; future days can be ticked ahead too
- Month, week and today completion rings, plus an active-streaks panel
- Current and best streaks, plus streak badges at 7, 21, 30, 66 and 100 days (with confetti); badges count your whole history and show on the active-streaks panel
- Habit lists are kept per month, so past months keep the habits you had then
- A compact two-column editor to rename, recolour, reorder or remove a habit and see its badges
- A cyan toolbar badge shows how many habits are left today
- Optional reminders at 8 PM or every hour, only while something is still unchecked

### Water

- Animated progress tank toward a daily goal (250 ml to 10 L)
- One-tap glass sizes (150 to 750 ml) or any custom amount
- Today's log with undo, and a 7-day history chart against your goal
- The day resets at 3 AM, so late-night glasses count for the evening before
- Optional reminders every 1 or 2 hours between 8 AM and 10 PM

### Exercise

- Log exercises with sets, reps and weight (kg or lb)
- Front and back male muscle map as a heat map (today or all time): the most trained muscles glow brightest and the least trained fade out, so gaps stand out
- 60+ built-in exercises that fill in their muscle groups automatically; your own exercises are remembered
- Click a muscle to filter your history, and re-log a past exercise in one click
- A Favourites / History / Stats switch beside the log form keeps it compact
- Stats: active days, sets and weight lifted per week, month or year, with a sets chart and your top exercises; step back through past periods
- Reset today clears the day's log in two clicks
- Star your weekly exercises as favourites and log each one in one click, with your latest sets, reps and weight

### General

- Dark and light themes (in Settings), and one design shared by all three tabs
- Open in a full browser tab for a bigger view
- Export all data to a JSON backup file, and import it again (merge or replace)

---

## 📸 Screenshots

<img src="docs/screenshot.png" alt="Life Tracker Chrome extension showing the Habits, Water and Exercise tabs with a muscle map" width="100%">

---

## 📦 Installation

Life Tracker is not on the Chrome Web Store yet. Download `life-tracker-extension.zip` from the [latest release](https://github.com/AbdulDevHub/Life-Tracker/releases/latest) and unzip it, or build it from source:

```bash
git clone https://github.com/AbdulDevHub/Life-Tracker.git
cd Life-Tracker
pnpm install
pnpm build
```

1. Open `chrome://extensions` and switch on **Developer mode** (top right).
2. Click **Load unpacked** and pick the unzipped folder (or the `build` folder if you built it).
3. Pin Life Tracker to the toolbar.

To update a source build later, pull the latest code, run `pnpm build` again, and click the reload icon on the extension card. Your data is kept.

---

## 🔒 Privacy

- Everything is stored in `chrome.storage.local` on your device. Nothing is sent anywhere.
- Permissions: `storage` and `unlimitedStorage` (your data), `alarms` and `notifications` (reminders and the badge). It does not read the pages you visit.

---

## 🚀 Development

```bash
pnpm dev      # app in a normal browser tab at localhost:5173 (uses localStorage)
pnpm test     # unit tests (import, streaks, badges, favourites, exercise stats)
pnpm lint     # ESLint
pnpm build    # production extension in build/
```

Open `http://localhost:5173/?demo=1&tab=exercise` to load sample data. You can add `&theme=light` or `&view=tab`.

### Tech Stack

Built with React 18, Vite 5, Tailwind CSS 3, React Icons (Lucide), canvas-confetti and the Manrope font. Chrome Manifest V3. Developed with [Claude Code](https://claude.com/claude-code).

---

## 📁 Project Structure

```
public/
  manifest.json        Manifest V3
  background.js        Service worker: toolbar badge and reminders
  icons/               Logo (logo.svg is the master)
src/
  App.jsx              Header, tab bar, settings
  components/          Shared UI kit, settings sheet, logo
  features/habits/     Habit grid, editor, streak logic
  features/water/      Water tank, glass sizes, history
  features/exercise/   Log form, body map SVG, catalogue, favourites, stats
  lib/                 Storage, dates, import/export, demo data
docs/                  Screenshot and social preview
```

---

## 📄 License

[CC BY-NC 4.0](LICENSE.md): free to use and adapt for non-commercial purposes, with credit.
