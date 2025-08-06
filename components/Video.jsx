"use client";

import { Suspense } from "react";
import VideoPlayerLoop from "@/objects/VideoPlayerLoop";
import { motion } from "framer-motion";

export default function Video({ data }) {
  const variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        type: "tween",
        duration: 0.8,
        ease: "easeOut",
        delay: 1.8,
      },
    },
  };

  return (
    <Suspense fallback={null}>
      <motion.div variants={variants} initial="hidden" animate="visible">
        <VideoPlayerLoop
          video={data.hero.video}
          videoDark={data.hero.videoDark}
          posterLight={data.hero.posterLight}
          posterDark={data.hero.posterDark}
          className="!absolute left-1/2 top-1/2 !z-0 h-[100svh] w-full -translate-x-1/2 -translate-y-1/2"
        />
      </motion.div>
    </Suspense>
  );
}
