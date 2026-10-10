import type { CSSProperties } from "react";
import type { Project } from "../lib/content";

/** Pure markup: these pixel sprites do not need client-side hydration. */
export function Sprite({
  project,
  cell = 4,
}: {
  project: Pick<Project, "pixels">;
  cell?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className="sprite"
      style={{ "--sprite-cell": `${cell}px` } as CSSProperties}
    >
      {project.pixels.map((color, i) => (
        <span key={i} style={{ background: color }} />
      ))}
    </span>
  );
}
