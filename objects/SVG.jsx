"use client";

/**
 * Figure component props:
 * @param {string} [className] - Additional CSS classes for the figure element
 * @param {object} [image] - Image object from Sanity
 * @param {number} [width] - Width of the image
 * @param {number} [height] - Height of the image
 * @param {object} [ref] - Ref for the figure element (optional)
 */

import { forwardRef } from "react";

const SVG = forwardRef(({ className = "", src, width, height, alt }, ref) => {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      ref={ref}
      className={className}
    />
  );
});

SVG.displayName = "SVG";

export default SVG;
