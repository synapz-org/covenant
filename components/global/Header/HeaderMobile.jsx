"use client";

import { useEffect, useState } from "react";
import Container from "@/objects/Container";
import { motion } from "framer-motion";
import Logo from "@/objects/SVG/Logo";
import { useTheme } from "@/lib/themeStore";
import MobileIcon from "./MobileIcon";
import SVG from "@/objects/SVG";

export default function HeaderMobile({ data, isTransitioning }) {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  const variants = {
    hidden: { filter: "blur(6px)", opacity: 0 },
    visible: {
      filter: "blur(0px)",
      opacity: 1,
      transition: { type: "tween", duration: 0.6, ease: "easeOut", delay: 0.4 },
    },
  };

  const menuVariants = {
    initial: {
      scaleY: 0,
    },
    closed: {
      scaleY: 0,
      transition: {
        delay: 0.1,
        duration: 0.5,
        ease: [0.87, 0, 0.13, 1],
      },
    },
    open: {
      scaleY: 1,
      transition: {
        duration: 0.8,
        ease: [0.87, 0, 0.13, 1],
        delayChildren: 0.6, // or 0.7
        staggerChildren: 0.05,
      },
    },
  };

  const navOverlayItemVariants = {
    initial: {
      opacity: 0,
    },
    closed: {
      opacity: 0,
      transition: {
        duration: 0.2,
        ease: "easeIn",
      },
    },
    open: {
      opacity: 1,
    },
  };

  if (!mounted) return null;

  return (
    <>
      <Container
        className="cHeader !fixed left-0 top-0 z-[2000] w-full"
        tag="header"
        padding
      >
        <motion.div
          initial="hidden"
          animate={isTransitioning ? "hidden" : "visible"}
          variants={variants}
          className="flex items-center justify-between py-[1.2rem] sm:py-[2rem]"
        >
          <Logo className="h-auto w-[24rem] flex-shrink-0 text-red-light transition-colors duration-250 sm:w-[32.5rem]" />
          <MobileIcon isOpen={isOpen} setIsOpen={setIsOpen} />
        </motion.div>
      </Container>

      {/* Menu */}
      <motion.div
        initial="initial"
        animate={isOpen ? "open" : "closed"}
        variants={menuVariants}
        className="fixed left-0 top-0 z-[1995] flex w-full origin-top flex-col gap-[4rem] bg-white-0 px-[2rem] pb-[2rem] pt-[8rem] transition-colors duration-250 dark:bg-black-1000"
      >
        <div className="flex flex-col">
          {[...data.items].reverse().map((item) => (
            <motion.a
              href={item.src}
              target={item.target}
              key={item.label}
              className="flex items-center gap-[1.2rem] border-[#DEDEDE] px-[0.2rem] py-[1.7rem] text-[1.8rem] tracking-[0.02em] transition-colors duration-250 dark:border-[#545454] [&:not(:last-child)]:border-b-[0.1rem]"
              variants={navOverlayItemVariants}
            >
              <span className="transition-colors duration-250 dark:text-white-0">
                {item.label}
              </span>

              {item.hasArrow && (
                <SVG
                  src="/svg/arrow.svg"
                  className="h-[0.9rem] w-[0.9rem] transition-all duration-250 dark:invert"
                />
              )}
            </motion.a>
          ))}
        </div>

        <div className="flex items-end justify-between">
          {/* Theme toggle */}
          <motion.div
            className="flex items-center gap-[0.4rem] rounded-[0.3rem] bg-red-light p-[0.3rem]"
            variants={navOverlayItemVariants}
          >
            <button
              className="relative rounded-[0.3rem] p-[0.3rem]"
              onClick={() => {
                setTheme("light");
              }}
            >
              {theme === "light" && (
                <motion.span
                  className="absolute inset-0 rounded-[0.3rem] bg-white-0 transition-colors duration-250 dark:bg-black-1000"
                  layoutId="theme-toggle"
                />
              )}
              <SVG
                src="/svg/sun.svg"
                className="relative z-10 h-[1.2rem] w-[1.2rem] invert transition-all duration-250 dark:invert-0"
              />
            </button>
            <button
              className="relative rounded-[0.3rem] p-[0.3rem]"
              onClick={() => {
                setTheme("dark");
              }}
            >
              {theme === "dark" && (
                <motion.span
                  className="absolute inset-0 rounded-[0.3rem] bg-white-0 transition-colors duration-250 dark:bg-black-1000"
                  layoutId="theme-toggle"
                />
              )}
              <SVG
                src="/svg/moon.svg"
                className="relative z-10 h-[1.2rem] w-[1.2rem]"
              />
            </button>
          </motion.div>
          {/* Socials */}
          <motion.div
            className="flex items-center gap-[1.8rem]"
            variants={navOverlayItemVariants}
          >
            {data.socials.map((item) => (
              <a href={item.src} target={item.target} key={item.label}>
                <SVG
                  src={item.icon}
                  className="h-[2.4rem] w-[2.4rem] transition-all duration-250 dark:invert"
                />
              </a>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Overlay */}
      <div
        className={`pointer-events-none fixed left-0 top-0 z-[1990] h-full w-full bg-black-1000 opacity-0 transition-opacity delay-250 duration-250 dark:bg-white-0 ${isOpen ? "opacity-20" : "opacity-0"}`}
      ></div>
    </>
  );
}
