"use client";

import { ReactNode } from "react";

interface ModalBodyProps {
  children: ReactNode;
  className?: string;
}

export default function ModalBody({ children, className = "" }: ModalBodyProps) {
  return (
    <div className={`flex-1 overflow-y-auto px-6 py-4 max-h-[60vh] ${className}`}>
      {children}
    </div>
  );
}
