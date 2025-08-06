"use client";

import { useEffect } from "react";
import { useScrambleText } from "@/hooks/useScrambleText";

const ScrambleText = ({
  children,
  cyclesPerLetter,
  shuffleTime,
  chars,
  delay = 0,
  className = "",
  active, // boolean: controls scramble externally
}) => {
  const { text, scramble, stopScramble } = useScrambleText({
    targetText: children,
    cyclesPerLetter,
    shuffleTime,
    chars,
  });

  useEffect(() => {
    if (active === undefined) return;
    if (active) {
      setTimeout(() => {
        scramble();
      }, delay);
    } else stopScramble();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return <span className={className}>{text}</span>;
};

export default ScrambleText;
