"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";

/** The same backdrop/fade language as the project viewer, with multiple controls. */
export function RetroDialog({
  children,
  labelId,
  descriptionId,
  onClose,
  onArrow,
}: {
  children: ReactNode;
  labelId: string;
  descriptionId?: string;
  onClose: () => void;
  onArrow: (direction: -1 | 1) => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const main = document.getElementById("main-content");
    const frame = document.querySelector<HTMLElement>(".outer");
    const oldMain = main?.style.overflow;
    const oldBody = document.body.style.overflow;
    const oldHtml = document.documentElement.style.overflow;
    const oldInert = frame?.inert;
    if (main) main.style.overflow = "hidden";
    if (frame) frame.inert = true;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const focusClose = () =>
      panel.current
        ?.querySelector<HTMLButtonElement>("[data-dialog-close]")
        ?.focus({ preventScroll: true });
    focusClose();
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        onArrow(event.key === "ArrowLeft" ? -1 : 1);
      }
      if (event.key === "Tab") {
        const buttons = [
          ...(panel.current?.querySelectorAll<HTMLButtonElement>(
            "button:not(:disabled)",
          ) ?? []),
        ];
        const index = buttons.indexOf(
          document.activeElement as HTMLButtonElement,
        );
        event.preventDefault();
        buttons[
          (index + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length
        ]?.focus({ preventScroll: true });
      }
    };
    const containFocus = (event: FocusEvent) => {
      if (!panel.current?.contains(event.target as Node)) focusClose();
    };
    document.addEventListener("keydown", key);
    document.addEventListener("focusin", containFocus);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("focusin", containFocus);
      if (main) main.style.overflow = oldMain ?? "";
      if (frame) frame.inert = oldInert ?? false;
      document.body.style.overflow = oldBody;
      document.documentElement.style.overflow = oldHtml;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [onClose, onArrow]);
  if (typeof document === "undefined") return null;
  return createPortal(
    <motion.div
      ref={panel}
      className="backdrop photo-viewer"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelId}
      aria-describedby={descriptionId}
      initial={{ opacity: reduced ? 1 : 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.15 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {children}
    </motion.div>,
    document.body,
  );
}
