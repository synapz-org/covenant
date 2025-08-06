"use client";

import { useEffect } from "react";
import { useRevealScrambleText } from "@/hooks/useRevealScrambleText";

const RevealScrambleText = ({
  children,
  cyclesPerLetter,
  shuffleTime,
  chars,
  delay = 0,
  className = "",
  active,
}) => {
  const { text, reveal } = useRevealScrambleText({
    targetText: children,
    cyclesPerLetter, // Pass through the props
    shuffleTime,
    chars,
  });

  useEffect(() => {
    let timeoutId;
    if (active) {
      timeoutId = setTimeout(reveal, delay);
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [active, delay]); // Include all dependencies

  return <p className={className}>{text}</p>;
};

export default RevealScrambleText;
