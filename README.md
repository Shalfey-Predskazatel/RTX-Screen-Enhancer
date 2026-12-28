<img src="assets/icon.png" width="76" alt="RTX Screen Enhancer">

# RTX Screen Enhancer

**English** · [Русский](README.ru.md) · [0.11.2](CHANGELOG.md) · [Boosty](https://boosty.to/shalfey_predskazatel) · [More projects](https://github.com/Shalfey-Predskazatel?tab=repositories) · [Threads](https://www.threads.com/@shalfey_predskazatel)

Enhance a display or application window in real time and export processed photos and videos.

**Windows 10 / 11 x64** &nbsp; [Setup EXE](https://github.com/Shalfey-Predskazatel/RTX-Screen-Enhancer/releases/download/v0.11.2/RTX-Screen-Enhancer-0.11.2-Setup-win-x64.exe) · [Portable ZIP](https://github.com/Shalfey-Predskazatel/RTX-Screen-Enhancer/releases/download/v0.11.2/RTX-Screen-Enhancer-0.11.2-Portable-win-x64.zip) · [SHA-256](SHA256SUMS.txt)

For animation, start with automatic duplicate detection, medium quality and a 60 FPS target. On a 180 Hz display, try 90 FPS if the GPU can sustain it.

Enable telemetry during frame generation and select FPS in the frame breakdown. The graph shows the last 10 seconds of output excluding held frames. Each bar shows the lowest sampled rate in half a second. Individual frames may still look alike.

Switch between percentages and FPS without losing your choice after restart. The graph clears when you hide telemetry.

![RTX Screen Enhancer](assets/screen-en.webp)

Select a window or monitor and press **Shift + Alt + S** to start or stop. Use the compact panel and tray controls for quick adjustments. Streamer mode provides a separate output for OBS. Export photos or videos individually or in a queue with shared presets or per-file settings. Pause video exports and resume later.

Click **EN** in the top bar to switch to English. Click **RU** to return to Russian. Your choice applies to the main window, compact panel and tray menu.

## Updates

Use the up arrow in the top bar to check for updates. The app also checks GitHub at startup and marks new stable releases with a dot. Choose Update to download and verify the installer. Keep the update panel open for an automatic restart, or close it to install later. Stop live processing and finish or pause your export before restarting. Your preferences stay in place. If you use the portable ZIP, keep RTX-Portable.json in the app folder.

## Installation

Run Setup or extract the entire ZIP to a writable folder and open **RTX Screen Enhancer.exe**. Application runtimes are included. RTX effects require a compatible NVIDIA GPU and driver. For HDR display output, enable HDR in Windows on a compatible display.

| Light theme | Setup |
|---|---|
| ![Light theme](assets/screen-light-en.webp) | ![Setup](assets/setup-screen-en.webp) |

## Build from source

Use PowerShell 7 in a Visual Studio C++ x64 developer environment with Rust MSVC and Node.js 24. To package the app, add `-RuntimeRoot` pointing to an extracted portable copy of this application.

```powershell
Set-Location Source/Rust
./Build-Release.ps1
```

The [native bridges](Source/Native/) require the corresponding NVIDIA SDKs. See [third-party notices](THIRD-PARTY.md). · [MIT](LICENSE)

[Shalfey-Predskazatel](https://boosty.to/shalfey_predskazatel)
