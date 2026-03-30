"use client";

import { useEffect, useRef, ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useModalContext } from "./ModalProvider";

type ModalSize = "sm" | "md" | "lg" | "xl" | "full";

const sizeClasses: Record<ModalSize, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-2xl",
  full: "w-screen h-screen rounded-none",
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  size?: ModalSize;
  closeOnBackdrop?: boolean;
  children: ReactNode;
  className?: string;
  stackIndex?: number;
}

export default function Modal({
  isOpen,
  onClose,
  size = "md",
  closeOnBackdrop = true,
  children,
  className = "",
  stackIndex,
}: ModalProps) {
  const { push, pop } = useModalContext();
  const resolvedStackIndex = useRef<number>(0);
  const panelRef = useFocusTrap<HTMLDivElement>(isOpen);

  // Register in stack on mount
  useEffect(() => {
    resolvedStackIndex.current = stackIndex ?? push();
    return () => {
      if (stackIndex === undefined) pop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const zIndex = 50 + (resolvedStackIndex.current ?? 0) * 10;

  // ESC to close
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  // Body scroll lock (only the topmost modal locks)
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 flex items-end sm:items-center justify-center p-0 sm:p-4"
          style={{ zIndex }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => closeOnBackdrop && onClose()}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            tabIndex={-1}
            className={[
              "relative z-10 flex flex-col",
              "bg-white dark:bg-gray-900 shadow-2xl",
              // Mobile: full-screen; sm+: respect size prop
              size === "full"
                ? "w-screen h-screen rounded-none"
                : "w-full rounded-t-2xl sm:rounded-2xl sm:max-h-[90vh]",
              size !== "full" && sizeClasses[size],
              className,
            ]
              .filter(Boolean)
              .join(" ")}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
