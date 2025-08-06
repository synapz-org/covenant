"use client";

import StickBtn from "@/objects/StickBtn";
import scaleInOut from "@/transitions/scaleInOut";
import { useTransitionRouter } from "next-view-transitions";
import { useTransition } from "@/lib/transitionStore";
import Container from "@/objects/Container";
import SVG from "@/objects/SVG";
import Link from "next/link";
import LightIcon from "@/objects/SVG/LightIcon";
import DarkIcon from "@/objects/SVG/DarkIcon";
import { useTheme } from "@/lib/themeStore";
import { usePathname } from "next/navigation";

export default function HeaderDesktop({ data }) {
  const { setTheme } = useTheme();
  const { startTransition } = useTransition();
  const router = useTransitionRouter();
  const pathname = usePathname();

  return (
    <Container
      tag="nav"
      padding
      className="!fixed left-0 top-[2rem] z-[2000] w-full"
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          data-cursor="-pointer"
          className={`${pathname === "/" && "pointer-events-none"}`}
          onClick={(e) => {
            e.preventDefault();

            startTransition();
            router.push("/", {
              onTransitionReady: scaleInOut,
            });
          }}
        >
          <div className="rounded-[0.8rem] bg-white-0 px-[1.6rem] py-[1.2rem] transition-colors duration-250 dark:bg-black-1000">
            <SVG
              src={data.logo}
              alt="Logo"
              width={115}
              height={21}
              className="h-auto w-[11.5rem] transition-all duration-250 dark:invert"
            />
          </div>
        </Link>

        <div className="flex items-center gap-[2rem]">
          {/* Theme */}
          <div className="flex items-center gap-[0.6rem] rounded-[0.5rem] border-[1px] border-black-1000/5 bg-white-0 px-[0.8rem] py-[0.6rem] transition-colors duration-250 dark:bg-black-1000">
            <button
              onClick={() => {
                setTheme("light");
              }}
              className="flex h-[3.2rem] w-[3.2rem] items-center justify-center rounded-[0.5rem] bg-blue-500 transition-colors duration-250 dark:bg-black-1000 dark:hover:bg-black-900"
            >
              <LightIcon className="h-[1.5rem] w-[1.5rem]" />
            </button>
            <button
              onClick={() => {
                setTheme("dark");
              }}
              className="group flex h-[3.2rem] w-[3.2rem] items-center justify-center rounded-[0.5rem] bg-white-0 transition-colors duration-250 hover:bg-white-200 dark:hover:bg-white-0"
            >
              <DarkIcon className="h-[1.65rem] w-[1.65rem]" />
            </button>
          </div>

          {/* Nav Items */}
          <div className="flex items-center justify-between gap-[7rem] rounded-[0.8rem] border-[1px] border-black-1000/5 bg-white-0 px-[2rem] pb-[1rem] pt-[1.3rem] transition-colors duration-250 dark:bg-black-1000">
            {/* Internal links */}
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
                      if (item.target === "_blank") return;
                      e.preventDefault();

                      startTransition();
                      router.push(e.target.parentElement.href, {
                        onTransitionReady: scaleInOut,
                      });
                    }}
                  />
                );
              })}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-[2.8rem]">
              {data.socials.map((item) => {
                return (
                  <StickBtn
                    className=""
                    key={item._key}
                    href={item.src}
                    target={item.target}
                    label={item.label}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
