"use client";
import { useRef, useEffect, useCallback } from "react";
import Container from "./Container";

const getClones = (sections, bufferSize) => {
  const clones = [];
  for (let i = -bufferSize; i <= bufferSize; i++) {
    sections.forEach((section, idx) => {
      clones.push({ ...section, _clone: i, _key: `${i}-${idx}` });
    });
  }
  return clones;
};

export default function InfiniteVertical({ data }) {
  const { sections } = data;
  const bufferSize = 2;
  const clones = getClones(sections, bufferSize);
  const sectionCount = sections.length;
  const containerRef = useRef(null);
  const sectionHeights = useRef([]);
  const sequenceHeight = useRef(0);

  // Measure heights after mount
  useEffect(() => {
    if (!containerRef.current) return;
    const nodes = Array.from(containerRef.current.children);
    sectionHeights.current = nodes.map((node) => node.offsetHeight);
    // Height of one sequence (not all clones)
    sequenceHeight.current = nodes
      .slice(sections.length * bufferSize, sections.length * (bufferSize + 1))
      .reduce((a, b) => a + b.offsetHeight, 0);
    // Center on the first "real" sequence
    containerRef.current.scrollTop = sequenceHeight.current;
  }, [sections]);

  // Infinite wrap logic
  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const y = containerRef.current.scrollTop;
    const totalHeight = sequenceHeight.current * (bufferSize * 2 + 1);
    // If near top, jump to center
    if (y <= 0) {
      containerRef.current.scrollTop = y + sequenceHeight.current;
    }
    // If near bottom, jump to center
    else if (y >= totalHeight - window.innerHeight) {
      containerRef.current.scrollTop = y - sequenceHeight.current;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="mobileScroller fixed left-0 top-0 flex h-[100vh] w-[100vw] flex-col overflow-y-scroll"
      onScroll={handleScroll}
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      {clones.map((section, idx) => (
        <Container key={section._key || idx} data={{ sections: [section] }} />
      ))}
    </div>
  );
}
