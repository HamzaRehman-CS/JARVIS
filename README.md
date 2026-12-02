<div align="center">

<img src="docs/art/jarvis-orb.gif" width="160" alt="JARVIS Crimson Edition">

<h1>JARVIS</h1>

<p>A voice-first Crimson HUD desktop assistant that sees your screen, draws answers, clicks through tasks, and works from your own notes.</p>

<p>Built and customized by <strong>Hamza Rehman</strong> (<a href="https://github.com/HamzaRehman-CS/JARVIS">HamzaRehman-CS/JARVIS</a>).</p>

<p>
  <a href="#quick-install">Quick Install</a> ·
  <a href="#why-i-built-this">About</a> ·
  <a href="#how-it-works">How It Works</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#shortcuts">Shortcuts</a> ·
  <a href="#your-api-keys-stay-yours">API Keys &amp; Privacy</a>
</p>

</div>

---

## Quick Install

Pick your system and paste the command into your terminal or Command Prompt. It downloads the latest release build (`jarvis.exe` / `Jarvis.app`), sets everything up, and launches the assistant.

Only the assistant application gets installed. **None of my personal API keys (Gemini, voice, or anything else) are shipped in this repository.** On first launch, the setup screen asks you for your own key or lets you point it to a local model like Ollama.

### macOS (and Linux)

```bash
curl -fsSL https://raw.githubusercontent.com/HamzaRehman-CS/JARVIS/main/get.sh | bash
```

