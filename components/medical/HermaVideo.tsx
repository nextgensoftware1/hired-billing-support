"use client";

import { useState } from "react";
import { hermaVideo } from "@/lib/medical/videos";
import "./medical.css";

/**
 * Herma Thompson's testimonial.
 * With a YouTube id in lib/medical/videos.ts: a click-to-load video (the player
 * only loads when someone presses play). Without one: her quote, in the same space.
 */
export default function HermaVideo({ intro }: { intro?: string }) {
  const [playing, setPlaying] = useState(false);
  const v = hermaVideo;
  const hasVideo = Boolean(v.youtubeId);

  return (
    <section className="mx-herma" aria-labelledby="herma-h">
      <div className="wrap mx-herma__grid">
        <div className="mx-herma__copy">
          <p className="mx-kicker">{hasVideo ? "Watch" : "In her words"}</p>
          <h2 id="herma-h">“{v.quote}”</h2>
          <p className="mx-herma__by">
            <strong>{v.name}</strong>
            <span>{v.practice}</span>
          </p>
          {intro && <p className="mx-herma__intro">{intro}</p>}
        </div>

        <div className="mx-herma__media">
          {hasVideo && playing ? (
            <div className="mx-herma__frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
                title={`${v.name} on working with HBS`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : hasVideo ? (
            <button
              type="button"
              className="mx-herma__frame mx-herma__poster"
              onClick={() => setPlaying(true)}
              aria-label={`Play video: ${v.name} on working with HBS`}
              style={{ backgroundImage: `url(https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg)` }}
            >
              <span className="mx-herma__play" aria-hidden="true">
                <svg width="30" height="30" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#0A1628" /></svg>
              </span>
              {v.duration && <span className="mx-herma__dur" aria-hidden="true">{v.duration}</span>}
            </button>
          ) : (
            <div className="mx-herma__frame mx-herma__card" aria-hidden="true">
              <span className="mx-herma__initials">HT</span>
              <span className="mx-herma__wave">
                {Array.from({ length: 28 }, (_, i) => <i key={i} style={{ height: `${20 + Math.abs(Math.sin(i * 1.7)) * 70}%` }} />)}
              </span>
              <span className="mx-herma__role">Psychiatric nurse practitioner</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
