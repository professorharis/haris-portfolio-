import type { DiagramId } from "./data";

const RED = "#e8434a";
const NAVY = "#0b1324";
const SLATE = "#475569";
const SOFT = "#fdecec";
const LINE = "#cbd5e1";

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={SLATE}
      strokeWidth={2}
      markerEnd="url(#arrow)"
    />
  );
}

function Defs() {
  return (
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0 L10 5 L0 10 z" fill={SLATE} />
      </marker>
    </defs>
  );
}

function Box({
  x,
  y,
  w,
  h,
  title,
  sub,
  fill = "#ffffff",
  stroke = LINE,
  color = NAVY,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  fill?: string;
  stroke?: string;
  color?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={fill} stroke={stroke} strokeWidth={2} />
      <text x={x + w / 2} y={sub ? y + h / 2 - 4 : y + h / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={600} fill={color}>
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" fontSize={12} fill={color === "#ffffff" ? "#ffffff" : SLATE}>
          {sub}
        </text>
      )}
    </g>
  );
}

/* ---------- Privacy vs security ---------- */
function PrivacyVsSecurity() {
  return (
    <svg viewBox="0 0 640 320" role="img" aria-label="Venn diagram: privacy and security overlap" className="h-auto w-full">
      <circle cx={250} cy={150} r={110} fill={RED} fillOpacity={0.15} stroke={RED} strokeWidth={2} />
      <circle cx={390} cy={150} r={110} fill={NAVY} fillOpacity={0.12} stroke={NAVY} strokeWidth={2} />
      <text x={205} y={26} textAnchor="middle" fontSize={18} fontWeight={700} fill={RED}>Privacy</text>
      <text x={435} y={26} textAnchor="middle" fontSize={18} fontWeight={700} fill={NAVY}>Security</text>
      <text x={200} y={125} textAnchor="middle" fontSize={13} fill={SLATE}>Control who can</text>
      <text x={200} y={143} textAnchor="middle" fontSize={13} fill={SLATE}>see your data</text>
      <text x={200} y={178} textAnchor="middle" fontSize={12} fill={SLATE}>e.g. hide your</text>
      <text x={200} y={194} textAnchor="middle" fontSize={12} fill={SLATE}>phone number</text>
      <text x={440} y={125} textAnchor="middle" fontSize={13} fill={SLATE}>Keep intruders</text>
      <text x={440} y={143} textAnchor="middle" fontSize={13} fill={SLATE}>out of accounts</text>
      <text x={440} y={178} textAnchor="middle" fontSize={12} fill={SLATE}>e.g. a strong</text>
      <text x={440} y={194} textAnchor="middle" fontSize={12} fill={SLATE}>password</text>
      <text x={320} y={155} textAnchor="middle" fontSize={13} fontWeight={700} fill={NAVY}>Overlap</text>
      <line x1={320} y1={265} x2={320} y2={170} stroke={SLATE} strokeWidth={1.5} strokeDasharray="4 3" />
      <text x={320} y={290} textAnchor="middle" fontSize={14} fontWeight={600} fill={RED}>A hacked account can reveal private information</text>
    </svg>
  );
}

/* ---------- MFA flow ---------- */
function MfaFlow() {
  return (
    <svg viewBox="0 0 700 250" role="img" aria-label="Login flow with a password and a second step" className="h-auto w-full">
      <Defs />
      <Box x={10} y={30} w={140} h={64} title="1. Password" sub="something you know" />
      <Box x={280} y={30} w={140} h={64} title="2. Second step" sub="code or app prompt" fill={SOFT} stroke={RED} />
      <Box x={550} y={30} w={140} h={64} title="Account opens" sub="access granted" fill={NAVY} stroke={NAVY} color="#ffffff" />
      <Arrow x1={150} y1={62} x2={278} y2={62} />
      <Arrow x1={420} y1={62} x2={548} y2={62} />
      <text x={350} y={150} textAnchor="middle" fontSize={14} fontWeight={600} fill={RED}>
        A criminal who only has your password is stopped here
      </text>
      <Arrow x1={350} y1={130} x2={350} y2={100} />
      <rect x={200} y={170} width={300} height={50} rx={10} fill="#ffffff" stroke={RED} strokeWidth={2} strokeDasharray="6 4" />
      <text x={350} y={200} textAnchor="middle" fontSize={14} fontWeight={600} fill={RED}>Access denied</text>
    </svg>
  );
}

