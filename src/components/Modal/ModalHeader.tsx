"use client";

import { ReactNode } from "react";
import { X } from "lucide-react";

interface ModalHeaderProps {
  children: ReactNode;
  onClose?: () => void;
  showCloseButton?: boolean;
  className?: string;
}

export default function ModalHeader({
  children,
  onClose,
  showCloseButton = true,
  className = "",
}: ModalHeaderProps) {
  return (
    <div
      className={`flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 ${className}`}
    >
      <div className="flex-1 text-lg font-semibold text-gray-900 dark:text-gray-100">
        {children}
      </div>
      {showCloseButton && onClose && (
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="ml-4 rounded-lg p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800 transition-colors"
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
