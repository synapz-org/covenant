"use client";

import { useState } from "react";
import scaleInOut from "@/transitions/scaleInOut";
import { useTransitionRouter } from "next-view-transitions";
import { useTransition } from "@/lib/transitionStore";
import Container from "@/objects/Container";
import SVG from "@/objects/SVG";
import Link from "next/link";
import MobileHeaderIcon from "./MobileHeaderIcon";
import LinkBtn from "@/objects/LinkBtn";
import LightIcon from "@/objects/SVG/LightIcon";
import DarkIcon from "@/objects/SVG/DarkIcon";
import { motion } from "motion/react";
import { useTheme } from "@/lib/themeStore";
import { usePathname } from "next/navigation";

export default function HeaderMobile({ data }) {
  const { setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const { startTransition } = useTransition();
  const router = useTransitionRouter();
  const pathname = usePathname();

  const navOverlayVariants = {
    initial: {
      height: "1rem",
    },
    closed: {
      height: "1rem",
      transition: {
        delay: 0.1,
        duration: 0.5,
        ease: [0.87, 0, 0.13, 1],
        // delayChildren: 0.8,
        // staggerChildren: 0.1,
      },
    },
    open: {
      height: "100%",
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

  return (
    <Container
      tag="nav"
      padding
      className="!fixed left-0 top-[1.4rem] z-[2000] w-full"
    >
      {/* Header */}
      <div className="relative z-10 flex items-center justify-between rounded-[0.8rem] border-[1px] border-black-1000/5 bg-white-0 px-[1.4rem] py-[1.4rem] transition-colors duration-250 dark:bg-black-1000 sm:px-[1.6rem] sm:py-[1.8rem]">
        {/* Logo */}
        <Link
          href="/"
          data-cursor="-pointer"
          onClick={(e) => {
            e.preventDefault();
            if (pathname === "/") return;
            // Here we trigger the global state that triggers animations before route changes
            setIsOpen(false);
            startTransition();
            router.push("/", {
              onTransitionReady: scaleInOut,
            });
          }}
        >
          <SVG
            src={data.logo}
            alt="Logo"
            className="h-auto w-[12.6rem] transition-all duration-250 dark:invert"
          />
        </Link>

        {/* Menu icon */}
        <MobileHeaderIcon isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>

      {/* Nav Items */}
      <motion.div
        className="font-suisse relative z-0 flex translate-y-[-1rem] flex-col overflow-hidden rounded-b-[0.8rem] bg-white-0 text-[1.6rem] uppercase text-black-900 transition-colors duration-250 dark:bg-black-1000 dark:text-white-0"
        style={{ pointerEvents: isOpen ? "auto" : "none" }}
        variants={navOverlayVariants}
        initial="initial"
        animate={isOpen ? "open" : "closed"}
      >
        {/* Spacer */}
        <div className="h-[1rem]" />

        {/* Internal Links */}
        {data.items.map((item) => {
          return (
            <motion.div
              variants={navOverlayItemVariants}
              key={item._key}
              className="border-t-[1px] border-[#0000000D] px-[1.2rem] pb-[1.6rem] pt-[1.8rem] transition-colors duration-250 dark:border-[#ffffff20]"
            >
              <LinkBtn
                href={item.src}
                label={item.label}
                onClick={(e) => {
                  if (item.target === "_blank") return;
                  e.preventDefault();
                  if (e.target.parentElement.href.includes(pathname)) return;
                  // Here we trigger the global state that triggers animations before route changes
                  setIsOpen(false);
                  startTransition();
                  router.push(e.target.parentElement.href, {
                    onTransitionReady: scaleInOut,
                  });
                }}
              />
            </motion.div>
          );
        })}
        {/* Socials */}
        {data.socials.map((item) => {
          return (
            <motion.div
              variants={navOverlayItemVariants}
              key={item._key}
              className="border-t-[1px] border-[#0000000D] px-[1.2rem] pb-[1.6rem] pt-[1.8rem] transition-colors duration-250 dark:border-[#ffffff20]"
            >
              <LinkBtn href={item.src} label={item.label} />
            </motion.div>
          );
        })}

        {/* Theme */}
        <motion.div
          variants={navOverlayItemVariants}
          className="flex items-center justify-end gap-[1rem] border-t-[1px] border-[#0000000D] py-[0.8rem] pl-[1.2rem] pr-[0.5rem] transition-colors duration-250 dark:border-[#ffffff20]"
        >
          <span className="text-white-500 transition-colors duration-250 dark:text-black-500">
            Theme
          </span>
          <div className="flex items-center gap-[0.6rem] px-[0.8rem] py-[0.6rem]">
            <button
              onClick={() => {
                setTheme("light");
              }}
              className="flex h-[3.2rem] w-[3.2rem] items-center justify-center rounded-[0.5rem] bg-blue-500 transition-colors duration-250 dark:bg-black-1000"
            >
              <LightIcon className="h-[1.5rem] w-[1.5rem]" />
            </button>
            <button
              onClick={() => {
                setTheme("dark");
              }}
              className="flex h-[3.2rem] w-[3.2rem] items-center justify-center rounded-[0.5rem] bg-white-0"
            >
              <DarkIcon className="h-[1.65rem] w-[1.65rem]" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </Container>
  );
}

{
  /* Nav Items
<div className="flex items-center justify-between gap-[7rem] rounded-[0.8rem] bg-white-0 px-[2rem] pb-[1.1rem] pt-[1.2rem]"> */
}
{
  /* Internal links 
<div className="flex items-center gap-[7rem]">
  {data.items.map((item) => {
    return (
      <StickBtn
        className=""
        key={item._key}
        href={item.src}
        target={item.target}
        label={item.label}
        onClick={(e) => {
          e.preventDefault();
          // Here we trigger the global state that triggers animations before route changes
          startTransition();
          router.push(e.target.parentElement.href, {
            onTransitionReady: scaleInOut,
          });
        }}
      />
    );
  })}
</div>*/
}

{
  /* Socials 
<div className="flex items-center gap-[2.8rem]">
  {data.socials.map((item) => {
    return (
      <StickBtn
        className=""
        key={item._key}
        href={item.src}
        target={item.target}
        label={item.label}
        onClick={(e) => {
          e.preventDefault();
          // Here we trigger the global state that triggers animations before route changes
          startTransition();
          router.push(e.target.parentElement.href, {
            onTransitionReady: scaleInOut,
          });
        }}
      />
    );
  })}
</div>*/
}
