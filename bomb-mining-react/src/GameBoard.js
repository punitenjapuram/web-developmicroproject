import React from "react";

export default function GameBoard({ revealed, bombPositions, gameActive, onReveal }) {
  const tiles = Array.from({ length: 25 }, (_, i) => i);

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(5, 60px)",
    gap: "10px",
    justifyContent: "center",
  };

  return (
    <div style={gridStyle} className="mx-auto">
      {tiles.map((i) => {
        let className = "btn btn-outline-success fw-bold";
        let content = "?";

        if (revealed.includes(i)) {
          if (bombPositions.includes(i)) {
            className = "btn btn-danger fw-bold";
            content = "💣";
          } else {
            className = "btn btn-success fw-bold";
            content = "💎";
          }
        }

        return (
          <button
            key={i}
            className={className}
            style={{ height: "60px", width: "60px", borderRadius: "12px" }}
            disabled={!gameActive || revealed.includes(i)}
            onClick={() => onReveal(i)}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}
