"use client";
import { motion } from "framer-motion";

export default function MobileIcon({ isOpen, setIsOpen }) {
  const lineUpVariants = {
    closed: {
      rotate: 0,
      y: 0,
    },
    open: {
      rotate: 45,
      y: 4,
    },
  };

  const lineDownVariants = {
    closed: {
      rotate: 0,
      y: 0,
    },
    open: {
      rotate: -45,
      y: -4,
    },
  };

  return (
    <button
      className="relative flex h-[1rem] w-[2.5rem] flex-col justify-between overflow-visible"
      onClick={() => setIsOpen((isOpen) => !isOpen)}
      aria-label={isOpen ? "Close menu" : "Open menu"}
    >
      <motion.div
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={lineUpVariants}
        className="h-[0.1rem] w-full origin-center bg-black-1000 transition-colors duration-250 dark:bg-white-0"
      />
      <motion.div
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        variants={lineDownVariants}
        className="h-[0.1rem] w-full origin-center bg-black-1000 transition-colors duration-250 dark:bg-white-0"
      />
    </button>
  );
}
