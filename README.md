<div align="center">

<img src="assets/creas-mascot.svg" alt="Creas mascot" width="88" />

# Creas

**Live word-level desktop lyrics overlay for Spotify on Windows.**

Every word lights up on your screen the moment it is sung — inside a transparent, click-through layer that never interrupts your work.

<p>
  <a href="https://github.com/fiqriaqias/Creas/releases/latest">
    <img src="https://img.shields.io/badge/version-v1.0.2-38bdf8?style=flat-square" alt="Version v1.0.2" />
  </a>
  <img src="https://img.shields.io/badge/platform-Windows%2010%2F11%20x64-0284c7?style=flat-square&logo=windows11&logoColor=white" alt="Windows 10/11 x64" />
  <img src="https://img.shields.io/badge/player-Spotify-1DB954?style=flat-square&logo=spotify&logoColor=white" alt="Spotify" />
  <img src="https://img.shields.io/badge/publisher-creaqias-0f172a?style=flat-square" alt="Publisher creaqias" />
  <a href="https://github.com/fiqriaqias/Creas/releases">
    <img src="https://img.shields.io/github/downloads/fiqriaqias/Creas/total?style=flat-square&color=0ea5e9&label=downloads" alt="Downloads" />
  </a>
  <a href="https://sociabuzz.com/fiqriaqias/tribe">
    <img src="https://img.shields.io/badge/support-Buy%20me%20a%20coffee-ffb84d?style=flat-square&logo=buymeacoffee&logoColor=0f172a" alt="Buy me a coffee" />
  </a>
</p>

<p>
  <a href="https://github.com/fiqriaqias/Creas/releases/latest"><strong>⬇ Download Latest Release</strong></a>
  &nbsp;·&nbsp;
  <a href="#-16-visual-styles">Visual Styles</a>
  &nbsp;·&nbsp;
  <a href="#-installation">Installation</a>
  &nbsp;·&nbsp;
  <a href="#-quick-start">Quick Start</a>
  &nbsp;·&nbsp;
  <a href="https://sociabuzz.com/fiqriaqias/tribe"><strong>☕ Buy me a coffee</strong></a>
</p>

</div>

---

## ✨ Highlights

- **Real-time click-through overlay** — Lyrics stay floating above your desktop while every click passes straight through to the apps underneath. Toggle click-through anytime with **`Ctrl + Alt + T`** or from the system tray.
- **16 expressive visual styles** — Preview every style on the built-in demo track before picking your favorite, even with no music playing.
- **Album-cover color matching** — Pull colors automatically from the active Spotify cover, or fine-tune lyric, highlight, and secondary colors by hand.
- **Typography & scale control** — Choose from 7 font presets and resize smoothly from `25%` to `180%`.
- **System tray favorites & auto-save** — Pin your favorite styles (`★`) to the tray menu to switch mid-song, with every preference saved automatically.
- **Single-instance & display hot-plug ready** — Re-launching Creas brings Settings forward instead of spawning duplicates, and plugging/unplugging monitors repositions the overlay automatically.
- **Lightweight & private** — Closing Settings keeps only the overlay/tray running to save memory. No ads, no tracking, no analytics.

---

## 🆕 What's New in v1.0.2

- **Redesigned `Record` & `Spider Lily` particle-morph styles** — Powered by a new spring-physics dot-matrix engine inspired by `beUI` `ParticleMorph` with centered supersampled typography, curved arrival trajectories, pointer scatter, organic dot-size variation, and multi-tier soft glow on morphing petals. *Magnetic Rose* is now **Spider Lily**.
- **Borderless extended title bar (Windows)** — Removes the standard OS title bar while extending the glassmorphism header to the top edge, retaining native Windows shadow, drag/double-click maximize, and transparent Minimize, Maximize/Restore, and Close controls at the top-right corner.
- **Custom white coffee icon** — Replaces the default cup icon across both the desktop app and GitHub Pages with the new hand-drawn white transparent coffee emblem.
- **Updated GitHub Pages bundle** — Ships the new `Spider Lily` and `Record` live canvas renderers directly in the web preview alongside the interactive 3D Creas mascot intro splash.

---

## 🎨 16 Visual Styles

