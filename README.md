# Duck.ai Zen Mode

A lightweight userscript to declutter the Duck.ai interface by hiding non-essential UI elements, advertisements, and popups.

## ✨ Features

- **Native Toggle:** Adds a "Zen Mode" switch directly into the Duck.ai **Appearance** settings.
- **Clean Interface:** Hides distracting buttons, popups, and advertisements.
- **Menu Cleanup:** Automatically removes "DuckDuckGo Subscription" and "Feedback" entries from the menu.
- **Persistent:** Remembers your preference across browser restarts.

## 🚀 Installation

1. Install a userscript manager like **Tampermonkey** or **Violentmonkey**.
2. Download and install the `duckai-zen-mode.user.js` file.

## 🛠 Usage

1. Open **Settings** $\rightarrow$ **Appearance** on Duck.ai.
2. Toggle **Zen Mode** to `On`.
3. Refresh the page if changes don't appear immediately.

## ⚠️ Limitations

Because this script targets specific page structures and generated class names, a Duck.ai site update may occasionally break some hiding rules. If elements reappear, please check for a script update.

## 🔒 Privacy

- **Local Storage:** Only stores the `on/off` state in your browser's `localStorage`.
- **Zero Data Collection:** The script runs entirely locally. It does not read chat content or send any data to external servers.
