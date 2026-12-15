"use client";

import { useState } from "react";
import { ruthVideo } from "@/lib/dental/hub";

/**
 * Click-to-load YouTube player. Only a thumbnail and a button load with the
 * page; the YouTube player loads when someone presses play. Keeps the page fast.
 */
export default function RuthVideo() {
  const [playing, setPlaying] = useState(false);
  const v = ruthVideo;

  if (playing && v.youtubeId) {
    return (
      <div className="ruthv__frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
          title={v.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="ruthv__frame ruthv__poster"
      onClick={() => setPlaying(true)}
      aria-label={`Play video: ${v.title}`}
      style={{ backgroundImage: `url(${v.thumbnail})` }}
    >
      <span className="ruth__play" style={{ width: 88, height: 88 }}>
        <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#0A1628" /></svg>
      </span>
      <span className="ruthv__duration" aria-hidden="true">{v.durationLabel}</span>
    </button>
  );
}
