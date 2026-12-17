import { BRAND } from "./data";
export function Mascot({ size = 150, wave = false }: { size?: number; wave?: boolean }) {
  return (
    <svg className={wave ? "mascot wave" : "mascot"} width={size} height={size * 1.15} viewBox="0 0 200 230" aria-hidden="true">
      <ellipse cx="100" cy="220" rx="52" ry="8" fill="#0b1033" opacity=".18" />
      <rect x="40" y="64" width="120" height="120" rx="30" fill="#c7f23b" stroke="#0b1033" strokeWidth="6" />
      <path d="M58 86 q6 -8 16 -8" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d="M58 70 Q100 40 142 70 L136 84 Q100 64 64 84Z" fill="#1f2ce6" stroke="#0b1033" strokeWidth="6" strokeLinejoin="round" />
      <path d="M120 78 Q150 80 160 92" fill="none" stroke="#0b1033" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="82" cy="118" rx="12" ry="15" fill="#fff" stroke="#0b1033" strokeWidth="5" />
      <ellipse cx="118" cy="118" rx="12" ry="15" fill="#fff" stroke="#0b1033" strokeWidth="5" />
      <circle cx="85" cy="121" r="5" fill="#0b1033" />
      <circle cx="121" cy="121" r="5" fill="#0b1033" />
      <path d="M80 150 Q100 168 120 150" fill="#fff" stroke="#0b1033" strokeWidth="5" strokeLinecap="round" />
      <rect x="68" y="182" width="22" height="26" rx="6" fill="#1f2ce6" stroke="#0b1033" strokeWidth="5" />
      <rect x="110" y="182" width="22" height="26" rx="6" fill="#1f2ce6" stroke="#0b1033" strokeWidth="5" />
      <path d="M60 206 h34 v10 h-34z M106 206 h34 v10 h-34z" fill="#fff" stroke="#0b1033" strokeWidth="5" strokeLinejoin="round" />
      <g className="arm">
        <path d="M156 128 Q180 116 184 92" fill="none" stroke="#0b1033" strokeWidth="6" strokeLinecap="round" />
        <path d="M176 70 l12 -4 l4 10 l-6 6 l6 6 l-4 10 l-12 -4 l-4 -14z" fill="#fff" stroke="#0b1033" strokeWidth="5" strokeLinejoin="round" />
      </g>
      <path d="M44 128 Q24 140 26 160" fill="none" stroke="#0b1033" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  const ink = light ? "#fff" : "#0b1033";
  return (
    <span className="logo" style={{ color: ink }}>
      <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
        <rect x="1" y="1" width="38" height="38" rx="11" fill="#c7f23b" stroke="#0b1033" strokeWidth="2.5" />
        <g stroke="#1f2ce6" strokeWidth="3.5" strokeLinecap="round"><path d="M20 8 v24 M9.6 14 l20.8 12 M30.4 14 l-20.8 12" /><path d="M16 9.5 l4 3 l4 -3 M16 30.5 l4 -3 l4 3" fill="none" /></g>
      </svg>
      <span className="logo-word">{BRAND.a}<em>&amp;</em>{BRAND.b}</span>
    </span>
  );
}

const paths: Record<string, React.ReactNode> = {
  split: <path d="M12 26 h76 a6 6 0 0 1 6 6 v18 a6 6 0 0 1 -6 6 h-76 a6 6 0 0 1 -6 -6 v-18 a6 6 0 0 1 6 -6z M20 48 h60 M30 66 q-4 8 0 16 M50 66 q-4 8 0 16 M70 66 q-4 8 0 16" />,
  multi: <path d="M8 18 h40 v18 h-40z M52 18 h40 v18 h-40z M28 56 h44 a4 4 0 0 1 4 4 v26 a4 4 0 0 1 -4 4 h-44 a4 4 0 0 1 -4 -4 v-26 a4 4 0 0 1 4 -4z M50 73 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M28 36 v20 M72 36 v20" />,
  pump: <path d="M14 30 h72 a4 4 0 0 1 4 4 v42 a4 4 0 0 1 -4 4 h-72 a4 4 0 0 1 -4 -4 v-42 a4 4 0 0 1 4 -4z M40 55 m-16 0 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0 M66 40 h14 M66 50 h14 M66 60 h14 M30 80 v10 M70 80 v10" />,
  wind: <path d="M10 36 h52 a12 12 0 1 0 -12 -12 M10 52 h70 a12 12 0 1 1 -12 12 M10 68 h36" />,
  filter: <path d="M16 18 h68 v64 h-68z M16 34 h68 M16 50 h68 M16 66 h68 M32 18 v64 M50 18 v64 M68 18 v64" />,
  wrench: <path d="M66 12 a20 20 0 0 0 -18 28 l-34 34 a8 8 0 0 0 12 12 l34 -34 a20 20 0 0 0 28 -18 l-12 12 l-12 -4 l-4 -12z" />,
};

export function ServiceArt({ icon }: { icon: string }) {
  return (
    <svg viewBox="0 0 100 100" className="svc-art" aria-hidden="true">
      <circle cx="50" cy="54" r="44" fill="#c7f23b" opacity=".35" />
      <g fill="#1f2ce6" stroke="#0b1033" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">{paths[icon]}</g>
    </svg>
  );
}
