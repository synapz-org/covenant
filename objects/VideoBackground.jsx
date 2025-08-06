"use client";

import "@vidstack/react/player/styles/base.css";
import "@vidstack/react/player/styles/plyr/theme.css";

import { MediaPlayer, MediaProvider } from "@vidstack/react";

export default function VideoBackground({ video, className = "" }) {
  // Return null while fetching video source
  if (!video) {
    return <div className="text-[red]">No video</div>;
  }

  return (
    <MediaPlayer
      playsInline
      muted
      loop
      autoPlay
      src={video}
      load="idle"
      className={`${className} inset-center !absolute`}
    >
      <MediaProvider className="opacity-0 duration-950 media-started:opacity-100" />
    </MediaPlayer>
  );
}
