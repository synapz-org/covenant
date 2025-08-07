"use client";

import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 10;
const FPS = 25;

export default function Noise() {
  const noiseRef = useRef(null);
  const animationRef = useRef();
  const resizeTimeoutRef = useRef();
  const noiseDataRef = useRef([]);
  const frameRef = useRef(0);

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setLoaded(true);
    }, 1400);
  }, []);

  // Generate noise frames
  const createNoiseFrames = (ctx, width, height) => {
    const frames = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const idata = ctx.createImageData(width, height);
      const buffer32 = new Uint32Array(idata.data.buffer);
      const len = buffer32.length;
      for (let j = 0; j < len; j++) {
        if (Math.random() < 0.1) {
          buffer32[j] = 0xff000000;
        }
      }
      frames.push(idata);
    }
    return frames;
  };

  // Paint current frame
  const paintNoise = (ctx, frames) => {
    frameRef.current = (frameRef.current + 1) % FRAME_COUNT;
    ctx.putImageData(frames[frameRef.current], 0, 0);
  };

  // Animation loop
  const loop = (ctx, frames) => {
    paintNoise(ctx, frames);
    animationRef.current = setTimeout(() => {
      requestAnimationFrame(() => loop(ctx, frames));
    }, 1000 / FPS);
  };

  // Setup canvas and noise
  const setup = () => {
    const canvas = noiseRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    noiseDataRef.current = createNoiseFrames(ctx, width, height);
    frameRef.current = 0;
    loop(ctx, noiseDataRef.current);
  };

  // Cleanup animation and listeners
  const cleanup = () => {
    if (animationRef.current) clearTimeout(animationRef.current);
    window.removeEventListener("resize", handleResize);
  };

  // Throttled resize handler
  const handleResize = () => {
    if (resizeTimeoutRef.current) clearTimeout(resizeTimeoutRef.current);
    if (animationRef.current) clearTimeout(animationRef.current);
    resizeTimeoutRef.current = setTimeout(() => {
      setup();
    }, 200);
  };

  useEffect(() => {
    setup();
    window.addEventListener("resize", handleResize);
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <canvas
      id="noise"
      aria-hidden="true"
      tabIndex={-1}
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.07] transition-opacity duration-250 dark:opacity-90 ${!loaded && "!opacity-0"}`}
      ref={noiseRef}
    />
  );
}
