import { useRef, useState, useCallback, useEffect } from "react";

export const useRevealScrambleText = ({
  targetText,
  cyclesPerLetter = 1,
  shuffleTime = 30,
  chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+-=<>[]{}()|/\\~^_",
}) => {
  const intervalRef = useRef(null);
  const posRef = useRef(0); // Use ref for position tracking
  const [text, setText] = useState(() =>
    targetText
      .split("")
      .map((char) =>
        // Preserve whitespace in initial state
        char === " " ? " " : chars[Math.floor(Math.random() * chars.length)],
      )
      .join(""),
  );
  const [isRevealing, setIsRevealing] = useState(false);

  const stopReveal = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setText(targetText);
    setIsRevealing(false);
    posRef.current = 0;
  }, [targetText]);

  const reveal = useCallback(() => {
    if (isRevealing) return;
    setIsRevealing(true);
    posRef.current = 0;

    intervalRef.current = setInterval(() => {
      const revealed = targetText
        .split("")
        .map((char, index) => {
          if (index <= posRef.current / cyclesPerLetter) return char;
          // Preserve whitespace during scrambling
          if (char === " ") return " ";
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");
      setText(revealed);
      posRef.current++;

      if (posRef.current >= targetText.length * cyclesPerLetter) {
        stopReveal();
      }
    }, shuffleTime);
  }, [
    targetText,
    cyclesPerLetter,
    shuffleTime,
    chars,
    isRevealing,
    stopReveal,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return { text, reveal, stopReveal, isRevealing };
};
