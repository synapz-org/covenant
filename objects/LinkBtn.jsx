"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";

/**
 * PrimaryBtn Component
 *
 * Dynamically renders a button as an anchor, internal link, or external link.
 * Fetches slug from Sanity when using internal reference links.
 */

const LinkBtn = ({
  href,
  label,
  variant = "primary",
  target = "_self",
  className = "",
  onClick,
}) => {
  const lenis = useLenis();
  const pathname = usePathname();

  const isActive = pathname === href;

  // Determine link type
  const isAnchor = href.startsWith("#");
  const isMailto = href.startsWith("mailto:");
  const isButton = !href;
  const isExternal = href.startsWith("http");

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
      btn: "bg-black",
      label: `text-white ${isActive && "!text-black-500 dark:!text-white-500"}`,
    },
    secondary: {
      btn: "bg-white",
      label: "text-black",
    },
  }[variant];

  const commonProps = {
    className: `${styling.btn} ${className} `,
    onClick: handleClick,
    title: label,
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

export default LinkBtn;
