"use client";

import { Suspense } from "react";
import VideoPlayerLoop from "@/objects/VideoPlayerLoop";
import { motion } from "framer-motion";
import useWindowSize from "@/hooks/useWindowSize";

export default function Video({ data, playing }) {
  const { width } = useWindowSize();
  const isMobile = width < 768;

  const playingVideo = isMobile ? true : playing;

  const variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 0.6,
      transition: { type: "tween", duration: 0.6, ease: "easeOut", delay: 2.2 },
    },
  };

  return (
    <Suspense fallback={null}>
      <motion.div
        variants={variants}
        className="grid-area-1 relative z-0 w-full"
      >
        <VideoPlayerLoop
          video={data.videoLight}
          videoDark={data.videoDark}
          className="!absolute left-1/2 top-1/2 !z-0 h-auto w-full -translate-x-1/2 -translate-y-1/2 sm:scale-[0.9]"
          playing={playingVideo}
        />
      </motion.div>
    </Suspense>
  );
}
