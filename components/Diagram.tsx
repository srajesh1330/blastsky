export type DiagramKind = "shell" | "timing" | "cooling" | "burst";

const INK = "#cbd5e8";
const TXT = "#e7ecf5";

function Frame({ id, title, desc, children }: { id: string; title: string; desc: string; children: React.ReactNode }) {
  return (
    <svg className="diagram" role="img" viewBox="0 0 640 320" aria-labelledby={`${id}-t ${id}-d`}>
      <title id={`${id}-t`}>{title}</title>
      <desc id={`${id}-d`}>{desc}</desc>
      <g fontFamily="system-ui, sans-serif" fontSize="14" fill={TXT}>
        {children}
      </g>
    </svg>
  );
}

function Shell() {
  const stars = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return { x: 440 + Math.cos(a) * 72, y: 170 + Math.sin(a) * 72 };
  });
  return (
    <Frame
      id="shell"
      title="Inside a simplified aerial firework shell"
      desc="A cross-section of a round shell showing the casing, a ring of stars, a central burst charge and a time fuse, next to a mortar tube with a lift charge at the bottom."
    >
      <rect x="40" y="70" width="110" height="220" rx="6" fill="none" stroke={INK} strokeWidth="2" />
      <rect x="52" y="248" width="86" height="30" fill="#ff9d2e" opacity="0.8" />
      <circle cx="95" cy="205" r="34" fill="none" stroke={INK} strokeWidth="2" />
      <text x="40" y="58">Mortar tube</text>
      <text x="160" y="268">Lift charge</text>
      <line x1="138" y1="263" x2="158" y2="263" stroke={INK} />
      <circle cx="440" cy="170" r="110" fill="none" stroke={INK} strokeWidth="2.5" />
      {stars.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r="9" fill="#3fd0c9" opacity="0.9" />
      ))}
      <circle cx="440" cy="170" r="26" fill="#ff9d2e" />
      <line x1="440" y1="60" x2="440" y2="144" stroke={INK} strokeWidth="3" strokeDasharray="6 5" />
      <text x="520" y="40">Casing</text>
      <line x1="530" y1="46" x2="512" y2="92" stroke={INK} />
      <text x="500" y="124">Stars</text>
      <line x1="498" y1="120" x2="480" y2="150" stroke={INK} />
      <text x="470" y="262">Burst charge</text>
      <line x1="470" y1="256" x2="452" y2="190" stroke={INK} />
      <text x="320" y="46">Time fuse</text>
      <line x1="390" y1="42" x2="436" y2="70" stroke={INK} />
    </Frame>
  );
}

function Timing() {
  return (
    <Frame
      id="timing"
      title="Why the flash comes before the boom"
      desc="A timeline showing a burst flash at time zero, light arriving almost instantly, and the sound arriving about three seconds later for a viewer one kilometre away."
    >
      <line x1="60" y1="150" x2="580" y2="150" stroke={INK} strokeWidth="2" />
      {[0, 1, 2, 3].map((s) => (
        <g key={s}>
          <line x1={60 + s * 160} y1="144" x2={60 + s * 160} y2="156" stroke={INK} strokeWidth="2" />
          <text x={52 + s * 160} y="178">{`${s} s`}</text>
        </g>
      ))}
      <circle cx="60" cy="150" r="14" fill="#ffd45c" />
      <text x="40" y="112">Burst: flash and sound start</text>
      <text x="40" y="230">Light reaches you almost at once</text>
      <circle cx="540" cy="150" r="10" fill="none" stroke="#3fd0c9" strokeWidth="3" />
      <text x="372" y="112">Sound arrives about 3 s later</text>
      <text x="372" y="230">(for a burst about 1 km away)</text>
      <text x="60" y="290">Sound travels roughly 340 metres per second.</text>
    </Frame>
  );
}

function Cooling() {
  return (
    <Frame
      id="cooling"
      title="How a spark changes colour as it cools"
      desc="A horizontal bar that starts white-hot, becomes the spark's main colour, then shifts toward an orange ember and fades out."
    >
      <defs>
        <linearGradient id="coolg" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="0.12" stopColor="#3fd0c9" />
          <stop offset="0.55" stopColor="#3fd0c9" />
          <stop offset="0.8" stopColor="#ff8a3c" />
          <stop offset="1" stopColor="#2a140c" />
        </linearGradient>
      </defs>
      <rect x="40" y="110" width="560" height="60" rx="8" fill="url(#coolg)" stroke={INK} />
      <text x="40" y="100">Start of the spark&apos;s life</text>
      <text x="470" y="100">End of its life</text>
      <text x="40" y="206">White-hot</text>
      <text x="150" y="240">Main colour</text>
      <text x="400" y="206">Shifts toward an orange ember</text>
      <text x="520" y="240">Fades out</text>
    </Frame>
  );
}

function Burst() {
  const lines = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    const R = 140;
    const ex = 320 + Math.cos(a) * R;
    const ey = 120 + Math.sin(a) * R * 0.9 + 20;
    const cx = 320 + Math.cos(a) * R * 0.62;
    const cy = 120 + Math.sin(a) * R * 0.55;
    return { ex, ey, cx, cy };
  });
  return (
    <Frame
      id="burst"
      title="How sparks travel after a burst"
      desc="Sparks spread outward from a centre point, moving fast at first, then slowing down and curving downward."
    >
      {lines.map((l, i) => (
        <g key={i}>
          <path d={`M320 120 Q${l.cx} ${l.cy} ${l.ex} ${l.ey}`} fill="none" stroke="#ffb45c" strokeWidth="2" opacity="0.85" />
          <circle cx={l.ex} cy={l.ey} r="3.5" fill="#fffbe8" />
        </g>
      ))}
      <circle cx="320" cy="120" r="6" fill="#ffd45c" />
      <text x="40" y="290">Fast at the start, then drag slows each spark</text>
      <text x="40" y="310">Gravity bends every path downward</text>
      <line x1="590" y1="200" x2="590" y2="268" stroke={INK} strokeWidth="2" />
      <path d="M582 260 L590 272 L598 260" fill="none" stroke={INK} strokeWidth="2" />
      <text x="548" y="196">Gravity</text>
    </Frame>
  );
}

export default function Diagram({ kind, caption }: { kind: DiagramKind; caption?: string }) {
  return (
    <figure>
      {kind === "shell" ? <Shell /> : kind === "timing" ? <Timing /> : kind === "cooling" ? <Cooling /> : <Burst />}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
