"use client";
import { useState } from "react";
import { Skill, Profile, level, lvlColor, status } from "@/lib/data";
import { Bar, Note, Radar, Donut, Ring } from "./ui";

const H = ({ t, s }: { t: string; s?: string }) => (<div className="mb-5"><h1 className="text-2xl font-bold text-navy">{t}</h1>{s && <p className="text-sm text-slate-500">{s}</p>}</div>);

export function Dashboard({ skills, go, p }: { skills: Skill[]; go: (v: string) => void; p: Profile }) {
  const cnt = (f: (v: number) => boolean) => skills.filter((s) => f(s.v)).length;
  const kpi = [["Total skills", skills.length], ["Expert", cnt((v) => v >= 90)], ["Advanced", cnt((v) => v >= 70 && v < 90)], ["Intermediate", cnt((v) => v >= 40 && v < 70)], ["Skills to improve", cnt((v) => v < 70)], ["Profile completion", p.sc[0] + "%"], ["Career readiness", p.sc[1] + "%"], ["Market alignment", p.sc[2] + "%"]];
  const cats = Array.from(new Set(skills.map((s) => s.cat)));
  return (
    <div className="space-y-5">
      <H t={"Good morning, " + (p.name.startsWith("Dr.") ? p.name : p.name.split(" ")[0])} s={p.role[0].toUpperCase() + p.role.slice(1) + " · " + p.ind + " · " + p.exp + " · " + p.qual} />
      <div className="grid gap-4 sm:grid-cols-4 xl:grid-cols-8">{kpi.map(([l, v]) => (<div key={l} className="card !p-4"><div className="text-2xl font-bold text-navy">{v}</div><div className="text-xs text-slate-500">{l}</div></div>))}</div>
      <div className="grid gap-5 xl:grid-cols-3">
        <div className="card xl:col-span-2">
          <h3 className="mb-3 font-semibold">Skill competency</h3>
          <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2">{skills.map((s) => (<div key={s.n}><div className="mb-1 flex justify-between text-sm"><span>{s.n} <span className="text-xs text-slate-400">{status(s)}</span></span><span className="text-slate-500">{s.v}% · {level(s.v)}</span></div><Bar v={s.v} /></div>))}</div>
          <Note>Illustrative assessed proficiency. Self-declared and CV-extracted skills are never rated Expert until independently assessed or verified.</Note>
        </div>
        <div className="card"><h3 className="mb-2 font-semibold">Skill radar</h3><Radar data={skills.slice(0, 8).map((s) => ({ n: s.n.length > 14 ? s.n.slice(0, 13) + "…" : s.n, v: s.v }))} /></div>
      </div>
      <div className="grid gap-5 xl:grid-cols-4">
        <div className="card"><h3 className="mb-3 font-semibold">Proficiency distribution</h3><Donut parts={(["Expert", "Advanced", "Intermediate", "Beginner"] as const).map((l, i) => ({ l, n: skills.filter((s) => level(s.v) === l).length, c: ["#102D46", "#176B87", "#18B6A4", "#F0A64A"][i] })).filter((x) => x.n)} /></div>
        <div className="card"><h3 className="mb-3 font-semibold">Category comparison</h3><div className="space-y-2 text-sm">{cats.map((c) => { const L = skills.filter((s) => s.cat === c); const a = Math.round(L.reduce((t, s) => t + s.v, 0) / L.length); return <div key={c}><div className="flex justify-between"><span>{c}</span><span className="text-slate-500">{a}%</span></div><Bar v={a} c="#176B87" /></div>; })}</div></div>
        <div className="card"><h3 className="mb-3 font-semibold">Development progress</h3><div className="space-y-2 text-sm">{p.plan.map((w) => <div key={w.t}><div className="flex justify-between"><span>{w.t}</span><span className="text-slate-500">{w.p}%</span></div><Bar v={w.p} c="#18B6A4" /></div>)}</div></div>
        <div className="card"><h3 className="mb-3 font-semibold">Career readiness</h3><div className="flex justify-around"><Ring v={p.sc[0]} label="Profile" /><Ring v={p.sc[1]} label="Readiness" /><Ring v={p.sc[2]} label="Market fit" /></div><Note>Illustrative platform scores, not a guarantee of employment.</Note></div>
      </div>
      <div className="card border-amber/50 bg-amber/10"><div className="flex items-center gap-2"><h3 className="font-semibold text-navy">Your AI career intelligence</h3><span className="rounded bg-amber/20 px-2 py-0.5 text-xs font-semibold text-amber-800">Simulated</span></div>
        <p className="mt-2 text-sm text-slate-700">{p.insight}</p><button className="btn mt-4" onClick={() => go("gap")}>Explore my AI recommendations</button></div>
    </div>
  );
}