Direct installer script: [get.sh](https://raw.githubusercontent.com/HamzaRehman-CS/JARVIS/main/get.sh) · Release downloads: [Latest macOS / Linux Releases](https://github.com/HamzaRehman-CS/JARVIS/releases/latest)

### Windows Desktop (Command Prompt or PowerShell)

```bat
curl.exe -fsSL https://raw.githubusercontent.com/HamzaRehman-CS/JARVIS/main/get.ps1 | powershell -NoProfile -ExecutionPolicy Bypass -Command -
```

Direct installer script: [get.ps1](https://raw.githubusercontent.com/HamzaRehman-CS/JARVIS/main/get.ps1) · Release downloads: [Latest Windows Installer (`Jarvis-windows-x64-setup.exe`)](https://github.com/HamzaRehman-CS/JARVIS/releases/latest)

---

## Why I Built This

Most desktop AI tools sit inside a browser tab. Every time you need help with an error, a form, or something open on your monitor, you end up taking screenshots, switching windows, and copying text back and forth.

I wanted an assistant that stays right on the desktop in a dark crimson HUD theme, listens when I hold a shortcut, understands what is actually on my screen, and can either walk me through a fix visually or handle the clicks itself when I allow it.

It comes with six custom looks (`Crimson`, `Sentinel`, `Spectre`, `Hamza`, `Nova`, and `Phantom`) that you can switch anytime under **Settings -> Appearance**, a system tray menu in the taskbar or menu bar, and full support for cloud models (Gemini Live, Claude, ChatGPT, OpenRouter) as well as offline models running through Ollama or LM Studio.

---

## How It Works

1. **Hold the talk keys or open the ask bar** (`Ctrl + Shift` on Windows/Linux, `Ctrl + Option` on macOS).
2. **Reads your context:** It checks the active window, captures the screen only when needed, and reads your connected notes folder (`AGENTS.md`).
3. **Talks back or draws on screen:** Replies out loud using Gemini TTS, Fish Audio, or VoiceStudio, and renders checklists, diagrams, charts, or rings directly over what you are looking at.
4. **Runs tasks safely:** File edits, shell commands, and app clicks stay off by default until you turn them on and approve risky steps.

<p align="center">
  <img src="docs/art/jarvis-shows-you-how.gif" width="49%" alt="Highlighting an item on screen">
  <img src="docs/art/jarvis-explains.gif" width="49%" alt="Drawing a visual explanation">
</p>

---

## Tech Stack

| Part | What runs it | Purpose |
| :--- | :--- | :--- |
| Desktop shell | **Rust + Tauri 2** ([`showcase/tauri/src-tauri`](showcase/tauri/src-tauri)) | Transparent HUD overlays, taskbar tray icon, global hotkeys, single-instance lock, IPC |
| Crimson HUD & settings UI | **HTML, CSS, vanilla JS** ([`showcase/jarvis`](showcase/jarvis), [`showcase/panel`](showcase/panel), [`showcase/onboarding`](showcase/onboarding)) | Companion animations, chamfered red pop-ups, settings panel, setup wizard, visual cards |
| Agent runtime | **Node.js 22+ & esbuild** ([`showcase/tauri/sidecar`](showcase/tauri/sidecar)) | Conversation memory, tool calls, background subagents, MCP server connections, safety checks |
| AI backends | **`@google/genai`**, **`@anthropic-ai/claude-agent-sdk`**, OpenAI / OpenRouter, **Ollama** ([`local.mjs`](showcase/tauri/sidecar/local.mjs)) | Gemini Live voice/screen streaming, text chat models, and local `/v1` OpenAI-compatible servers |
| Voice input (STT) | **`jarvis-voice` (Rust + ONNX Runtime + NVIDIA Parakeet TDT 0.6B v3)** / Apple Speech | Offline voice-to-text on Windows and Linux; native macOS speech recognition on Mac |
| Voice output (TTS) | **Gemini TTS**, **Fish Audio**, **VoiceStudio** | Low-latency spoken answers matched to each companion look |
| Screen & app control | **`jarvis-hands`** (Rust Win32 / UI Automation / Windows OCR on PC, Swift CoreGraphics / ScreenCaptureKit / AX on Mac) | Window inspection, clean screenshots, cursor rings, controlled typing and clicking |
| Local key storage | **Windows DPAPI** / **macOS Keychain** / **Linux Secret Service** | Encrypts your saved API keys on your own computer |

---

## Shortcuts

| Action | macOS | Windows / Linux |
| :--- | :--- | :--- |
| Hold to talk | `Ctrl + Option` | `Ctrl + Shift` |
| Ask about a screen area | `Ctrl + Command` (hold & circle) | `Ctrl + Shift + A` |
| Show / hide panel & companion | `Ctrl + Option + S` | `Ctrl + Shift + S` |
| Show reminders list | `Ctrl + Option + L` | `Ctrl + Shift + L` |

You can change any shortcut in **Settings -> Shortcuts**.

---

## Second Brain (Optional Notes Memory)

Point Jarvis at a folder of Markdown notes to give it persistent context across conversations:

```text
your-notes/
├── AGENTS.md
├── _context/
│   └── index.md
├── _raw/
├── _research/
├── projects/
│   └── index.md
└── .agents/
```

Every session starts by reading `AGENTS.md`, while `_raw/` stays strictly read-only.

---

## Your API Keys Stay Yours

- **Zero keys in this repo:** No Gemini keys, Fish Audio keys, OpenAI tokens, or personal `settings.json` files exist anywhere here.
- **Encrypted locally:** Any key you add during onboarding or in Settings is stored in your OS keystore (DPAPI on Windows, Keychain on macOS, Secret Service on Linux).
- **Starter templates only:** Example config files live in [docs/settings.classic.example.json](docs/settings.classic.example.json) and [docs/settings.live.example.json](docs/settings.live.example.json).
- **No tracking:** No telemetry or analytics leave your computer ([PRIVACY.md](PRIVACY.md)).

Default safety settings leave system control off until you explicitly enable it:

```jsonc
{
  "allowActions": false,
  "skipAllow": false,
  "rawReadOnly": true,
  "telemetry": false
}
```

---

## Build From Source

If you prefer compiling from source instead of using the one-line installer:

```bash
git clone https://github.com/HamzaRehman-CS/JARVIS.git
cd JARVIS/showcase/tauri
cd sidecar && npm ci && npm test && cd ..
./build.sh
```

Requirements: **Rust**, **Node.js 22+**, and the [Tauri v2 prerequisites](https://v2.tauri.app/start/prerequisites/). On Windows, run `./build.sh` inside **Git Bash** (included with Git for Windows).

---

## Uninstall

- **Windows:** Open **Installed apps -> Jarvis -> Uninstall** (and remove `%USERPROFILE%\Jarvis` if you want to delete local chats and memory).
- **macOS:** Quit Jarvis from the menu bar, move `/Applications/Jarvis.app` to Trash, and optionally remove `~/Jarvis`.
- **Linux:** Delete `~/Applications/Jarvis.AppImage`, `~/.local/share/applications/jarvis.desktop`, and optionally `~/Jarvis`.

---

## License

Licensed under [AGPL-3.0](LICENSE). Open-source dependencies are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Security issues can be reported privately via [GitHub Security Advisories](https://github.com/HamzaRehman-CS/JARVIS/security/advisories/new).
