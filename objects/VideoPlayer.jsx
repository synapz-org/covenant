"use client";

import useWindowSize from "@/hooks/useWindowSize";

import "@vidstack/react/player/styles/base.css";
import "@vidstack/react/player/styles/plyr/theme.css";

import { MediaPlayer, MediaProvider, Poster } from "@vidstack/react";
import {
  PlyrLayout,
  plyrLayoutIcons,
} from "@vidstack/react/player/layouts/plyr";

export default function VideoPlayer({
  video,
  mobileVideo,
  poster,
  className = "",
}) {
  const { width } = useWindowSize();
  const isMobile = width < 768;

  function onPlaying() {
    console.log(
      "playing - ",
      "see more events here:",
      "https://vidstack.io/docs/player/components/core/player/?styling=css#mediaplayer.callbacks",
    );
  }

  // Return null while fetching video source
  if (!video) {
    return <div className="text-[red]">No video</div>;
  }

  return (
    <MediaPlayer
      playsInline
      src={isMobile && mobileVideo ? mobileVideo : video}
      load="visible"
      posterLoad="visible"
      onPlaying={onPlaying}
      className={` ${className} aspect-1 [--plyr-border-radius:0] [--plyr-color-main:theme(colors.blue.500)] md:aspect-16/9`}
    >
      <MediaProvider>
        {poster && (
          <Poster
            className="absolute inset-0 opacity-100 delay-300 duration-300 media-started:opacity-0"
            src={poster}
            alt="Video poster"
          />
        )}
      </MediaProvider>
      <PlyrLayout
        icons={plyrLayoutIcons}
        clickToPlay
        slots={{
          settings: null,
          pipButton: null,
        }}
      />
    </MediaPlayer>
  );
}
