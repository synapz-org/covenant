"use client";

import Infinite from "@/components/Sections/Infinite";
import InfiniteVertical from "@/components/Sections/InfiniteVertical";

import useWindowSize from "@/hooks/useWindowSize";

export default function Sections({ data }) {
  const { width } = useWindowSize();
  const isMobile = width < 768;

  return isMobile ? <InfiniteVertical data={data} /> : <Infinite data={data} />;
}
