import { useState } from "react";
import DropdownMenu from "./components/DropdownMenu";
import NavGrid from "./components/NavGrid";
import "./App.css";

const FILE_ITEMS = [
  { label: "Yeni fayl",  icon: "📄", shortcut: "Ctrl+N" },
  { label: "Aç…",        icon: "📂", shortcut: "Ctrl+O" },
  { label: "Saxla",      icon: "💾", shortcut: "Ctrl+S" },
  { label: "İxrac et",   icon: "📤" },
];

const EDIT_ITEMS = [
  { label: "Geri al",    icon: "↩", shortcut: "Ctrl+Z" },
  { label: "Yenidən",    icon: "↪", shortcut: "Ctrl+Y" },
  { label: "Kəs",        icon: "✂️", shortcut: "Ctrl+X" },
  { label: "Kopyala",    icon: "📋", shortcut: "Ctrl+C" },
];

export default function App() {
  const [liveMsg, setLiveMsg] = useState("");

  return (
    <div className="app">
      {/* ARIA live region — ekran oxuyucuları üçün */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {liveMsg}
      </div>

      <h1>Keyboard Navigation Demo</h1>

      <section aria-label="Dropdown menular">
        <h2>Dropdown Menular</h2>
        <p className="hint">Tab → fokus · ↑↓ → gəz · Enter → seç · Esc → qapat</p>
        <div className="menubar" role="menubar" aria-label="Əsas naviqasiya">
          <DropdownMenu label="Fayl"   items={FILE_ITEMS} announce={setLiveMsg} />
          <DropdownMenu label="Redakt" items={EDIT_ITEMS} announce={setLiveMsg} />
        </div>
      </section>

      <section aria-label="Grid naviqasiya">
        <h2>Grid Naviqasiya</h2>
        <p className="hint">Tab → grid-ə fokus · ↑↓←→ → hüceyrələr · Enter → seç</p>
        <NavGrid rows={4} cols={5} announce={setLiveMsg} />
      </section>

      <div className="status-bar" aria-live="off">
        <strong>Son:</strong> {liveMsg || "—"}
      </div>
    </div>
  );
}