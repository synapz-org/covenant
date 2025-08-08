"use client";

import { data } from "@/data/data";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useTransition } from "@/lib/transitionStore";
import useWindowSize from "@/hooks/useWindowSize";
import { useTheme } from "@/lib/themeStore";
import HeaderDesktop from "./HeaderDesktop";
import HeaderMobile from "./HeaderMobile";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const { header } = data;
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

  return (
    <>
      {isMobile ? (
        <HeaderMobile data={header} isTransitioning={isTransitioning} />
      ) : (
        <HeaderDesktop data={header} isTransitioning={isTransitioning} />
      )}
    </>
  );
}
