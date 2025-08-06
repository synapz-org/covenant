"use client";

import useWindowSize from "@/hooks/useWindowSize";
import { useTheme } from "@/lib/themeStore";
import { motion } from "motion/react";
import { useRef, useEffect } from "react";

import "@vidstack/react/player/styles/base.css";
import "@vidstack/react/player/styles/plyr/theme.css";

import { MediaPlayer, MediaProvider, Poster } from "@vidstack/react";

export default function VideoPlayerLoop({
  video,
  videoDark,
  mobileVideo,
  mobileVideoDark,
  posterLight,
  posterDark,
  className = "",
}) {
  const playerRef = useRef(null);
  const playerDarkRef = useRef(null);
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const { theme } = useTheme();

  // Determine sources
  const desktopLight = video;
  const desktopDark = videoDark || video;
  const mobileLight = mobileVideo || video;
  const mobileDark = mobileVideoDark || videoDark || mobileVideo || video;

  const showDark = theme === "dark" && videoDark;

  useEffect(() => {
    setTimeout(() => {
      playerRef.current?.startLoading();
      playerDarkRef.current?.startLoading();
    }, 1400); // 1.4 second delay
  }, []);

  // If you want to pause the hidden video, you can use refs and effect, but for simplicity, both play muted/looped.

  return (
    <>
      {/* Light video */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showDark ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="h-full w-full"
      >
        <MediaPlayer
          playsInline
          loop
          autoPlay
          muted
          src={isMobile ? mobileLight : desktopLight}
          load="custom"
          posterLoad="eager"
          className={`[&_video]:h-full [&_video]:w-full [&_video]:!object-cover ${className}`}
          ref={playerRef}
        >
          <MediaProvider>
            {posterLight && (
              <Poster
                className="absolute left-1/2 top-1/2 h-[100svh] w-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-100 transition-opacity delay-250 duration-650 media-started:opacity-0"
                src={posterLight}
                alt="Video poster light"
              />
            )}
          </MediaProvider>
        </MediaPlayer>
      </motion.div>
      {/* Dark video */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showDark ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="h-full w-full"
      >
        <MediaPlayer
          playsInline
          loop
          autoPlay
          muted
          src={isMobile ? mobileDark : desktopDark}
          load="custom"
          posterLoad="eager"
          className={`[&_video]:h-full [&_video]:w-full [&_video]:!object-cover ${className}`}
          ref={playerDarkRef}
        >
          <MediaProvider>
            {posterDark && (
              <Poster
                className="absolute left-1/2 top-1/2 h-[100svh] w-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-100 transition-opacity delay-250 duration-650 media-started:opacity-0"
                src={posterDark}
                alt="Video poster dark"
              />
            )}
          </MediaProvider>
        </MediaPlayer>
      </motion.div>
    </>
  );
}
