"use client";

import { useRef, useState } from "react";
import { hermaVideo } from "@/lib/medical/videos";

/**
 * Herma Thompson's video as a compact player. Nothing downloads until someone
 * presses play (preload="none"), so the page stays fast.
 */
export default function HermaPlayer() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const v = hermaVideo;
  const play = () => {
    setStarted(true);
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  };
  return (
    <div className="hp">
      <video
        ref={ref}
        className="hp__video"
        src={v.src}
        preload="none"
        controls={started}
        playsInline
        aria-label={`${v.name} talks about working with HBS`}
      />
      {!started && (
        <button type="button" className="hp__cover" onClick={play} aria-label={`Play video: ${v.name} on working with HBS`}>
          <span className="hp__initials" aria-hidden="true">HT</span>
          <span className="hp__play" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#0A1628" /></svg>
          </span>
          <span className="hp__label" aria-hidden="true">
            <strong>Watch Herma&apos;s story</strong>
            <span>{v.practice}</span>
          </span>
        </button>
      )}
    </div>
  );
}
