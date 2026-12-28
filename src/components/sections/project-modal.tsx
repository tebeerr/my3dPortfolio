"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Keep keyboard focus inside the dialog and give it back on close.
  useEffect(() => {
    if (!project) return;

    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const items = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;

      if (e.shiftKey && (current === first || current === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && current === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus({ preventScroll: true });
    };
  }, [project, onClose]);

  if (!mounted) return null;

  // Rendered in <body>: inside <main> the fixed navbar would sit on top of it.
  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg-deep/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            className="glass relative max-h-[88vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl p-6 sm:p-8"
          >
            <button
              onClick={onClose}
              data-cursor="hover"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-edge/60 text-ink-muted transition-all hover:border-accent/60 hover:text-accent"
              aria-label="Close"
            >
              <X size={16} />
            </button>

            <div className="mb-4 flex items-center gap-2">
              <span className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                {project.category}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                {project.year}
              </span>
            </div>

            <h3 id="project-modal-title" className="pr-8 text-display-md text-ink">{project.title}</h3>
            <p className="mt-2 font-mono text-sm text-accent/90">
              {project.tagline}
            </p>

            <p className="mt-6 text-sm leading-relaxed text-ink-muted sm:text-base">
              {project.longDescription}
            </p>

            <div className="mt-6">
              <p className="mono-label mb-2">Highlights</p>
              <ul className="space-y-1.5 text-sm text-ink-muted">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <p className="mono-label mb-2">Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-edge/60 px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-4 py-2 font-mono text-xs uppercase tracking-widest text-accent transition-all hover:bg-accent/15 hover:shadow-glow"
                >
                  <Github size={14} /> Source
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                  className="inline-flex items-center gap-2 rounded-full border border-edge/60 px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink-muted transition-all hover:border-accent/50 hover:text-accent"
                >
                  <ExternalLink size={14} /> Live demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
