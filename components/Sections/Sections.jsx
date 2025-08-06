"use client";

import Section from "./Section";
import useWindowSize from "@/hooks/useWindowSize";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Sections({ data }) {
  const { sections } = data;
  const sectionCount = sections.length;

  const { width } = useWindowSize();
  const isMobile = width < 768;

  // Desktop
  const { scrollYProgress } = useScroll();
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `-${(sectionCount - 2) * 50}vw`],
  );

  return (
    <section className="cSections relative z-10">
      {!isMobile && (
        <div className="" style={{ height: `${sectionCount * 100}svh` }}>
          <motion.div className="sticky top-0 flex flex-nowrap" style={{ x }}>
            {sections.map((section, index) => (
              <Section data={section} key={index} />
            ))}
          </motion.div>
        </div>
      )}
      {/* {isMobile && (
        <div className="flex flex-col">
          {sections.map((section, index) => (
            <div key={index} className="h-full w-full">
              <h2>{section.title}</h2>
            </div>
          ))}
        </div>
      )} */}
    </section>
  );
}
