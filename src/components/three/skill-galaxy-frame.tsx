import type { ReactNode } from "react";
import { skillGroups } from "@/data/skills";

/** Panel and legend shared by the 3D skill galaxy and its still version. */
export function SkillGalaxyFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-[520px] w-full overflow-hidden rounded-2xl border border-edge/60 bg-bg-deep/40">
      {children}

      {/* Legend */}
      <div className="absolute bottom-4 right-4 z-10 flex flex-wrap gap-2">
        {skillGroups.map((g) => (
          <div
            key={g.id}
            className="flex items-center gap-1.5 rounded-full border border-edge/40 bg-bg-deep/60 px-2.5 py-1 backdrop-blur"
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: g.hue, boxShadow: `0 0 8px ${g.hue}` }}
            />
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
              {g.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
