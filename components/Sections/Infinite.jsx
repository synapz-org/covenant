"use client";
import { useRef, useEffect, useCallback } from "react";
import { useMotionValue, useAnimationFrame } from "motion/react";
import Container from "./Container";

// Helper pentru a genera array de clone
const getClones = (sections, bufferSize) => {
  const clones = [];
  for (let i = -bufferSize; i <= bufferSize; i++) {
    sections.forEach((section, idx) => {
      clones.push({ ...section, _clone: i, _key: `${i}-${idx}` });
    });
  }
  return clones;
};

export const Infinite = ({ data }) => {
  const { sections } = data;
  const bufferSize = 2;
  const clones = getClones(sections, bufferSize);
  const sectionCount = sections.length;
  const containerRef = useRef(null);
  const scrollerRef = useRef(null);
  const sectionWidths = useRef([]);
  const sequenceWidth = useRef(0);

  // Motion values
  const scrollX = useMotionValue(0);
  const targetScrollX = useMotionValue(0);

  // 1. Extract measurement logic
  const measureWidths = useCallback(() => {
    if (!scrollerRef.current) return;
    const nodes = Array.from(scrollerRef.current.children);
    sectionWidths.current = nodes.map((node) => node.offsetWidth);
    sequenceWidth.current = nodes
      .slice(sections.length * bufferSize, sections.length * (bufferSize + 1))
      .reduce((a, b) => a + b.offsetWidth, 0);
    scrollX.set(sequenceWidth.current);
    targetScrollX.set(sequenceWidth.current);
  }, [sections, bufferSize, scrollX, targetScrollX]);

  // 2. Call on mount and on resize
  useEffect(() => {
    measureWidths();
    window.addEventListener("resize", measureWidths);
    return () => window.removeEventListener("resize", measureWidths);
  }, [measureWidths]);

  // Animare smooth
  useAnimationFrame(() => {
    const current = scrollX.get();
    const target = targetScrollX.get();
    if (Math.abs(current - target) > 0.1) {
      scrollX.set(current + (target - current) * 0.08);
    }
    let x = scrollX.get();
    // Infinite wrap logic
    if (x <= 0) {
      x += sequenceWidth.current;
      scrollX.set(x);
      targetScrollX.set(targetScrollX.get() + sequenceWidth.current);
    } else if (
      x >=
      sequenceWidth.current * (bufferSize * 2 + 1) - window.innerWidth
    ) {
      x -= sequenceWidth.current;
      scrollX.set(x);
      targetScrollX.set(targetScrollX.get() - sequenceWidth.current);
    }
    if (scrollerRef.current) {
      scrollerRef.current.style.transform = `translateX(-${x}px)`;
    }
  });

  // Scroll handler
  const handleWheel = useCallback(
    (e) => {
      e.preventDefault();
      targetScrollX.set(targetScrollX.get() + e.deltaY);
    },
    [targetScrollX],
  );

  // Attach/detach wheel event
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  return (
    <div
      ref={containerRef}
      className="container fixed left-0 top-0 h-[100vh] w-[100vw]"
    >
      <div
        ref={scrollerRef}
        className="scroller relative flex h-[100svh] will-change-transform"
        style={{ transition: "none" }}
      >
        {clones.map((section, idx) => (
          <Container key={section._key || idx} data={{ sections: [section] }} />
        ))}
      </div>
    </div>
  );
};

export default Infinite;
