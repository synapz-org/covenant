"use client";

import Section from "./Section";
import useWindowSize from "@/hooks/useWindowSize";
import { motion, useScroll, useTransform } from "framer-motion";
import { forwardRef } from "react";

const Sections = forwardRef(({ data }, ref) => {
  const { sections } = data;
  // const sectionCount = sections.length;

  // const { width } = useWindowSize();
  // const isMobile = width < 768;

  // // Desktop
  // const { scrollYProgress } = useScroll();
  // const x = useTransform(
  //   scrollYProgress,
  //   [0, 1],
  //   ["0vw", `-${(sectionCount - 2) * 50}vw`],
  // );

  return (
    <section className="cSections relative z-10 h-[100svh]" ref={ref}>
      <div className="flex h-[100svh] items-center justify-center">
        {sections.map((section, index) => (
          <Section data={section} key={index} />
        ))}
      </div>
    </section>
  );
});

export default Sections;
