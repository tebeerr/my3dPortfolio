import { SkillGalaxyFrame } from "@/components/three/skill-galaxy-frame";
import {
  StarField,
  Wireframe,
  WIREFRAME_RADIUS,
} from "@/components/three/still-parts";
import { skillGroups, type SkillGroup } from "@/data/skills";

const CORE_RADIUS = 0.5;
const CAMERA_ELEVATION = 12; // degrees above the innermost orbit

function StillOrbit({ group, index }: { group: SkillGroup; index: number }) {
  // Orbit sizes and tilts match SkillGalaxy; each circle is seen as an ellipse.
  const rx = 1.6 + index * 0.9;
  const ry = rx * Math.sin(((CAMERA_ELEVATION + index * 22.5) * Math.PI) / 180);

  return (
    <g transform={`rotate(${index * -7})`}>
      <ellipse
        rx={rx}
        ry={ry}
        fill="none"
        stroke={group.hue}
        strokeOpacity={0.3}
        vectorEffect="non-scaling-stroke"
      />
      {group.skills.map((skill, i) => {
        // Offsets keep nodes clear of the core, the legend and each other
        const angle = (i / group.skills.length) * Math.PI * 2 + 0.63 + index * 0.64;
        const x = (Math.cos(angle) * rx).toFixed(2);
        const y = (Math.sin(angle) * ry).toFixed(2);
        const size = 0.08 + (skill.level / 100) * 0.12;
        return (
          <g key={skill.name} fill={skill.color} transform={`translate(${x} ${y})`}>
            <circle r={size * 2} opacity={0.18} />
            <circle
              r={size}
              stroke={group.hue}
              strokeOpacity={0.7}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        );
      })}
    </g>
  );
}

/** Still version of SkillGalaxy, for browsers that can't run it. */
export function SkillGalaxyStill() {
  return (
    <SkillGalaxyFrame>
      <svg
        viewBox="-4.8 -4.6 9.6 9.2"
        className="absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <StarField count={220} width={24} height={14} size={0.03} stroke="#e6f1ff" opacity={0.4} />
        <g
          stroke="#64ffda"
          strokeOpacity={0.8}
          transform={`scale(${CORE_RADIUS / WIREFRAME_RADIUS})`}
        >
          <Wireframe side="back" />
          <Wireframe side="front" />
        </g>
        {skillGroups.map((group, i) => (
          <StillOrbit key={group.id} group={group} index={i} />
        ))}
      </svg>
    </SkillGalaxyFrame>
  );
}
