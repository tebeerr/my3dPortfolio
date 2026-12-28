"use client";

import { MotionConfig } from "motion/react";
import { useLenis } from "@/hooks/use-lenis";

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useLenis();
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
