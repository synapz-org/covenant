"use client";
import Sections from "./Sections";
import { useRef, useState, useEffect } from "react";
import { useMotionValue } from "motion/react";
import { lerp } from "@/lib/utils";

export default function Infinite({ data }) {
  const scrollerRef = useRef(null);
  const containerRef = useRef(null);
  const sectionsRef = useRef(null);

  const { sections } = data;
  const sectionCount = sections.length;

  const smoothFactor = 0.05;
  const bufferSize = 2;

  const targetScrollX = useMotionValue(0);
  const currentScrollX = useMotionValue(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const setupScroll = () => {
      scrollerRef.current
        .querySelectorAll(".clone-section")
        .forEach((clone) => {
          clone.remove();
        });

      const originalSections = Array.from(
        scrollerRef.current.querySelectorAll("section:not(.clone-section)"),
      );

      const templateSections =
        originalSections.length > 0 ? originalSections : sectionsRef.current;

      let sequenceWidth = 0;

      templateSections.forEach((section) => {
        sequenceWidth += parseFloat(getComputedStyle(section).width);
      });

      for (let i = -bufferSize; i < 0; i++) {
        templateSections.forEach((section, index) => {
          const clone = section.cloneNode(true);
          clone.classList.add("clone-section");
          clone.setAttribute("data-clone-index", `${i}-${index}`);
          scrollerRef.current.appendChild(clone);
        });
      }

      if (originalSections.length === 0) {
        templateSections.forEach((section, index) => {
          const clone = section.cloneNode(true);
          clone.setAttribute("data-clone-index", `0-${index}`);
          scrollerRef.current.appendChild(clone);
        });
      }

      for (let i = 0; i <= bufferSize; i++) {
        templateSections.forEach((section, index) => {
          const clone = section.cloneNode(true);
          clone.classList.add("clone-section");
          clone.setAttribute("data-clone-index", `${i}-${index}`);
          scrollerRef.current.appendChild(clone);
        });
      }

      scrollerRef.current.style.width = `${sequenceWidth * (1 + bufferSize * 2)}px`;
      targetScrollX.set(sequenceWidth * bufferSize);
      currentScrollX.set(targetScrollX.get());

      scrollerRef.current.style.transform = `translateX(-${currentScrollX.get()}px)`;

      return sequenceWidth;
    };

    const checkBoundaryAndReset = (sequenceWidth) => {
      if (currentScrollX.get() > sequenceWidth * (bufferSize + 0.5)) {
        targetScrollX.set(targetScrollX.get() - sequenceWidth);
        currentScrollX.set(targetScrollX.get());
        scrollerRef.current.style.transform = `translateX(-${currentScrollX.get()}px)`;
        return true;
      }

      if (currentScrollX.get() < sequenceWidth * (bufferSize + 0.5)) {
        targetScrollX.set(targetScrollX.get() + sequenceWidth);
        currentScrollX.set(targetScrollX.get());
        scrollerRef.current.style.transform = `translateX(-${currentScrollX.get()}px)`;
        return true;
      }

      return false;
    };

    const animate = (sequenceWidth, forceProgressReset = false) => {
      currentScrollX.set(
        lerp(currentScrollX.get(), targetScrollX.get(), smoothFactor),
      );
      scrollerRef.current.style.transform = `translateX(-${currentScrollX.get()}px)`;

      //   updateProgress(sequenceWidth, forceProgressReset);

      if (Math.abs(targetScrollX.get() - currentScrollX.get()) < 0.1) {
        setIsAnimating(false);
      } else {
        requestAnimationFrame(() => animate(sequenceWidth));
      }
    };

    const sequenceWidth = setupScroll();
    // updateProgress(sequenceWidth, true);

    containerRef.current.addEventListener("wheel", (e) => {
      e.preventDefault();
      targetScrollX.set(targetScrollX.get() + e.deltaY);

      const needsReset = checkBoundaryAndReset(sequenceWidth);

      if (!isAnimating) {
        setIsAnimating(true);
        requestAnimationFrame(() => animate(sequenceWidth, needsReset));
      }
    });
  }, []);

  return (
    <div
      className="container fixed left-0 top-0 h-[100vh] w-[100vw]"
      ref={containerRef}
    >
      <div
        className="scroller relative flex h-[100svh] translate-x-0"
        ref={scrollerRef}
      >
        <Sections data={data} ref={sectionsRef} />
      </div>
    </div>
  );
}
