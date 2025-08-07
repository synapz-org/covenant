"use client";

import Section from "./Section";
import { forwardRef } from "react";

const Container = forwardRef(({ data }, ref) => {
  const { sections } = data;

  return (
    <section className="relative z-10 md:h-[100svh]" ref={ref}>
      <div className="flex flex-col items-center justify-center md:h-[100svh] md:flex-row">
        {sections.map((section, index) => (
          <Section data={section} key={index} />
        ))}
      </div>
    </section>
  );
});

export default Container;
