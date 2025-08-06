import { useRef, useState } from "react";

export const useScrambleText = ({
  targetText,
  cyclesPerLetter = 1,
  shuffleTime = 30,
  chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*+-=<>[]{}()|/\\~^_",
}) => {
  const intervalRef = useRef(null);
  const [text, setText] = useState(targetText);

  const scramble = () => {
    let pos = 0;
    intervalRef.current = setInterval(() => {
      const scrambled = targetText
        .split("")
        .map((char, index) => {
          if (pos / cyclesPerLetter > index) return char;
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");
      setText(scrambled);
      pos++;
      if (pos >= targetText.length * cyclesPerLetter) stopScramble();
    }, shuffleTime);
  };

  const stopScramble = () => {
    clearInterval(intervalRef.current);
    setText(targetText);
  };

  return { text, scramble, stopScramble };
};
