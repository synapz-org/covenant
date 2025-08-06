"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";

/**
 * StickBtn Component
 *
 * Dynamically renders a button as an anchor, internal link, or external link.
 * Fetches slug from Sanity when using internal reference links.
 */

const StickBtn = ({
  href,
  label,
  target = "_self",
  variant = "primary",
  className = "",
  onClick,
}) => {
  const lenis = useLenis();
  const pathname = usePathname();

  const isActive = pathname === href;

  // Determine link type
  const isExternal = href?.startsWith("http");
  const isAnchor = href?.startsWith("#");
  const isMailto = href?.startsWith("mailto:");
  const isButton = !href;

  // Handle click (anchor behavior or custom onClick)
  const handleClick = (event) => {
    if (onClick) {
      onClick(event);
      return;
    }

    // Smooth scroll if anchor
    if (isAnchor) {
      event.preventDefault();
      lenis?.scrollTo(href);
    }
  };

  // Styling
  const styling = {
    primary: {
      btn: "h-min group",
      label: `text-black-900 font-suisse text-[1.4rem] uppercase leading-[0.8] tracking-[-0.03rem] dark:text-white-0 transition-colors duration-250 ${isActive && "!text-black-500 dark:!text-white-500"}`,
    },
    secondary: {
      btn: "h-min group",
      label: `text-black-800 font-suisse text-[1.4rem] uppercase leading-[0.8] tracking-[-0.03rem] dark:text-white-300 transition-colors duration-250 ${isActive && "!text-black-500 dark:!text-white-500"}`,
    },
  }[variant];

  // Stick El Styles
  const stickStyles = `absolute top-[49%] left-[-1rem] w-[0.65rem] h-[0.65rem] bg-blue-500 dark:bg-pink-500 rounded-full scale-0 transition-all duration-150 translate-y-[-50%] ${
    !isActive && "group-hover:scale-100"
  }`;

  const commonProps = {
    className: `relative ${styling.btn} ${className} ${isActive && "pointer-events-none"}`,
    onClick: handleClick,
    title: label,
  };

  if (isButton) {
    return (
      <button type="button" {...commonProps}>
        <span className={stickStyles}></span>
        <span className={styling.label}>{label}</span>
      </button>
    );
  }

  if (isExternal || isMailto || isAnchor) {
    return (
      <a
        {...commonProps}
        href={href}
        target={target}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        <span className={stickStyles}></span>
        <span className={styling.label}>{label}</span>
      </a>
    );
  }

  // Internal Next.js route
  return (
    <Link href={href} {...commonProps}>
      <span className={stickStyles}></span>
      <span className={styling.label}>{label}</span>
    </Link>
  );
};

export default StickBtn;
