"use client";
import { motion } from "motion/react";
import MenuIcon from "@/objects/SVG/MenuIcon";
import CloseIcon from "@/objects/SVG/CloseIcon";

export default function MobileHeaderIcon({ isOpen, setIsOpen }) {
  return (
    <button
      className="relative h-[2rem] w-[2.4rem] overflow-visible transition-all duration-250 dark:invert"
      onClick={() => setIsOpen((isOpen) => !isOpen)}
      aria-label={isOpen ? "Close menu" : "Open menu"}
    >
      <motion.div
        initial={false}
        animate={{ opacity: isOpen ? 0 : 1 }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <MenuIcon className="h-[2rem] w-[2.4rem]" />
      </motion.div>
      <motion.div
        initial={false}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.15 }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <CloseIcon className="h-[2rem] w-[2rem]" />
      </motion.div>
    </button>
  );
}
