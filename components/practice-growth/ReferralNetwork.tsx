import { NETWORK_NODES } from '@/lib/practice-growth/practice-growth-content';

/**
 * Server-rendered SVG: no client JavaScript. PageEffects adds `is-live` when it scrolls
 * into view, which starts the CSS pulse animation.
 */
export default function ReferralNetwork() {
  const R = 200;
  const nodes = NETWORK_NODES.map((name, i) => {
    const a = (i / NETWORK_NODES.length) * Math.PI * 2 - Math.PI / 2;
    return { name, x: +(Math.cos(a) * R).toFixed(1), y: +(Math.sin(a) * R).toFixed(1), w: name.length * 7.6 + 28 };
  });
  return (
    <div
      className="net reveal" data-d="1" id="net" role="img"
      aria-label="Diagram: your organization at the center of a referral network connected to hospitals, rehab centers, skilled nursing facilities, physician offices, case managers, dialysis centers, senior living communities and hospice teams."
    >
      <svg viewBox="-270 -270 540 540" aria-hidden="true">
        <g>
          {nodes.map((n, i) => (
            <g key={n.name}>
              <line className="link" x1={0} y1={0} x2={n.x} y2={n.y} />
              <path className="pulse" d={`M${n.x} ${n.y}L0 0`} style={{ animationDelay: `${i * 0.4}s` }} />
            </g>
          ))}
        </g>
        <g className="hub">
          <circle className="ring" r={64} />
          <circle className="core" r={64} />
          <text textAnchor="middle" y={-2}>Your agency</text>
          <text className="sub" textAnchor="middle" y={16}>REFERRAL HUB</text>
        </g>
        <g>
          {nodes.map((n) => (
            <g key={n.name} className="node" transform={`translate(${n.x} ${n.y})`}>
              <rect x={-n.w / 2} y={-17} width={n.w} height={34} rx={17} />
              <text textAnchor="middle" y={5}>{n.name}</text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
