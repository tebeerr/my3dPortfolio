"use client";

import { useEffect, useState } from "react";
import { supportsWebGL } from "@/lib/webgl";

/** `null` until the check has run in the browser. */
export function useWebGLSupport(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => setSupported(supportsWebGL()), []);

  return supported;
}
