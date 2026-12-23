"use client";

import { useState } from "react";
import { hermaVideo } from "@/lib/medical/videos";
import StoryVideo from "@/components/stories/StoryVideo";
import "@/components/stories/stories.css";
import "./medical.css";

/**
 * Herma Thompson's testimonial.
 * Uses the local testimonial video unless a YouTube id is configured.
 */
export default function HermaVideo({ intro }: { intro?: string }) {
  const [playing, setPlaying] = useState(false);
  const v = hermaVideo;
  const hasVideo = Boolean(v.youtubeId || v.src);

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
          ) : v.youtubeId ? (
            <button
              type="button"
              className="mx-herma__frame mx-herma__poster"
              onClick={() => setPlaying(true)}
              aria-label={`Play video: ${v.name} on working with HBS`}
              style={{ backgroundImage: `url(https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg), url("${v.poster}")` }}
            >
              <span className="mx-herma__play" aria-hidden="true">
                <svg width="30" height="30" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#0A1628" /></svg>
              </span>
              {v.duration && <span className="mx-herma__dur" aria-hidden="true">{v.duration}</span>}
            </button>
          ) : (
            <StoryVideo src={v.src} poster={v.poster} name={v.name} initials="HT" caption={v.practice} size="lg" />
          )}
        </div>
      </div>
    </section>
  );
}
