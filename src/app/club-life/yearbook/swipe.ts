"use client";

import { useRef, type MouseEvent, type PointerEvent } from "react";

export function useBookSwipe(navigate: (direction: -1 | 1) => void) {
  const start = useRef<{ id: number; x: number; y: number } | null>(null);
  const lastSwipe = useRef(-Infinity);

  return {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (event.pointerType === "touch" && event.isPrimary) {
        start.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
      }
    },
    onPointerCancel() { start.current = null; },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      if (start.current?.id !== event.pointerId) return;
      const x = event.clientX - start.current.x;
      const y = event.clientY - start.current.y;
      start.current = null;
      if (Math.abs(x) < 44 || Math.abs(x) < Math.abs(y) * 1.5) return;
      lastSwipe.current = performance.now();
      navigate(x < 0 ? 1 : -1);
    },
    onClickCapture(event: MouseEvent<HTMLElement>) {
      if (event.detail === 0 || performance.now() - lastSwipe.current > 350) return;
      event.preventDefault();
      event.stopPropagation();
    },
  };
}
