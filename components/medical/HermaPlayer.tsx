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
  const [hasPlayed, setHasPlayed] = useState(false);
  const [failed, setFailed] = useState(false);
  const v = hermaVideo;
  const play = () => {
    setFailed(false);
    setStarted(true);
    void ref.current?.play().catch(() => {
      setStarted(false);
      setHasPlayed(false);
      setFailed(true);
    });
  };
  return (
    <div className="hp">
      <video
        ref={ref}
        className="hp__video"
        src={v.src}
        poster={v.poster}
        preload="none"
        controls={started}
        playsInline
        onPlaying={() => {
          setHasPlayed(true);
          setFailed(false);
        }}
        onError={() => {
          setStarted(false);
          setHasPlayed(false);
          setFailed(true);
        }}
        aria-label={`${v.name} talks about working with HBS`}
      >
        <track kind="captions" src={v.captions} srcLang="en" label="English captions" default />
      </video>
      {!hasPlayed && (
        <button
          type="button"
          className="hp__cover"
          onClick={play}
          aria-label={`Play video: ${v.name} on working with HBS`}
          style={{
            backgroundImage: `linear-gradient(0deg, rgba(10, 22, 40, .72), rgba(10, 22, 40, .08) 62%), url("${v.poster}")`,
          }}
        >
          <span className="hp__initials" aria-hidden="true">HT</span>
          <span className="hp__play" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#0A1628" /></svg>
          </span>
          <span className="hp__label" aria-hidden="true">
            <strong>Watch Herma&apos;s story</strong>
            <span>{v.practice}</span>
          </span>
          {failed && <span className="hp__error" role="status">Video could not load. Select to try again.</span>}
        </button>
      )}
      <details className="hp__transcript">
        <summary>Read the transcript</summary>
        <p>{v.transcript}</p>
      </details>
    </div>
  );
}
