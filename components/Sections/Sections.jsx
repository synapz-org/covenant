"use client";

import Infinite from "@/components/Sections/Infinite";
import InfiniteVertical from "@/components/Sections/InfiniteVertical";
import Container from "@/components/Sections/Container";

import useWindowSize from "@/hooks/useWindowSize";

export default function Sections({ data }) {
  const { width } = useWindowSize();
  const isMobile = width < 768;

  // If you want Infinite scroll on mobile, use InfiniteVertical instead of Container
  // Remove md: classes from Container and the flex-col

  return isMobile ? <Container data={data} /> : <Infinite data={data} />;
}
