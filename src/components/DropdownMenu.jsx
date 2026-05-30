import { useState, useRef, useEffect } from "react";
import MenuItem from "./MenuItem";
import { useMenuKeyboard } from "../hooks/useMenuKeyboard";

export default function DropdownMenu({ label, items, announce }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const buttonRef = useRef(null);

  function closeMenu() {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
      setFocusedIndex(-1);
    }, 150);
  }

  const handleKey = useMenuKeyboard({
    isOpen, setIsOpen: (val) => { if (!val) closeMenu(); else setIsOpen(true); },
    setFocusedIndex, itemCount: items.length
  });

  useEffect(() => {
    if (isOpen) announce(`${label} menu açıldı`);
    else if (focusedIndex === -1) announce(`${label} menu bağlandı`);
  }, [isOpen, announce, label, focusedIndex]);

  function handleSelect(item) {
    announce(`${item.label} seçildi`);
    closeMenu();
    buttonRef.current?.focus();
  }

  return (
    <div className="dropdown-wrapper">
      <button
        ref={buttonRef}
        className={`menu-trigger ${isOpen ? "open" : ""}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => {
          if (isOpen) closeMenu();
          else { setIsOpen(true); setFocusedIndex(0); }
        }}
        onKeyDown={handleKey}
      >
        {label} <span aria-hidden="true">{isOpen ? "▲" : "▼"}</span>
      </button>

      {(isOpen || isClosing) && (
        <div
          role="menu"
          aria-label={`${label} menu`}
          className={`dropdown ${isClosing ? "closing" : ""}`}
        >
          {items.map((item, i) => (
            <MenuItem
              key={item.label}
              {...item}
              isFocused={focusedIndex === i}
              onSelect={() => handleSelect(item)}
            />
          ))}
        </div>
      )}
    </div>
  );
}