"use client";
import { useRef, useState } from "react";
import { Profile, SERVICES, PIPE, CATS } from "@/lib/data";
import { Note } from "./ui";

export const Demo = () => <span className="rounded bg-amber/20 px-2 py-0.5 text-xs font-semibold text-amber-800">DEMO MODE · SIMULATED AI</span>;
const J = (o: unknown) => <pre className="max-h-64 overflow-auto rounded-lg bg-navy p-3 text-xs leading-relaxed text-teal-100">{JSON.stringify(o, null, 2)}</pre>;

export function Pipeline({ p, onDone }: { p: Profile; onDone?: () => void }) {
  const [i, setI] = useState(-1); const [log, setLog] = useState<string[]>([]); const [file, setFile] = useState("");
  const t = useRef<any>(null);
  const run = (f: string) => { setFile(f); setI(0); setLog([new Date().toISOString()]); let n = 0; clearInterval(t.current);
    t.current = setInterval(() => { n++; setI(n); setLog((l) => [...l, new Date().toISOString()]); if (n >= PIPE.length) { clearInterval(t.current); onDone?.(); } }, 600); };
  const done = i >= PIPE.length, cur = Math.min(Math.max(i, 0), PIPE.length - 1);
  const svc = SERVICES[PIPE[cur][1]];
  return (
    <div className="space-y-3">
      <label className="grid h-32 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-slate-300 text-sm text-slate-500 hover:border-royal">{file || "Drop a PDF or DOCX, or browse"}<input type="file" accept=".pdf,.docx" className="hidden" onChange={(e) => e.target.files?.[0] && run(e.target.files[0].name)} /></label>
      <button className="btn-o" onClick={() => run(p.name.replace(/\W+/g, "_") + "_CV.pdf")}>Use sample CV for {p.name}</button>
      {i >= 0 && <>
        <div className="flex items-center gap-2 text-sm"><Demo /><span>{done ? "Complete" : <>Running <b>{svc[0]}</b></>}</span>{!done && <i className="h-4 w-4 animate-spin rounded-full border-2 border-slate-200 border-t-teal" />}</div>
        <ul className="space-y-1 text-sm">{PIPE.map(([s], k) => <li key={s} className={k < i ? "text-teal" : k === i ? "font-medium text-navy" : "text-slate-400"}>{k + 1}. {s}{k < i && <span className="ml-2 font-mono text-xs text-slate-400">{log[k]?.slice(11, 23)}</span>}</li>)}</ul>
        <div className="grid gap-2 md:grid-cols-2"><div><div className="mb-1 text-xs text-slate-500">Sample request</div>{J({ method: "POST", url: svc[1], body: { document: file, locale: "en", mode: "simulated" } })}</div>
          <div><div className="mb-1 text-xs text-slate-500">Sample response (simulated)</div>{J({ status: 200, service: svc[0], occupation: i >= 6 ? p.role : null, industry: i >= 6 ? p.ind : null, skills_found: i >= 5 ? p.skills.length : null, framework: i >= 7 ? p.ind + " competency framework" : null, timestamp: log[cur] })}</div></div>
        {done && <Note>Simulated output. No document was parsed and no AI provider is connected; extracted values come from the demo profile.</Note>}</>}
    </div>
  );
}

export function Monitor({ p }: { p: Profile }) {
  const [s, setS] = useState(0);
  return (
    <div className="space-y-5"><div className="flex items-center gap-3"><h1 className="text-2xl font-bold text-navy">AI Services Monitor</h1><Demo /></div>
      <div className="grid gap-3 md:grid-cols-3">{SERVICES.map(([n, , tech], k) => (<button key={n} onClick={() => setS(k)} className={"card text-left " + (s === k ? "border-royal" : "")}><div className="font-medium text-navy">{n}</div><div className="mt-1 text-xs text-slate-500">Integration point: {tech}</div><span className="tag mt-2 inline-block">Simulated · no provider connected</span></button>))}</div>
      <div className="card grid gap-3 md:grid-cols-2"><div><div className="mb-1 text-xs text-slate-500">{SERVICES[s][0]} · request</div>{J({ method: "POST", url: SERVICES[s][1], body: { subject: p.name, occupation: p.role, industry: p.ind } })}</div>
        <div><div className="mb-1 text-xs text-slate-500">Response (sample)</div>{J({ status: 200, simulated: true, latency_ms: 420 + s * 37, timestamp: new Date().toISOString(), result: { top_skills: p.skills.slice(0, 3).map((k) => k.n), top_gap: p.gaps[0].n } })}</div></div>
      <div className="card"><h3 className="mb-3 font-semibold">Run the CV pipeline</h3><Pipeline p={p} /></div></div>
  );
}

export function OccView({ p }: { p: Profile }) {
  const [cats, setCats] = useState(CATS); const [nc, setNc] = useState(""); const [no, setNo] = useState("");
  return (
    <div className="space-y-5"><h1 className="text-2xl font-bold text-navy">Occupation Intelligence Engine</h1>
      <div className="card border-amber/50 bg-amber/10 text-sm"><b>{p.name}</b> is classified as <b>{p.role}</b> in <b>{p.ind}</b> (simulated classification).
        <p className="mt-1">Framework selected: {p.ind} competency framework. Skill categories: {Array.from(new Set(p.skills.map((s) => s.cat))).join(", ")}.</p>
        <div className="mt-2 font-medium">Assessment questions generated for this occupation</div><ol className="list-decimal pl-5">{p.qs.map((q) => <li key={q}>{q}</li>)}</ol>
        <p className="mt-2 text-slate-600">Switch the demo profile to see a different framework, questions and skill set.</p></div>
      <div className="grid gap-3 md:grid-cols-3">{cats.map(([c, o]) => <div key={c} className={"card " + (c === p.ind ? "border-teal" : "")}><div className="font-semibold text-navy">{c}</div><div className="text-xs text-slate-500">{o}</div></div>)}</div>
      <div className="card flex flex-wrap gap-2"><input className="inp max-w-xs" placeholder="New industry or category" value={nc} onChange={(e) => setNc(e.target.value)} /><input className="inp max-w-xs" placeholder="Occupations (comma separated)" value={no} onChange={(e) => setNo(e.target.value)} />
        <button className="btn" onClick={() => { if (nc.trim()) { setCats([...cats, [nc.trim(), no || "No occupations yet"]]); setNc(""); setNo(""); } }}>Add to taxonomy</button></div></div>
  );
}
