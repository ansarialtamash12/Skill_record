"use client";
import { lvlColor } from "@/lib/data";
export const Bar = ({ v, c }: { v: number; c?: string }) => (
  <div className="h-2 w-full rounded-full bg-slate-100"><div className="h-2 rounded-full transition-all duration-500" style={{ width: v + "%", background: c || lvlColor(v) }} /></div>
);
export const Note = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">{children}</p>
);
export function Radar({ data }: { data: { n: string; v: number }[] }) {
  const N = data.length, R = 90, C = 120;
  const pt = (i: number, r: number) => [C + r * Math.sin((2 * Math.PI * i) / N), C - r * Math.cos((2 * Math.PI * i) / N)];
  const poly = data.map((d, i) => pt(i, (R * d.v) / 100).join(",")).join(" ");
  return (
    <svg viewBox="0 0 240 240" className="mx-auto w-full max-w-[280px]" role="img" aria-label="Skill radar">
      {[0.25, 0.5, 0.75, 1].map((k) => (<polygon key={k} fill="none" stroke="#E2E8F0" points={data.map((_, i) => pt(i, R * k).join(",")).join(" ")} />))}
      <polygon points={poly} fill="#176B87" fillOpacity=".18" stroke="#176B87" strokeWidth="2" />
      {data.map((d, i) => { const [x, y] = pt(i, R + 16); return <text key={d.n} x={x} y={y} fontSize="8.5" textAnchor="middle" fill="#475569">{d.n}</text>; })}
    </svg>
  );
}
export function Donut({ parts }: { parts: { l: string; n: number; c: string }[] }) {
  const T = parts.reduce((a, p) => a + p.n, 0); let off = 0; const r = 40, L = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-5">
      <svg viewBox="0 0 100 100" className="h-32 w-32 -rotate-90">
        {parts.map((p) => { const d = (p.n / T) * L; const el = <circle key={p.l} cx="50" cy="50" r={r} fill="none" stroke={p.c} strokeWidth="14" strokeDasharray={d + " " + (L - d)} strokeDashoffset={-off} />; off += d; return el; })}
      </svg>
      <ul className="space-y-1 text-sm">{parts.map((p) => (<li key={p.l} className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full" style={{ background: p.c }} />{p.l}: {p.n}</li>))}</ul>
    </div>
  );
}
export const Ring = ({ v, label }: { v: number; label: string }) => {
  const r = 28, L = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center gap-1">
      <svg viewBox="0 0 70 70" className="h-20 w-20 -rotate-90"><circle cx="35" cy="35" r={r} fill="none" stroke="#E2E8F0" strokeWidth="7" /><circle cx="35" cy="35" r={r} fill="none" stroke="#18B6A4" strokeWidth="7" strokeLinecap="round" strokeDasharray={(v / 100) * L + " " + L} /></svg>
      <b className="-mt-14 mb-5 text-sm">{v}%</b><span className="text-center text-xs text-slate-500">{label}</span>
    </div>
  );
};