/* ---------- Assistant vs agent ---------- */
function AssistantVsAgent() {
  return (
    <svg viewBox="0 0 700 330" role="img" aria-label="Chat assistant answers once, agent works in a loop" className="h-auto w-full">
      <Defs />
      <text x={10} y={22} fontSize={14} fontWeight={700} fill={NAVY}>Chat assistant</text>
      <Box x={10} y={34} w={150} h={50} title="Your question" />
      <Box x={275} y={34} w={150} h={50} title="One answer" fill={SOFT} stroke={RED} />
      <Arrow x1={160} y1={59} x2={273} y2={59} />
      <text x={10} y={130} fontSize={14} fontWeight={700} fill={NAVY}>AI agent</text>
      <Box x={10} y={144} w={110} h={54} title="Goal" sub="add a search box" />
      <Box x={170} y={144} w={110} h={54} title="Plan" sub="choose steps" fill={SOFT} stroke={RED} />
      <Box x={330} y={144} w={110} h={54} title="Edit files" sub="and run tests" fill={SOFT} stroke={RED} />
      <Box x={490} y={144} w={110} h={54} title="Check" sub="did it work?" fill={SOFT} stroke={RED} />
      <Arrow x1={120} y1={171} x2={168} y2={171} />
      <Arrow x1={280} y1={171} x2={328} y2={171} />
      <Arrow x1={440} y1={171} x2={488} y2={171} />
      <path d="M545 200 V245 H225 V202" fill="none" stroke={SLATE} strokeWidth={2} strokeDasharray="6 4" markerEnd="url(#arrow)" />
      <text x={385} y={238} textAnchor="middle" fontSize={12} fill={SLATE}>not done yet: repeat</text>
      <Box x={540} y={265} w={150} h={50} title="You review" sub="every change" fill={NAVY} stroke={NAVY} color="#ffffff" />
      <Arrow x1={560} y1={198} x2={600} y2={262} />
    </svg>
  );
}

/* ---------- Secure API flow ---------- */
function SecureApiFlow() {
  return (
    <svg viewBox="0 0 700 270" role="img" aria-label="Browser to your server to AI provider, with the API key kept on the server" className="h-auto w-full">
      <Defs />
      <Box x={10} y={50} w={150} h={70} title="Browser" sub="frontend: no key here" />
      <Box x={270} y={50} w={160} h={70} title="Your server" sub="backend route" fill={SOFT} stroke={RED} />
      <Box x={540} y={50} w={150} h={70} title="AI provider" sub="model API" />
      <Arrow x1={160} y1={85} x2={268} y2={85} />
      <Arrow x1={430} y1={85} x2={538} y2={85} />
      <text x={214} y={74} textAnchor="middle" fontSize={11} fill={SLATE}>text</text>
      <text x={484} y={74} textAnchor="middle" fontSize={11} fill={SLATE}>prompt + key</text>
      <rect x={290} y={160} width={120} height={44} rx={8} fill={NAVY} />
      <text x={350} y={188} textAnchor="middle" fontSize={13} fontWeight={600} fill="#ffffff">Secret API key</text>
      <line x1={350} y1={122} x2={350} y2={158} stroke={NAVY} strokeWidth={2} strokeDasharray="5 4" />
      <text x={350} y={240} textAnchor="middle" fontSize={13} fontWeight={600} fill={RED}>
        The key never reaches the browser. The server also checks the input.
      </text>
    </svg>
  );
}

/* ---------- Roadmap ---------- */
const STAGES = [
  "HTML, CSS, JS",
  "AI explains code",
  "Clear prompts",
  "Test & debug",
  "Git & review",
  "AI API backend",
  "Security",
];

function Roadmap() {
  return (
    <svg viewBox="0 0 700 330" role="img" aria-label="Seven learning stages from HTML basics to security" className="h-auto w-full">
      <Defs />
      {STAGES.map((label, i) => {
        const row = i < 4 ? 0 : 1;
        const col = i < 4 ? i : i - 4;
        const x = 20 + col * 170;
        const y = row === 0 ? 40 : 190;
        const last = i === STAGES.length - 1;
        return (
          <g key={label}>
            <rect x={x} y={y} width={140} height={80} rx={12} fill={last ? NAVY : i % 2 ? SOFT : "#ffffff"} stroke={last ? NAVY : RED} strokeWidth={2} />
            <circle cx={x + 24} cy={y + 24} r={14} fill={last ? RED : RED} />
            <text x={x + 24} y={y + 29} textAnchor="middle" fontSize={14} fontWeight={700} fill="#ffffff">{i + 1}</text>
            <text x={x + 70} y={y + 58} textAnchor="middle" fontSize={14} fontWeight={600} fill={last ? "#ffffff" : NAVY}>{label}</text>
          </g>
        );
      })}
      <Arrow x1={160} y1={80} x2={188} y2={80} />
      <Arrow x1={330} y1={80} x2={358} y2={80} />
      <Arrow x1={500} y1={80} x2={528} y2={80} />
      <path d="M600 122 V150 H90 V188" fill="none" stroke={SLATE} strokeWidth={2} markerEnd="url(#arrow)" />
      <Arrow x1={160} y1={230} x2={188} y2={230} />
      <Arrow x1={330} y1={230} x2={358} y2={230} />
    </svg>
  );
}

const MAP: Record<DiagramId, () => React.JSX.Element> = {
  "privacy-vs-security": PrivacyVsSecurity,
  "mfa-flow": MfaFlow,
  "assistant-vs-agent": AssistantVsAgent,
  "secure-api-flow": SecureApiFlow,
  roadmap: Roadmap,
};

export default function Diagram({ id, caption }: { id: DiagramId; caption: string }) {
  const Cmp = MAP[id];
  return (
    <figure className="my-8 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <Cmp />
      <figcaption className="mt-3 text-center text-sm text-slate-500">{caption}</figcaption>
    </figure>
  );
}
