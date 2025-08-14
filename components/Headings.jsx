"use client";

import Container from "@/objects/Container";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef } from "react";
import { useTransition } from "@/lib/transitionStore";
import useWindowSize from "@/hooks/useWindowSize";
import { motion } from "motion/react";

gsap.registerPlugin(SplitText);

export default function Headings({ data }) {
  const { isTransitioning } = useTransition();

  const { width } = useWindowSize();
  const isMobile = width < 640;

  const { headings } = data;
  const headingsRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    if (isTransitioning) return;
    const headingEls = gsap.utils.toArray(headingsRef.current.children);

    // Hide all headings initially
    gsap.set(headingEls, { autoAlpha: 0 });

    // Prepare SplitText for each heading
    const splitTexts = headingEls.map(
      (el) =>
        new SplitText(el, {
          type: "lines, chars",
          charsClass: "opacity-0",
        }),
    );

    // Helper to animate in/out a heading
    const animateHeading = (index) => {
      const chars = splitTexts[index].chars;
      const tl = gsap.timeline();

      // Show heading container
      tl.set(headingEls[index], { autoAlpha: 1 });

      // Animate in
      tl.to(chars, {
        opacity: 1,
        duration: 1.2,
        stagger: {
          amount: 0.6,
          from: "random",
          ease: "none",
        },
      });

      // Hold
      tl.to({}, { duration: 3 });

      // Animate out
      tl.to(
        chars,
        {
          opacity: 0,
          duration: 1.2,
          stagger: {
            amount: 0.6,
            from: "random",
            ease: "none",
          },
        },
        "+=0",
      );

      // Hide heading container
      tl.set(headingEls[index], { autoAlpha: 0 });

      return tl;
    };

    // Main timeline
    const master = gsap.timeline({
      repeat: -1,
      defaults: { ease: "power2.inOut" },
    });
    headings.forEach((_, i) => {
      master.add(animateHeading(i));
    });

    timelineRef.current = master;

    return () => {
      // Clean up
      master.kill();
      splitTexts.forEach((split) => split.revert());
    };
  }, [headings, isTransitioning, isMobile]);

  const variants = {
    hidden: { filter: "blur(6px)", opacity: 0 },
    visible: {
      filter: "blur(0px)",
      opacity: 1,
      transition: { type: "tween", duration: 0.6, ease: "easeOut", delay: 0.4 },
    },
  };

  return (
    <Container
      className="cHeadings !fixed left-0 top-[4.2rem] z-50 w-full sm:top-[6.1rem]"
      padding
    >
      <motion.div
        className="relative"
        initial="hidden"
        animate={isTransitioning ? "hidden" : "visible"}
        variants={variants}
        ref={headingsRef}
      >
        {headings.map((item, index) => (
          <div
            className="absolute left-0 top-0 max-w-[32rem] text-[3.4rem] font-light uppercase leading-1 tracking-[-0.02em] text-black-1000 transition-colors duration-250 dark:text-white-0 sm:max-w-[44rem] sm:text-[4.6rem]"
            key={index}
          >
            {/* <span dangerouslySetInnerHTML={{ __html: item.text }} /> */}
            {item.text}
          </div>
        ))}
      </motion.div>
    </Container>
  );
}
