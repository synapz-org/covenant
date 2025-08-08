"use client";

import { Suspense } from "react";
import VideoPlayerLoop from "@/objects/VideoPlayerLoop";
import { motion } from "framer-motion";

export default function Video({ data }) {
  const variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { type: "tween", duration: 0.6, ease: "easeOut", delay: 1.6 },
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
        />
      </motion.div>
    </Suspense>
  );
}
