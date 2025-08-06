"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";

/**
 * UnderlineBtn Component
 *
 * Dynamically renders a button as an anchor, internal link, or external link.
 * Fetches slug from Sanity when using internal reference links.
 */

const UnderlineBtn = ({
  href,
  target = "_self",
  variant = "normal",
  className = "",
  onClick,
}) => {
  const lenis = useLenis();

  // Determine link type
  const isExternal = href.startsWith("http");
  const isAnchor = href.startsWith("#");
  const isMailto = href.startsWith("mailto:");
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
    normal: {
      btn: "after:scale-x-100 hover:after:scale-x-0",
      label: "text-black",
    },
    inverse: {
      btn: "after:scale-x-0 hover:after:scale-x-100",
      label: "text-black",
    },
  }[variant];

  const baseStyles =
    "relative after:content-[''] after:absolute after:bottom-[-0.25rem] after:left-0 after:w-full after:h-[1px] after:origin-bottom-left after:bg-color-3  after:transition-transform after:duration-250 after:ease-inOutQuad";

  const commonProps = {
    className: `${baseStyles} ${styling.btn} ${className}`,
    onClick: handleClick,
    title: label,
    "data-cursor": "-pointer",
  };

  if (isButton) {
    return (
      <button type="button" {...commonProps}>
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
        <span className={styling.label}>{label}</span>
      </a>
    );
  }

  // Internal Next.js route
  return (
    <Link href={href} {...commonProps}>
      <span className={styling.label}>{label}</span>
    </Link>
  );
};

export default UnderlineBtn;
