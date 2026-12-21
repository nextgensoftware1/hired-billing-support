"use client";

import { useRef, useState } from "react";
import { ruthVideo } from "@/lib/dental/hub";

/**
 * Click-to-load local video player. The full video is not downloaded until
 * someone presses play.
 */
export default function RuthVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const v = ruthVideo;

  const play = () => {
    setStarted(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  };

  return (
    <div className="ruthv__frame">
      <video
        ref={ref}
        className="ruthv__video"
        src={v.src}
        poster={v.poster}
        preload="none"
        controls={started}
        playsInline
        aria-label={v.title}
      >
        <track kind="captions" src={v.captions} srcLang="en" label="English" default />
      </video>
      {!started && (
        <button
          type="button"
          className="ruthv__cover"
          onClick={play}
          aria-label={`Play video: ${v.title}`}
        >
          <span className="ruth__play" style={{ width: 88, height: 88 }}>
            <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#0A1628" /></svg>
          </span>
          <span className="ruthv__duration" aria-hidden="true">{v.durationLabel}</span>
        </button>
      )}
    </div>
  );
}
