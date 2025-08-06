"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";
import { motion } from "motion/react";

/**
 * SecondaryBtn Component
 *
 * Dynamically renders a button as an anchor, internal link, or external link.
 * Fetches slug from Sanity when using internal reference links.
 */

const SecondaryBtn = ({
  href,
  target = "_self",
  variant = "primary",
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
    primary: {
      btn: "bg-black",
      label: "text-white",
    },
    secondary: {
      btn: "bg-white",
      label: "text-black",
    },
  }[variant];

  const commonProps = {
    className: `${styling.btn} ${className}`,
    onClick: handleClick,
    title: label,
    "data-cursor": "-pointer",
  };

  if (isButton) {
    return (
      <motion.button type="button" {...commonProps} whileTap={{ scale: 0.95 }}>
        <span className={styling.label}>{label}</span>
      </motion.button>
    );
  }

  if (isExternal || isMailto || isAnchor) {
    return (
      <motion.a
        {...commonProps}
        href={href}
        target={target}
        rel={isExternal ? "noopener noreferrer" : undefined}
        whileTap={{ scale: 0.95 }}
      >
        <span className={styling.label}>{label}</span>
      </motion.a>
    );
  }

  // Internal Next.js route
  return (
    <motion.div whileTap={{ scale: 0.95 }} className="inline-block">
      <Link href={href} {...commonProps}>
        <span className={styling.label}>{label}</span>
      </Link>
    </motion.div>
  );
};

export default SecondaryBtn;
