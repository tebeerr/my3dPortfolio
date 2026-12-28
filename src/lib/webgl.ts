let supported: boolean | undefined;

function detectWebGL(): boolean {
  try {
    // three.js needs WebGL 2
    const gl = document.createElement("canvas").getContext("webgl2");
    // Browsers cap live contexts, so hand this one back
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  } catch {
    return false;
  }
}

/** Whether this browser can run the 3D scenes. Checked once per visit. */
export function supportsWebGL(): boolean {
  supported ??= detectWebGL();
  return supported;
}
