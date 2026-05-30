# ⌨️ Keyboard Navigation Demo

A fully accessible React UI featuring custom keyboard navigation for a multi-level dropdown menu and grid — built without any external accessibility libraries.

## 🚀 Live Demo

> Clone the repo and run locally (see below)

## ✨ Features

- **Multi-level dropdown menus** — File and Edit menus with full keyboard support
- **5×4 navigable grid** — arrow key navigation between cells
- **ARIA live regions** — screen reader announcements on open/close/select
- **Dark mode** — automatic via `prefers-color-scheme`
- **Smooth animations** — slide-down/up on open and close
- **Zero external accessibility libraries** — all logic implemented manually

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Tab` | Focus the menubar |
| `↓` / `Enter` / `Space` | Open focused menu |
| `↑` `↓` | Navigate menu items |
| `Enter` | Select item |
| `Escape` | Close menu |
| `←` `→` | Switch between menus |
| `↑` `↓` `←` `→` | Navigate grid cells |
| `Home` / `End` | Jump to first/last cell in row |

## 🛠️ Tech Stack

- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- Plain CSS (no UI libraries)
- WAI-ARIA authoring guidelines

## 📦 Getting Started

```bash
# Clone the repo
git clone https://github.com/shabising/keyboard-demo.git
cd keyboard-demo

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
src/
├── components/
│   ├── DropdownMenu.jsx   # Menu with open/close animation
│   ├── MenuItem.jsx       # Individual menu item with focus management
│   └── NavGrid.jsx        # Arrow-key navigable grid
├── hooks/
│   └── useMenuKeyboard.js # Reusable keyboard handler hook
├── App.jsx
├── App.css
└── index.css
```

## ♿ Accessibility

- `role="menubar"`, `role="menu"`, `role="menuitem"` — WAI-ARIA menu pattern
- `role="grid"`, `role="gridcell"` — WAI-ARIA grid pattern
- `aria-expanded`, `aria-haspopup`, `aria-selected` — live state attributes
- `aria-live="polite"` — announces UI changes to screen readers
- Roving `tabIndex` — only the active element holds `tabIndex="0"`
- Visible focus indicators on all interactive elements

## 📚 Learning Objectives

This project was built as a hands-on exercise to master:

1. Custom keyboard navigation patterns (arrow keys, roving tabindex)
2. ARIA live regions and semantic markup for screen readers
3. Accessible focus management in complex interactive components

## 📄 License

MIT