export function SkillsView({ skills, setSkills }: { skills: Skill[]; setSkills: (s: Skill[]) => void }) {
  const [sel, setSel] = useState<Skill | null>(null);
  const [nn, setNn] = useState(""); const [nv, setNv] = useState(50);
  const cats = Array.from(new Set(skills.map((s) => s.cat)));
  const upd = (n: string, v: number) => { setSkills(skills.map((s) => (s.n === n ? { ...s, v, src: "Self-declared (edited)", conf: Math.min(s.conf, 70) } : s))); setSel((p) => (p && p.n === n ? { ...p, v } : p)); };
  return (
    <div className="grid gap-5 xl:grid-cols-3">
      <div className="space-y-5 xl:col-span-2">
        <H t="My Skills Intelligence" s="Click a skill for detail. Edits are marked as self-declared until assessed." />
        {cats.map((c) => { const L = skills.filter((s) => s.cat === c); if (!L.length) return null; return (
          <div key={c} className="card"><h3 className="mb-3 font-semibold">{c} skills</h3>
            <div className="divide-y divide-slate-100">{L.map((s) => (
              <button key={s.n} onClick={() => setSel(s)} className="grid w-full grid-cols-12 items-center gap-3 py-2.5 text-left text-sm hover:bg-slate-50">
                <span className="col-span-3 font-medium">{s.n}</span><span className="col-span-4"><Bar v={s.v} /></span>
                <span className="col-span-2" style={{ color: lvlColor(s.v) }}>{s.v}% {level(s.v)}</span><span className="col-span-3 text-right text-xs"><span className={"tag " + (status(s) === "Verified" ? "!bg-teal/15 !text-teal" : status(s) === "Assessed" ? "!bg-royal/10 !text-royal" : "")}>{status(s)}</span></span>
              </button>))}</div></div>); })}
        <div className="card"><h3 className="mb-3 font-semibold">Add a skill</h3>
          <div className="flex flex-wrap gap-2"><input className="inp max-w-xs" placeholder="Skill name" value={nn} onChange={(e) => setNn(e.target.value)} />
            <input type="range" min={0} max={100} value={nv} onChange={(e) => setNv(+e.target.value)} aria-label="Self-assessed level" /><span className="self-center text-sm">{nv}%</span>
            <button className="btn" onClick={() => { if (nn.trim()) { setSkills([...skills, { n: nn.trim(), v: nv, cat: "Professional", conf: 50, src: "Self-declared", demand: "Medium", ev: "Added by you, not yet evidenced" }]); setNn(""); } }}>Add skill</button></div></div>
      </div>
      <div className="card h-fit xl:sticky xl:top-20">
        {!sel ? <p className="text-sm text-slate-500">Select a skill to see how it was identified, market demand and how to improve.</p> : (
          <div className="space-y-3 text-sm">
            <h3 className="text-lg font-bold text-navy">{sel.n}</h3>
            <p>{sel.v}% assessed proficiency · <b style={{ color: lvlColor(sel.v) }}>{level(sel.v)}</b></p>
            <p>Status: <b>{status(sel)}</b> · Source: {sel.src}<br />AI confidence: <b>{sel.conf}%</b> · Last assessed: Nov 2026</p>
            <p>Related experience: {sel.ev}</p><p>Industry demand: <b>{sel.demand}</b></p>
            <label className="block">Update level: {sel.v}%<input type="range" min={0} max={100} value={sel.v} className="w-full" onChange={(e) => upd(sel.n, +e.target.value)} /></label>
            <div className="rounded-lg bg-slate-50 p-3">To reach {level(Math.min(sel.v + 15, 100))}: build a practical project, then retake the assessment. Suggested resource: guided course plus one portfolio piece.</div>
            <button className="btn-o w-full" disabled>Retake assessment (assessment engine not connected)</button>
          </div>)}
      </div>
    </div>
  );
}

export function GapView({ go, p }: { go: (v: string) => void; p: Profile }) {
  const [plan, setPlan] = useState<string[]>([]);
  const pc: Record<string, string> = { High: "bg-red-50 text-red-700", Medium: "bg-amber-50 text-amber-700", "Future Skill": "bg-teal/10 text-teal" };
  return (
    <div className="space-y-5">
      <H t="Discover what skills you need next" s={"Compared against " + p.role + " requirements, your location and illustrative market data."} />
      <div className="grid gap-4 lg:grid-cols-2">{p.gaps.map((g) => (
        <div key={g.n} className="card space-y-2 text-sm">
          <div className="flex items-center justify-between"><h3 className="text-base font-semibold text-navy">{g.n}</h3><span className={"rounded-full px-2.5 py-0.5 text-xs font-medium " + pc[g.pri]}>{g.pri}</span></div>
          <p>{g.why}</p><p className="text-slate-500">Current {g.cur}% → target {g.target}%</p>
          <p>Demand: <b>{g.dem}</b> · About {g.wk} weeks</p>
          <p>Course: {g.course}</p><p>Unlocks: {g.roles}</p>
          <div className="flex gap-2 pt-1"><button className="btn" onClick={() => go("career")}>Start learning</button>
            <button className="btn-o" disabled={plan.includes(g.n)} onClick={() => setPlan([...plan, g.n])}>{plan.includes(g.n) ? "In my plan" : "Add to my skill development plan"}</button></div>
        </div>))}</div>
      <div className="card"><h3 className="mb-3 font-semibold">Skills that need updating</h3>
        <div className="grid gap-3 md:grid-cols-3">{p.out.map((o) => (<div key={o.from} className="rounded-lg border border-slate-200 p-3 text-sm"><div className="text-slate-500">{o.from} <span className="tag">{o.rel}</span></div><div className="my-1 font-semibold text-navy">Upgrade to {o.to}</div><p>{o.why}</p></div>))}</div>
        <Note>Your existing skills stay on your record. These are upgrade suggestions only.</Note></div>
    </div>
  );
}
