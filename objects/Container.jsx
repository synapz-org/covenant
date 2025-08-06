"use client";

import { forwardRef } from "react";
import { motion } from "motion/react";

/**
 * Container component props:
 * @param {string} [tag='div'] - HTML tag to use for the container element
 * @param {('1'|'2'|'3'|'full')} [container='1'] - Container size variant
 * @param {boolean} [padding=false] - Whether to add padding to the container
 * @param {string} [id] - Optional ID for the container element
 * @param {string} [className] - Additional CSS classes for the container
 * @param {object} [variants] - Variants for the container element (optional)
 * @param {object} [initial] - Initial state for the container element (optional)
 * @param {object} [animate] - Animate state for the container element (optional)
 * @param {object} [exit] - Exit state for the container element (optional)
 */

const Container = forwardRef(({ children, ...props }, ref) => {
  const {
    tag: Tag = "section",
    container,
    padding,
    id,
    className,
    variants = null,
    initial = null,
    animate = null,
    exit = null,
  } = props;

  // Container padding
  let paddingClasses = {
    true: "px-container-sm md:px-container-md xl:px-container-xl",
    false: "",
  }[padding];

  // Container max width
  let containerWidthClasses = {
    1: "max-w-container-1",
    false: "w-full",
  }[container];

  const containerClasses = `mx-auto w-full ${paddingClasses} ${containerWidthClasses}`;

  return (
    <Tag
      className={`relative ${className}`}
      {...(id ? { id: id } : {})}
      ref={ref}
    >
      <motion.div
        className={containerClasses}
        variants={variants}
        initial={initial}
        animate={animate}
        exit={exit}
      >
        {children}
      </motion.div>
    </Tag>
  );
});

Container.displayName = "Container";

export default Container;

/**
 * Usage example:
 * <Container name="header" tag="nav" container="2" padding>
 *   <OtherComponents />
 * </Container>
 *
 * This will create a Container component with:
 * - A custom class name 'header'
 * - Using the 'nav' HTML tag
 * - Size variant '2'
 * - Padding enabled
 * - Other components as children
 */
