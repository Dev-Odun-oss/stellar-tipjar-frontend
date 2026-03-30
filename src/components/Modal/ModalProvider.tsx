"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface ModalContextValue {
  stackDepth: number;
  push: () => number;
  pop: () => void;
}

const ModalContext = createContext<ModalContextValue>({
  stackDepth: 0,
  push: () => 0,
  pop: () => {},
});

export function ModalProvider({ children }: { children: ReactNode }) {
  const [stackDepth, setStackDepth] = useState(0);

  const push = useCallback(() => {
    let index = 0;
    setStackDepth((d) => {
      index = d;
      return d + 1;
    });
    return index;
  }, []);

  const pop = useCallback(() => setStackDepth((d) => Math.max(0, d - 1)), []);

  return (
    <ModalContext.Provider value={{ stackDepth, push, pop }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModalContext() {
  return useContext(ModalContext);
}
