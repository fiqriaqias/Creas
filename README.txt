Creas v1.0.2
Publisher: creaqias
Platform: Windows 10 / Windows 11 (64-bit)

Live word-level desktop lyrics overlay for Spotify with 16 visual styles,
album-cover color matching, auto-saved settings, and system tray favorites.

WHAT'S NEW IN v1.0.2
- Redesigned Record and Spider Lily (formerly Magnetic Rose) particle-morph
  styles with crisp dot-matrix lettering, organic dot sizes, and soft glow.
- Borderless extended title bar on Windows with transparent Minimize,
  Maximize/Restore, and Close controls at the top-right corner.
- Updated custom white coffee icon for Buy me a coffee support links.

REQUIREMENTS
- Windows 10 or Windows 11 (64-bit)
- Microsoft Edge WebView2 Runtime (pre-installed on Windows 11 and most
  Windows 10 PCs; the NSIS setup installer checks and installs it if needed)
- Spotify Desktop app (detected via Windows System Media Transport Controls)
- Internet connection to fetch synchronized lyrics from LRCLIB

INSTALLATION OPTIONS
1. Creas_1.0.2_x64-setup.exe (Recommended)
   Per-user installer (no Administrator prompt required). Creates Start Menu
   shortcuts and an uninstaller in Windows Settings.
2. Creas_1.0.2_x64_en-US.msi
   Standard Windows Installer package.
3. Creas_1.0.2_x64-portable.zip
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
- Lyrics Source: Lyrics are fetched from LRCLIB based on the active Spotify
  track title, artist, and duration. Coverage depends on third-party data.
- Support Project (Buy me a coffee): https://sociabuzz.com/fiqriaqias/tribe
