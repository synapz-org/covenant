"use client";

/**
 * Figure component props:
 * @param {string} [className] - Additional CSS classes for the figure element
 * @param {string} [ratio] - Aspect ratio of the image (e.g., '5/3')
 * @param {object} [image] - Image object from Sanity
 * @param {string} [sizes] - Image sizes for responsive design (e.g., '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw')
 * @param {number} [width] - Width of the image
 * @param {number} [height] - Height of the image
 * @param {boolean} [priority] - Priority for the figure element (optional)
 * @param {boolean} [getRatio] - Get ratio for the figure element (optional)
 * @param {object} [ref] - Ref for the figure element (optional)
 */

import Image from "next/image";
import { motion } from "motion/react";
import { forwardRef } from "react";
import { light } from "@/lib/blurHash";

const Figure = forwardRef(
  (
    {
      className,
      ratio = "16/9",
      image,
      sizes,
      width,
      height,
      variants,
      layoutId = null,
      initial,
      animate,
      exit,
      whileHover,
      whileTap,
      transition,
      layout = false,
      priority = false,
      alt,
    },
    ref,
  ) => {
    return (
      <motion.figure
        className={className}
        style={{ position: "relative", aspectRatio: ratio }}
        variants={variants}
        layoutId={layoutId}
        initial={initial}
        animate={animate}
        exit={exit}
        transition={transition}
        layout={layout}
        whileHover={whileHover}
        whileTap={whileTap}
        ref={ref}
      >
        <Image
          src={image}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          style={{ objectFit: "cover", width: "100%", height: "100%" }}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          placeholder="blur"
          blurDataURL={light}
        />
      </motion.figure>
    );
  },
);

Figure.displayName = "Figure";

export default Figure;
