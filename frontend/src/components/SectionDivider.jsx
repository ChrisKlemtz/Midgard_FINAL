import React from "react";
import { RuneOrnament } from "./Icon";

// Ruhiger Trenner mit kleinem nordischem Ornament
export default function SectionDivider() {
  return (
    <div className="rune-divider" role="presentation">
      <RuneOrnament size={22} />
    </div>
  );
}
