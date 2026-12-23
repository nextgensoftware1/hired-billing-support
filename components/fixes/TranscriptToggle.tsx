/**
 * Fix: "Read the transcript" on the Dental page had no link.
 * Paste Dr. Ruth's transcript into `text` (one paragraph per line).
 *
 * Usage: <TranscriptToggle text={RUTH_TRANSCRIPT} />
 * If you don't have the transcript yet, don't render it (and remove the old button).
 */
export default function TranscriptToggle({ text, label = "Read the transcript" }: { text: string; label?: string }) {
  if (!text.trim()) return null;
  return (
    <details className="fx-transcript">
      <summary>{label}</summary>
      {text.trim().split(/\n+/).map((p, i) => <p key={i}>{p}</p>)}
      <style>{`
        .fx-transcript { margin-top: 14px; }
        .fx-transcript summary { cursor: pointer; font-weight: 700; color: var(--signal); }
        .fx-transcript p { margin: 10px 0 0; line-height: 1.6; }
      `}</style>
    </details>
  );
}
