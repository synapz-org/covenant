"use client";

import { useEffect, useState } from "react";

export default function Noise() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsLoaded(true);
    }, 1400);
  }, []);

  return (
    <div
      className={`noise opacity-40 mix-blend-color-burn transition-all duration-250 dark:opacity-20 dark:mix-blend-difference ${!isLoaded && "!opacity-0"} hidden md:block`}
    />
  );
}
