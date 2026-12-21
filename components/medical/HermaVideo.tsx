import { hermaVideo } from "@/lib/medical/videos";
import HermaPlayer from "./HermaPlayer";
import "./medical.css";

/**
 * Herma Thompson's testimonial.
 * With a YouTube id in lib/medical/videos.ts: a click-to-load video (the player
 * only loads when someone presses play). Without one: her quote, in the same space.
 */
export default function HermaVideo({ intro }: { intro?: string }) {
  const v = hermaVideo;

  return (
    <section className="mx-herma" aria-labelledby="herma-h">
      <div className="wrap mx-herma__grid">
        <div className="mx-herma__copy">
          <p className="mx-kicker">Watch</p>
          <h2 id="herma-h">“{v.quote}”</h2>
          <p className="mx-herma__by">
            <strong>{v.name}</strong>
            <span>{v.practice}</span>
          </p>
          {intro && <p className="mx-herma__intro">{intro}</p>}
          <details className="mx-herma__transcript">
            <summary>Read the transcript</summary>
            <p>{v.transcript}</p>
          </details>
        </div>

        <div className="mx-herma__media">
          <HermaPlayer />
        </div>
      </div>
    </section>
  );
}
