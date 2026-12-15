import Link from "next/link";
import { links } from "@/lib/dental/links";

/** Six services, each with a small picture of the actual work. Tiles differ in size on purpose. */

function VerifyArt() {
  return (
    <dl className="art art--note">
      <div><dt>Max remaining</dt><dd>$1,080</dd></div>
      <div><dt>Bitewings</dt><dd className="ok">due 06/14</dd></div>
      <div><dt>Missing tooth</dt><dd className="bad">clause applies</dd></div>
    </dl>
  );
}

function ClaimArt() {
  return (
    <div className="art art--claim">
      <p className="art__code">D2740, crown on #30</p>
      <p className="art__chips">
        <span className="chip chip--ok">Pre-op X-ray</span>
        <span className="chip chip--ok">Narrative</span>
        <span className="chip chip--ok">Prior date</span>
      </p>
      <ol className="art__track">
        <li className="is-done">Completed <span>Mon</span></li>
        <li className="is-done">Checked <span>Mon</span></li>
        <li className="is-done">Sent <span>Tue</span></li>
        <li className="is-now">Accepted <span>Wed</span></li>
      </ol>
    </div>
  );
}

function AgingArt() {
  const bars = [
    { label: "0–30", before: 38, after: 52 },
    { label: "31–60", before: 26, after: 28 },
    { label: "61–90", before: 18, after: 12 },
    { label: "90+", before: 30, after: 8 },
  ];
  return (
    <figure className="art art--aging" aria-label="Example: share of AR in each column before and after">
      {bars.map((b) => (
        <div key={b.label} className="aging__col">
          <span className="aging__pair">
            <span className="aging__bar aging__bar--before" style={{ height: `${b.before * 2}px` }} />
            <span className="aging__bar aging__bar--after" style={{ height: `${b.after * 2}px` }} />
          </span>
          <span className="aging__label">{b.label}</span>
        </div>
      ))}
      <figcaption className="aging__key"><span className="k k--before" />Before <span className="k k--after" />After, example office</figcaption>
    </figure>
  );
}

function PpoArt() {
  return (
    <dl className="art art--ppo">
      <div><dt>Expected</dt><dd>$432.50</dd></div>
      <div><dt>Paid</dt><dd>$389.00</dd></div>
      <div className="ppo__short"><dt>Short</dt><dd>$43.50</dd></div>
    </dl>
  );
}

function CallArt() {
  return (
    <div className="art art--call">
      <p className="bubble bubble--missed">Missed call at 12:31 pm</p>
      <p className="bubble bubble--answered">Answered as your office. Booked for Thursday 10:30.</p>
    </div>
  );
}

function FollowArt() {
  const days = ["Day 1", "Day 3", "Day 10", "Day 30"];
  return (
    <ol className="art art--follow">
      {days.map((d, i) => (
        <li key={d} className={i === 2 ? "is-booked" : ""}>
          <span className="dot" />
          {d}
          {i === 2 && <span className="booked">Booked</span>}
        </li>
      ))}
    </ol>
  );
}

const tiles = [
  { link: links.verification, said: "I've been on hold for half an hour just to check one patient's benefits.", Art: VerifyArt, size: "wide" },
  { link: links.billing, said: "We sent the claim. I have no idea if it was paid, pending or denied.", Art: ClaimArt, size: "tall" },
  { link: links.ppo, said: "We just write off the PPO difference. Is that even right?", Art: PpoArt, size: "small" },
  { link: links.frontDesk, said: "We missed four new-patient calls during the lunch rush.", Art: CallArt, size: "small" },
  { link: links.ar, said: "The 90-day column keeps growing and nobody has time to call on it.", Art: AgingArt, size: "half" },
  { link: links.treatment, said: "Half our treatment plans never get scheduled.", Art: FollowArt, size: "half" },
];

export default function ServiceBento() {
  return (
    <ul className="bento">
      {tiles.map(({ link, said, Art, size }) => (
        <li key={link.href} className={`bento__tile bento__tile--${size}`}>
          <Link href={link.href} className="bento__link">
            <Art />
            <blockquote className="bento__said">“{said}”</blockquote>
            <h3 className="bento__name">{link.name}</h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}
