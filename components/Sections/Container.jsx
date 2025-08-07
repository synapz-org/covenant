"use client";

import Section from "./Section";
import { forwardRef } from "react";

const Container = forwardRef(({ data }, ref) => {
  const { sections } = data;

  return (
    <section className="relative z-10 h-[100svh]" ref={ref}>
      <div className="flex h-[100svh] items-center justify-center">
        {sections.map((section, index) => (
          <Section data={section} key={index} />
        ))}
      </div>
    </section>
  );
});

export default Container;
