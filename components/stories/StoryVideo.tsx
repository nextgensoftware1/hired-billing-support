"use client";

import { useRef, useState } from "react";

/**
 * A client video that loads nothing until someone presses play.
 * Uses the video files already on the site (/pricing/*.mp4).
 */
export default function StoryVideo({
  src,
  poster,
  captionTrack,
  name,
  initials,
  label,
  caption,
  size = "md",
}: {
  src: string;
  poster: string;
  captionTrack?: string;
  name: string;
  initials: string;
  label?: string;
  caption?: string;
  size?: "md" | "lg";
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [failed, setFailed] = useState(false);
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
    <div className={`sv sv--${size}`}>
      <video
        ref={ref}
        className="sv__video"
        src={src}
        poster={poster}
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
        aria-label={`${name} talks about working with HBS`}
      >
        {captionTrack && <track kind="captions" src={captionTrack} srcLang="en" label="English captions" default />}
      </video>
      {!hasPlayed && (
        <button
          type="button"
          className="sv__cover"
          onClick={play}
          aria-label={`Play video: ${name}`}
          style={{
            backgroundImage: `linear-gradient(0deg, rgba(10, 22, 40, .72), rgba(10, 22, 40, .08) 62%), url("${poster}")`,
          }}
        >
          <span className="sv__initials" aria-hidden="true">{initials}</span>
          <span className="sv__play" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#0A1628" /></svg>
          </span>
          <span className="sv__meta" aria-hidden="true">
            <strong>{name}</strong>
            {caption && <span>{caption}</span>}
          </span>
          {label && <span className="sv__len" aria-hidden="true">{label}</span>}
          {failed && <span className="sv__error" role="status">Video could not load. Select to try again.</span>}
        </button>
      )}
    </div>
  );
}
