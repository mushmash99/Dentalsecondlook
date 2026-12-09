"use client";

import { useEffect, useRef, useState } from "react";
import { INTRO_VIDEO_ENABLED, introVideo } from "@/config/site";

/**
 * Compact intro player. Renders nothing until INTRO_VIDEO_ENABLED is true.
 * It does not autoplay. Playback starts only from the play button.
 */
export function IntroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!INTRO_VIDEO_ENABLED) return null;

  function play() {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    void video.play();
  }

  return (
    <figure className="mt-6 w-full min-w-0 md:max-w-[22.5rem]">
      <div className="relative overflow-hidden rounded-[1rem] bg-[#1c2433] shadow-[0_10px_28px_rgba(22,32,54,0.12)]">
        <video
          ref={videoRef}
          className="aspect-video w-full bg-black"
          controls
          playsInline
          preload="metadata"
          poster={introVideo.poster}
          onPlay={() => setStarted(true)}
        >
          {introVideo.webm ? <source src={introVideo.webm} type="video/webm" /> : null}
          <source src={introVideo.mp4} type="video/mp4" />
          {introVideo.captions ? (
            <track kind="captions" src={introVideo.captions} srcLang="en" label="English" default />
          ) : null}
        </video>
        {hydrated && !started ? (
          <button
            type="button"
            onClick={play}
            className="absolute inset-0 flex items-center justify-center"
            aria-label="Play introduction from Dr. Dan Streitz"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-white text-foreground shadow-[0_8px_20px_rgba(0,0,0,0.28)]">
              <PlayIcon />
            </span>
          </button>
        ) : null}
      </div>
      <figcaption className="mt-2 text-sm text-muted-foreground">A quick hello from Dr. Dan Streitz</figcaption>
    </figure>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="ml-0.5 size-6" aria-hidden="true">
      <path d="M8 5.5v13l11-6.5-11-6.5z" fill="currentColor" />
    </svg>
  );
}
