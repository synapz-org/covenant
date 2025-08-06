"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useTransition } from "@/lib/transitionStore";
import { globalData } from "@/data/data";
import HeaderDesktop from "./HeaderDesktop";
import HeaderMobile from "./HeaderMobile";
import Container from "@/objects/Container";
import useWindowSize from "@/hooks/useWindowSize";
import { useTheme } from "@/lib/themeStore";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const data = globalData.header;
  const { isTransitioning, endTransition } = useTransition();
  const { width } = useWindowSize();
  const isMobile = width < 768;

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
      className="cHeader z-[2000]"
      initial="hidden"
      variants={variants}
      animate={isTransitioning ? "hidden" : "visible"}
      tag="header"
    >
      {!isMobile && <HeaderDesktop data={data} />}
      {isMobile && <HeaderMobile data={data} />}
    </Container>
  );
}
