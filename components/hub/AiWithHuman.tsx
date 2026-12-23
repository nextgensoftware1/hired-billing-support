import { hub } from "@/lib/dental/dental-main-page";

/** "AI with humans": each job shown as AI's first pass, then the person who acts. */
export default function AiWithHuman() {
  const a = hub.ai;
  return (
    <section className="hub-ai" aria-labelledby="ai-heading">
      <div className="wrap">
        <div className="hub-ai__head">
          <h2 id="ai-heading">{a.heading}</h2>
          <p>{a.intro}</p>
        </div>
        <div className="hub-ai__table" role="table" aria-label="How AI and people share the work">
          <div className="hub-ai__row hub-ai__row--head" role="row">
            <span role="columnheader">The job</span>
            <span role="columnheader"><span className="who who--ai">AI</span> First pass</span>
            <span role="columnheader"><span className="who who--human">HBS</span> Your person</span>
          </div>
          {a.rows.map((r) => (
            <div key={r.task} className="hub-ai__row" role="row">
              <span role="rowheader" className="hub-ai__task">{r.task}</span>
              <span role="cell" className="hub-ai__ai">{r.ai}</span>
              <span role="cell" className="hub-ai__human">{r.human}</span>
            </div>
          ))}
        </div>
        <p className="hub-ai__privacy">{a.privacy}</p>
      </div>
    </section>
  );
}
