"use client";

import React, { useRef, useState } from "react";
import { Filter } from "lucide-react";

interface MobileFloatingFilterFabProps {
  onClick: () => void;
  isFiltered: boolean;
  ariaLabel?: string;
}

/**
 * Shared draggable mobile floating action button (FAB) for opening filter drawers.
 */
export function MobileFloatingFilterFab({
  onClick,
  isFiltered,
  ariaLabel = "Open Filters",
}: MobileFloatingFilterFabProps) {
  const [position, setPosition] = useState({ x: 20, y: 100 });
  const isDraggingRef = useRef(false);
  const hasMovedRef = useRef(false);
  const dragStartRef = useRef({ startX: 0, startY: 0, posX: 0, posY: 0 });

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    hasMovedRef.current = false;
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      posX: position.x,
      posY: position.y,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = dragStartRef.current.startX - e.clientX;
    const deltaY = dragStartRef.current.startY - e.clientY;
    if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
      hasMovedRef.current = true;
    }
    const newX = Math.max(
      10,
      Math.min(window.innerWidth - 65, dragStartRef.current.posX + deltaX)
    );
    const newY = Math.max(
      70,
      Math.min(window.innerHeight - 80, dragStartRef.current.posY + deltaY)
    );
    setPosition({ x: newX, y: newY });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
    if (!hasMovedRef.current) {
      onClick();
    }
  };

  return (
    <div
      style={{
        right: `${position.x}px`,
        bottom: `${position.y}px`,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="md:hidden fixed z-40 touch-none select-none cursor-grab active:cursor-grabbing"
    >
      <button
        type="button"
        aria-label={ariaLabel}
        className="relative flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background shadow-lg active:scale-90 transition-transform pointer-events-none"
      >
        <Filter className="h-4.5 w-4.5 text-amber-500 fill-amber-500/30" />
        {isFiltered && (
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-amber-500 ring-2 ring-background" />
        )}
      </button>
    </div>
  );
}