| Category | Styles |
| --- | --- |
| **3D & Kinetic** | **Ship** (words land on a drifting 3D wall) · **Fisheye** (minimalist barrel-warped 3-word stack) · **Wall** (rising full-song wall, letter-by-letter pop) · **Silk** (lens-focus reveal with soft trailing line) |
| **Visual & Icons** | **Visual** (centered stack with word icons) · **Fisheye Visual** (fisheye + icons) · **Butter** (gliding phrases with passing light & icons) · **Slot Machine** (3-word reels beside shifting icons) |
| **Code & UI** | **Codestyle** (minimalist floating code with blinking red cursor) · **Codestyle Visual** (codestyle + icons) · **Native Design** (message-thread bubbles) |
| **Geometry & Lines** | **Branches** (self-drawing line lighting word nodes) · **Web** (spider-web strand per word) · **Constellation** (star-by-star traced lyrics) |
| **Interactive Particles** | **Record** (spinning LP grooves of dots with diagonal sheen that morph into crisp words & part around your cursor) · **Spider Lily** (swaying 2.5D *Lycoris radiata* with ruffled recurved petals & radiating stamens that morph into glowing words) |

---

## 📥 Installation

Grab the latest build from **[GitHub Releases](https://github.com/fiqriaqias/Creas/releases/latest)**:

| Package | Size | Recommended for |
| --- | ---: | --- |
| **`Creas_1.0.2_x64-setup.exe`** | `2.55 MB` | **Most users** — per-user installer (no Administrator prompt), Start Menu shortcut, uninstaller, and automatic WebView2 check |
| **`Creas_1.0.2_x64_en-US.msi`** | `3.48 MB` | Standard Windows Installer deployment |
| **`Creas_1.0.2_x64-portable.zip`** | `3.17 MB` | Trying without installing — extract and run `creas.exe` directly |

> [!NOTE]
> **Windows SmartScreen warning:** Because v1.0.2 is not yet code-signed, Windows may show *"Windows protected your PC"*. Click **More info → Run anyway**. You can verify file integrity below using `SHA256SUMS.txt`.

<details>
<summary><strong>🔐 Verify SHA-256 Checksums (v1.0.2)</strong></summary>

<br />

```text
275c62169a126e4ed2df5b385f01b16cf444f9579314b80f707b803a46574fbf  Creas_1.0.2_x64-setup.exe
490d846c4afa1f031f73791a71444c19bf4586bfc10e9958c154c97d46730a7b  Creas_1.0.2_x64_en-US.msi
3a6dc227baa32ac44de8f98abc8714913e129de52b35aac0499a0cab628f8b72  Creas_1.0.2_x64-portable.zip
```

Verify in PowerShell:

```powershell
Get-FileHash .\Creas_1.0.2_x64-setup.exe -Algorithm SHA256
```

</details>

---

## 🚀 Quick Start

1. Open **Spotify Desktop** and start playing any song.
2. Launch **Creas**.
3. Pick a style in the **Settings** window (or turn on **Demo Mode** to preview styles offline).
4. Close the Settings window anytime — Creas keeps running quietly in the **system tray**.
5. **Right-click the tray icon** to toggle the overlay, toggle click-through (**`Ctrl + Alt + T`**), reset/unlock the overlay, switch pinned favorite styles, reopen Settings, or **Quit**.

### Troubleshooting Sync & Missing Lyrics
- Click the **Spotify status dot** in the top bar of Creas to check whether Spotify is detected, what track is playing, and whether word-level, synced, or plain fallback lyrics were found.
- Shift lyric timing earlier or later in `0.1s` steps inside the same panel. Offsets reset on the next track unless **Custom Sync Enabled** is turned on.

---

## ⚙️ Requirements

- **OS:** Windows 10 or Windows 11 (64-bit)
- **Runtime:** Microsoft Edge WebView2 Runtime *(pre-installed on Windows 11 and most Windows 10 PCs; checked automatically by the setup installer)*
- **Player:** Spotify Desktop app *(via Windows System Media Transport Controls)*
- **Network:** Internet connection to retrieve synchronized lyrics from [LRCLIB](https://lrclib.net/)

---

## 🔒 Privacy & Settings

- **Zero tracking:** No telemetry, ads, or analytics are collected.
- **Minimal requests:** Only the active track title, artist, and duration are sent to LRCLIB to fetch lyrics. Coverage depends on third-party lyric availability.
- **Local config:** Preferences are stored locally at `%LOCALAPPDATA%\creas\settings.json`.

---

## ☕ Support the Project

Creas is free and ad-free. If it makes your listening sessions better, consider supporting future lyric styles and updates via **[Buy me a coffee (SociaBuzz)](https://sociabuzz.com/fiqriaqias/tribe)**.

---

<div align="center">

Made by **creaqias** · Copyright © 2026 creaqias

</div>
