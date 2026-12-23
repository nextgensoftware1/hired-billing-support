// Drop-in section for the live Dental page (/dental). Every "Watch her story" link
// points to /dental#dr-ruth, so this section must keep id="dr-ruth".
// Uses the video file already on the server: /pricing/Dr_Parkin_casestudy.mp4
import StoryVideo from "@/components/stories/StoryVideo";
import "@/components/stories/stories.css";

export default function DrRuthVideo() {
  return (
    <section id="dr-ruth" className="ruthv" aria-labelledby="ruthv-h" style={{ scrollMarginTop: 110 }}>
      <div className="wrap ruthv__grid">
        <div>
          <p className="st-kicker" style={{ color: "var(--signal)" }}>Hear it from a dentist</p>
          <h2 id="ruthv-h">“The support they gave me is priceless.”</h2>
          <p className="ruthv__by"><strong>Dr. Ruth Parkin-Edwin, DMD, MS</strong> Periodontist, Edwin Dental Specialists</p>
          <dl className="ruthv__nums">
            <div><dd>$1.2M</dd><dt>in unpaid claims recovered</dt></div>
            <div><dd>$700K</dd><dt>saved on staffing</dt></div>
            <div><dd>+30%</dd><dt>more patients</dt></div>
          </dl>
          <a className="ruthv__link" href="/case-study/dr-ruth-parkin-edwin">Read her full story →</a>
        </div>
        <StoryVideo src="/pricing/Dr_Parkin_casestudy.mp4" poster="/pricing/dr-parkin-casestudy-poster.jpg" name="Dr. Ruth Parkin-Edwin, DMD, MS" initials="RP" caption="Edwin Dental Specialists · full story" size="lg" />
      </div>
      <style>{`
        .ruthv { padding: 64px 0; background: linear-gradient(160deg, #0A1628, #13283A); color: #fff; }
        .ruthv__grid { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 48px; align-items: center; }
        .ruthv h2 { margin: 0; font-family: var(--serif); font-style: italic; font-weight: 500; font-size: clamp(30px, 3.4vw, 44px); line-height: 1.15; color: #fff; }
        .ruthv__by { margin: 14px 0 0; font-size: 15px; color: var(--on-dark); }
        .ruthv__by strong { color: #fff; margin-right: 6px; }
        .ruthv__nums { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 26px 0 0; }
        .ruthv__nums dd { margin: 0; font-family: var(--serif); font-size: 36px; font-weight: 600; color: var(--signal); line-height: 1; }
        .ruthv__nums dt { margin-top: 6px; font-size: 13px; color: var(--on-dark); }
        .ruthv__link { display: inline-block; margin-top: 22px; color: var(--signal); font-weight: 700; }
        @media (max-width: 900px) { .ruthv__grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
