"use client";

import { data } from "@/data/data";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useTransition } from "@/lib/transitionStore";
import Container from "@/objects/Container";
import { motion } from "framer-motion";
import Logo from "@/objects/SVG/Logo";
// import useWindowSize from "@/hooks/useWindowSize";
import { useTheme } from "@/lib/themeStore";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const { header } = data;
  const { isTransitioning, endTransition } = useTransition();
  // const { width } = useWindowSize();
  // const isMobile = width < 768;

  const pathname = usePathname();

  // This is a global state that triggers animations after route changes
  useEffect(() => {
    setTimeout(() => {
      endTransition();
    }, 1000);
  }, [pathname]);

  useEffect(() => {
    setTheme(theme);
  }, []);

  const variants = {
    hidden: { filter: "blur(6px)", opacity: 0 },
    visible: {
      filter: "blur(0px)",
      opacity: 1,
      transition: { type: "tween", duration: 0.6, ease: "easeOut", delay: 0.4 },
    },
  };

  return (
    <Container
      className="cHeader !fixed left-0 top-0 z-[2000] w-full"
      tag="header"
      padding
    >
      <motion.div
        initial="hidden"
        animate={isTransitioning ? "hidden" : "visible"}
        variants={variants}
        className="flex items-start justify-between py-[1.2rem] sm:py-[2rem]"
      >
        <Logo className="h-auto w-[24rem] flex-shrink-0 text-black-1000 transition-colors duration-250 dark:text-red-light sm:w-[32.5rem]" />

        <div className="flex items-center gap-[3.2rem] text-[1.8rem] font-medium tracking-[-0.02em]">
          {/* Theme toggle */}
          <button
            onClick={() => {
              setTheme("light");
            }}
          >
            {" "}
            light
          </button>
          <button
            onClick={() => {
              setTheme("dark");
            }}
          >
            {" "}
            dark
          </button>

          {/* Socials */}
          {header.socials.map((social) => (
            <a href={social.src} target={social.target} key={social.label}>
              {social.label}
            </a>
          ))}
        </div>
      </motion.div>
    </Container>
  );
}
