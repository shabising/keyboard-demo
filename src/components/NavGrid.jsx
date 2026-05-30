import { useState, useRef } from "react";

export default function NavGrid({ rows = 4, cols = 5, announce }) {
  const [activeCell, setActiveCell] = useState(null);
  const [focusedCell, setFocusedCell] = useState([0, 0]);
  const cellRefs = useRef({});

  function focusCell(r, c) {
    setFocusedCell([r, c]);
    cellRefs.current[`${r}-${c}`]?.focus();
    announce(`Sətir ${r + 1}, Sütun ${c + 1}`);
  }

  function handleKeyDown(e, r, c) {
    const moves = {
      ArrowUp:    [r - 1, c],
      ArrowDown:  [r + 1, c],
      ArrowLeft:  [r, c - 1],
      ArrowRight: [r, c + 1],
      Home:       [r, 0],
      End:        [r, cols - 1],
    };

    if (moves[e.key]) {
      e.preventDefault();
      const [nr, nc] = moves[e.key];
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) focusCell(nr, nc);
    }

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveCell(`${r}-${c}`);
      announce(`Hüceyrə ${r * cols + c + 1} seçildi`);
    }
  }

  return (
    <div
      role="grid"
      aria-label="Seçim grid-i"
      aria-rowcount={rows}
      aria-colcount={cols}
      className="grid"
    >
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} role="row" className="grid-row">
          {Array.from({ length: cols }, (_, c) => (
            <div
              key={c}
              ref={el => cellRefs.current[`${r}-${c}`] = el}
              role="gridcell"
              tabIndex={focusedCell[0] === r && focusedCell[1] === c ? 0 : -1}
              aria-selected={activeCell === `${r}-${c}`}
              aria-label={`Sətir ${r + 1}, Sütun ${c + 1}`}
              className={`grid-cell ${activeCell === `${r}-${c}` ? "selected" : ""}`}
              onKeyDown={e => handleKeyDown(e, r, c)}
              onClick={() => { setActiveCell(`${r}-${c}`); announce(`Hüceyrə ${r * cols + c + 1} seçildi`); }}
            >
              {r * cols + c + 1}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}