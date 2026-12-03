import React from "react";
import "./ModeTogglePill.scss";

/**
 * Floating bottom-center HUMAN | MACHINE mode toggle inspired by basement.studio.
 */
export default function ModeTogglePill({mode, onChangeMode}) {
  return (
    <div className="mode-toggle-dock" role="group" aria-label="View mode">
      <div className="mode-toggle-pill">
        <button
          type="button"
          className={`mode-btn ${mode === "human" ? "active" : ""}`}
          onClick={() => onChangeMode("human")}
        >
          HUMAN
        </button>
        <button
          type="button"
          className={`mode-btn ${mode === "machine" ? "active" : ""}`}
          onClick={() => onChangeMode("machine")}
        >
          MACHINE
        </button>
      </div>
    </div>
  );
}
