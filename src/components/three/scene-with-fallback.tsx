"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SceneErrorBoundary } from "@/components/three/scene-error-boundary";
import { useWebGLSupport } from "@/hooks/use-webgl-support";

interface SceneWithFallbackProps {
  /** The 3D scene. Pass a lazy component so its code only loads when rendered. */
  children: ReactNode;
  /** Still version, shown whenever the scene can't be. */
  fallback: ReactNode;
  /** Told when the still version replaces the scene, and when the scene is back. */
  onStillChange?: (still: boolean) => void;
}

export function SceneWithFallback({
  children,
  fallback,
  onStillChange,
}: SceneWithFallbackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const webgl = useWebGLSupport();
  const [failed, setFailed] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const still = webgl === false || failed || contextLost;

  useEffect(() => {
    onStillChange?.(still);
  }, [still, onStillChange]);

  // The browser can take the graphics context away at any time (GPU reset, tab
  // in the background) and may give it back. These events don't bubble, so
  // listen in the capture phase.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onLost = () => setContextLost(true);
    const onRestored = () => setContextLost(false);

    container.addEventListener("webglcontextlost", onLost, true);
    container.addEventListener("webglcontextrestored", onRestored, true);
    return () => {
      container.removeEventListener("webglcontextlost", onLost, true);
      container.removeEventListener("webglcontextrestored", onRestored, true);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full">
      {still && fallback}
      {webgl && !failed && (
        // Stays mounted while the context is lost, so the scene can resume.
        <div className={contextLost ? "invisible absolute inset-0" : "h-full w-full"}>
          <SceneErrorBoundary onError={() => setFailed(true)}>
            {children}
          </SceneErrorBoundary>
        </div>
      )}
    </div>
  );
}
