"use client";

import useWindowSize from "@/hooks/useWindowSize";
import { useTheme } from "@/lib/themeStore";
import { motion } from "motion/react";
import { useRef, useEffect, useState } from "react";

import "@vidstack/react/player/styles/base.css";
import "@vidstack/react/player/styles/plyr/theme.css";

import { MediaPlayer, MediaProvider, Poster } from "@vidstack/react";

export default function VideoPlayerLoop({
  video,
  videoDark,
  mobileVideo,
  mobileVideoDark,
  className = "",
  playing = true,
  posterDark,
  posterLight,
}) {
  const playerRef = useRef(null);
  const playerDarkRef = useRef(null);
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const { theme } = useTheme();
  const [isReady, setIsReady] = useState(false);

  // Track readiness for each player
  const [isLightReady, setIsLightReady] = useState(false);
  const [isDarkReady, setIsDarkReady] = useState(false);

  // Handler for can-play event
  const handleCanPlay = () => setIsReady(true);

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
    }, 3000);
  }, []);

  // --- Play/Pause effect ---
  useEffect(() => {
    if (isLightReady) {
      if (playing) {
        playerRef.current?.play();
      } else {
        playerRef.current?.pause();
      }
    }
    if (isDarkReady) {
      if (playing) {
        playerDarkRef.current?.play();
      } else {
        playerDarkRef.current?.pause();
      }
    }
  }, [playing, isLightReady, isDarkReady]);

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
          muted
          src={isMobile ? mobileLight : desktopLight}
          load="custom"
          className={`aspect-1 [&_video]:h-full [&_video]:w-auto [&_video]:!object-cover [&_video]:mix-blend-darken ${className}`}
          ref={playerRef}
          onCanPlay={() => setIsLightReady(true)}
        >
          <MediaProvider className="bg-white-0 transition-colors duration-250 dark:bg-black-1000">
            {posterLight && (
              <Poster
                className="absolute left-1/2 top-1/2 aspect-1 h-auto w-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-100 mix-blend-darken transition-opacity delay-250 duration-650 media-started:opacity-0"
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
          muted
          src={isMobile ? mobileDark : desktopDark}
          load="custom"
          posterLoad="eager"
          className={`aspect-1 [&_video]:h-full [&_video]:w-full [&_video]:!object-cover [&_video]:mix-blend-lighten ${className}`}
          ref={playerDarkRef}
          onCanPlay={() => setIsDarkReady(true)}
        >
          <MediaProvider className="bg-white-0 transition-colors duration-250 dark:bg-black-1000">
            {posterDark && (
              <Poster
                className="absolute left-1/2 top-1/2 aspect-1 h-auto w-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-100 mix-blend-lighten transition-opacity delay-250 duration-650 media-started:opacity-0"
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
