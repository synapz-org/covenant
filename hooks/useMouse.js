import React, { useEffect, useState } from "react";

/**
 * useMouse Hook
 *
 * A custom React hook that tracks the mouse cursor's position within the viewport.
 * It updates the x and y coordinates in real-time as the user moves the mouse.
 *
 * @returns {Object} An object containing:
 *   - x: The horizontal position of the cursor (relative to the viewport).
 *   - y: The vertical position of the cursor (relative to the viewport).
 *
 * Usage:
 * const { x, y } = useMouse();
 *
 * Features:
 * - Initializes with { x: 0, y: 0 } to prevent undefined values.
 * - Updates on every `mousemove` event.
 * - Cleans up the event listener on unmount to avoid memory leaks.
 */
import { useEffect } from "react";
import { useMotionValue } from "motion/react";

export default function useMouse() {
  const mouse = {
    x: useMotionValue(0),
    y: useMotionValue(0),
  };

  const mouseMove = (e) => {
    const { clientX, clientY } = e;
    mouse.x.set(clientX);
    mouse.y.set(clientY);
  };

  useEffect(() => {
    window.addEventListener("mousemove", mouseMove);
    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);

  return mouse;
}
