"use client";

import { ReactNode } from "react";

type Align = "left" | "center" | "right";

const alignClasses: Record<Align, string> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};

interface ModalFooterProps {
  children: ReactNode;
  className?: string;
  align?: Align;
}

export default function ModalFooter({
  children,
  className = "",
  align = "right",
}: ModalFooterProps) {
  return (
    <div
      className={`flex items-center gap-3 px-6 py-4 border-t border-gray-200 dark:border-gray-700 ${alignClasses[align]} ${className}`}
    >
      {children}
    </div>
  );
}
