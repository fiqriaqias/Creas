Creas v1.0.3
Publisher: creaqias
Platform: Windows 10 / Windows 11 (64-bit)

Live desktop lyrics overlay for Spotify (word-by-word when available) with
14 visual styles, per-style Icons toggles for Fisheye and Codestyle,
album-cover color matching, auto-saved settings, and system tray favorites.

WHAT'S NEW IN v1.0.3
- Windows 11 native Fluent x navy glassmorphism UI (Mica backdrop with solid
  Windows 10 fallback, Acrylic popovers/dropdowns, Fluent icons, 48px
  borderless title bar, and 16:9 preview + 2x2 settings bento layout).
- Merged Fisheye Visual into Fisheye and Codestyle Visual into Codestyle with
  contextual Icons toggles. Existing settings.json files and System Tray pins
  migrate automatically on launch.
- Compact style cards with static SVG thumbnails, Acrylic hover/focus
  descriptions, active checkmark icon, hover/focus star pins, title-only
  preview badge, auto-dismissing pointer hint, Utility info tooltip, and a
  header Buy me a coffee icon button.
- American English copy (Colors, centered) and WCAG AA >= 4.5:1 muted text
  contrast.
- Fixed preview canvas clipping and Demo Track phase sync between the preview
  and overlay windows.
- Simplified GitHub Pages website using the real Windows desktop preview with
  a live visitor-synced taskbar clock and 14 canonical styles.

REQUIREMENTS
- Windows 10 or Windows 11 (64-bit)
- Microsoft Edge WebView2 Runtime (pre-installed on Windows 11 and most
  Windows 10 PCs; the NSIS setup installer checks and installs it if needed)
- Spotify Desktop app (detected via Windows System Media Transport Controls)
- Internet connection to fetch synchronized lyrics from LRCLIB

INSTALLATION OPTIONS
1. Creas_1.0.3_x64-setup.exe (Recommended)
   Per-user installer (no Administrator prompt required). Creates Start Menu
   shortcuts and an uninstaller in Windows Settings.
2. Creas_1.0.3_x64_en-US.msi
   Standard Windows Installer package.
3. Creas_1.0.3_x64-portable.zip
   Extract and run creas.exe directly without installing.

NOTES
- Windows SmartScreen: Because this release is unsigned, Windows may show
  "Windows protected your PC". Click "More info" -> "Run anyway".
  You can verify file integrity against SHA256SUMS.txt.
- System Tray: Closing the Settings window keeps Creas running in the system
  tray. Right-click the Creas tray icon to toggle the overlay, switch between
  pinned favorite styles, open Settings, or Quit.
- Shortcut Escape Hatch: Press Ctrl+Alt+T anytime to toggle click-through.
- Settings Location: %LOCALAPPDATA%\creas\settings.json
- Lyrics Source: Lyrics are fetched from LRCLIB using track title, artist, and
  duration. Word-by-word timing is used when available; otherwise Creas falls
  back to estimated timing for line-synced or plain lyrics.
- Support Project (Buy me a coffee): https://sociabuzz.com/fiqriaqias/tribe
