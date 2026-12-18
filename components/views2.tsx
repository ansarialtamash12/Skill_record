"use client";
import { useState } from "react";
import { Skill, Profile, ALLJOBS, STAGES } from "@/lib/data";
import { Pipeline } from "./ai";
import { Bar, Note } from "./ui";

const H = ({ t, s }: { t: string; s?: string }) => (<div className="mb-5"><h1 className="text-2xl font-bold text-navy">{t}</h1>{s && <p className="text-sm text-slate-500">{s}</p>}</div>);
const PSTEPS = ["Reading CV", "Extracting experience", "Identifying education", "Identifying technical skills", "Identifying soft skills", "Analyzing achievements", "Detecting missing information", "Creating your Digital Skills Record"];
const TPL = ["Modern Professional", "Corporate Executive", "Technical / IT Specialist", "Fresher / Graduate"];

export function CVStudio({ skills, p }: { skills: Skill[]; p: Profile }) {
  const [tab, setTab] = useState<"up" | "guided" | "build">("up"); const [done, setDone] = useState(false);
  const [tpl, setTpl] = useState(0); const [color, setColor] = useState("#102D46"); const [font, setFont] = useState("sans-serif");
  const [cv, setCv] = useState({ name: p.name, title: p.role[0].toUpperCase() + p.role.slice(1), email: "", summary: "", exp: "" });
  const [ans, setAns] = useState<string[]>(["", "", ""]); const [versions, setVersions] = useState(["CV – " + p.role]);
  const set = (k: string, v: string) => setCv({ ...cv, [k]: v });
  const tabs: [typeof tab, string][] = [["up", "Upload existing CV"], ["guided", "No CV? Guided questions"], ["build", "Build / edit CV"]];
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-navy">My CV & Resume Studio</h1>
      <div className="card text-sm"><b>Recommended structure for {p.role}:</b> {p.sec.join(" → ")}</div>
      <div className="flex flex-wrap gap-2">{tabs.map(([t, l]) => <button key={t} onClick={() => setTab(t)} className={tab === t ? "btn" : "btn-o"}>{l}</button>)}</div>
      {tab === "up" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="card"><Pipeline p={p} onDone={() => setDone(true)} /></div>
          {done && (<div className="card space-y-3 text-sm"><div className="text-4xl font-bold text-navy">{p.sc[0] - 12}<span className="text-lg text-slate-400">/100</span></div>
            <p><b>Missing sections:</b> {p.sec.slice(0, 2).join(", ")} (add if applicable)</p><p><b>Missing keywords:</b> {p.kw.join(", ")}</p><p><b>Missing skills to consider:</b> {p.gaps.map((g) => g.n).join(", ")}</p>
            <Note>Suggestions only. Nothing is invented; add qualifications, licences or achievements only if you hold them.</Note>
            <button className="btn" onClick={() => setTab("build")}>Improve my CV with AI</button></div>)}
        </div>)}
      {tab === "guided" && (
        <div className="card max-w-2xl space-y-3 text-sm"><p>Answer in your own words. We turn your answers into a CV draft and never add anything you didn't say.</p>
          {p.qs.map((q, i) => <label key={q} className="block">{q}<textarea className="inp mt-1" rows={2} value={ans[i]} onChange={(e) => setAns(ans.map((a, j) => (j === i ? e.target.value : a)))} /></label>)}
          <button className="btn" onClick={() => { setCv({ ...cv, exp: ans.filter(Boolean).join(" ") }); setTab("build"); }}>Create CV draft</button></div>)}
      {tab === "build" && (
        <div className="grid gap-5 xl:grid-cols-[1fr_1.2fr_.8fr]">
          <div className="card space-y-3 text-sm">
            {[["name", "Full name"], ["title", "Occupation"], ["email", "Email"]].map(([k, l]) => <label key={k} className="block">{l}<input className="inp mt-1" value={(cv as any)[k]} onChange={(e) => set(k, e.target.value)} /></label>)}
            <label className="block">Professional summary<textarea className="inp mt-1" rows={3} value={cv.summary} onChange={(e) => set("summary", e.target.value)} /></label>
            <label className="block">Experience<textarea className="inp mt-1" rows={3} value={cv.exp} onChange={(e) => set("exp", e.target.value)} /></label>
            <div className="flex flex-wrap gap-2">{["Modern", "Corporate", "Technical / Trade", "Graduate"].map((t, i) => <button key={t} onClick={() => setTpl(i)} className={"rounded-full border px-3 py-1 text-xs " + (tpl === i ? "border-royal bg-royal/10 text-royal" : "border-slate-300")}>{t}</button>)}</div>
            <div className="flex items-center gap-3"><input type="color" value={color} onChange={(e) => setColor(e.target.value)} aria-label="Accent colour" /><select className="inp w-auto" value={font} onChange={(e) => setFont(e.target.value)}><option value="sans-serif">Sans</option><option value="Georgia, serif">Serif</option><option value="monospace">Mono</option></select></div>
            <div className="flex flex-wrap gap-2"><button className="btn" onClick={() => window.print()}>Download PDF</button><button className="btn-o" disabled>Download DOCX (not connected)</button><button className="btn-o" onClick={() => setVersions([...versions, "CV – version " + (versions.length + 1)])}>Save as new version</button></div>
            <div className="text-xs text-slate-500">Versions: {versions.join(" · ")}</div></div>
          <div className="card min-h-[420px] p-8" style={{ fontFamily: font }}>
            <div className={tpl === 1 ? "border-b-4 pb-3" : tpl === 2 ? "rounded bg-slate-900 p-4 text-white" : tpl === 3 ? "text-center" : "border-l-4 pl-3"} style={{ borderColor: color }}><div className="text-2xl font-bold" style={tpl === 0 || tpl === 3 ? { color } : {}}>{cv.name}</div><div className="text-sm opacity-80">{cv.title} · {p.exp} · {cv.email || "email not added"}</div></div>
            {cv.summary && <><h4 className="mb-1 mt-5 text-sm font-bold" style={{ color }}>Summary</h4><p className="text-sm">{cv.summary}</p></>}
            {cv.exp && <><h4 className="mb-1 mt-4 text-sm font-bold" style={{ color }}>Experience</h4><p className="text-sm">{cv.exp}</p></>}
            <h4 className="mb-1 mt-4 text-sm font-bold" style={{ color }}>Skills</h4><p className="text-sm">{skills.map((s) => s.n).join(", ")}</p>
            <h4 className="mb-1 mt-4 text-sm font-bold" style={{ color }}>Education</h4><p className="text-sm">{p.qual}</p>
            {p.sec.map((x) => <div key={x} className="mt-3 text-xs italic text-slate-400">{x}: add your details</div>)}</div>
          <div className="card h-fit space-y-2 border-amber/50 bg-amber/10 text-sm"><h3 className="font-semibold text-navy">AI suggestions (simulated)</h3>
            <p>Use the {p.role} structure: {p.sec.slice(0, 3).join(", ")}.</p><p>Consider these keywords if they are true for you: {p.kw.join(", ")}.</p><p>Add measurable results only where you have evidence.</p></div>
        </div>)}
    </div>
  );
}

export function CareerView({ p }: { p: Profile }) {
  const [plan, setPlan] = useState(p.plan); const [goal, setGoal] = useState("");
  return (
    <div className="space-y-5">
      <H t="My Career Growth" s={p.path.map((x) => x.r).join(" → ")} />
      <div className="grid gap-4 lg:grid-cols-3">{p.path.map((p, i) => (
        <div key={p.r} className={"card " + (i === 0 ? "border-teal" : "")}><div className="text-xs text-slate-500">{p.yrs}</div><h3 className="font-semibold text-navy">{p.r}</h3>
          <div className="my-3"><Bar v={p.have} c="#176B87" /><div className="mt-1 text-xs text-slate-500">{p.have}% of required skills held</div></div>
          {p.miss.length ? <div className="flex flex-wrap gap-1">{p.miss.map((m) => <span key={m} className="tag">Missing: {m}</span>)}</div> : <span className="tag">Where you are now</span>}</div>))}</div>
      <div className="card"><h3 className="mb-3 font-semibold">Personalized learning plan</h3>
        <div className="space-y-3">{plan.map((w, i) => (<div key={w.w} className="grid grid-cols-12 items-center gap-3 text-sm"><span className="col-span-2 text-slate-500">{w.w}</span><span className="col-span-4">{w.t}</span><span className="col-span-4"><Bar v={w.p} c="#18B6A4" /></span>
          <button className="btn-o col-span-2 !py-1" onClick={() => setPlan(plan.map((x, j) => j === i ? { ...x, p: Math.min(100, x.p + 20) } : x))}>{w.p >= 100 ? "Complete" : "+20%"}</button></div>))}</div>
        <div className="mt-4 flex gap-2"><input className="inp max-w-xs" placeholder="Add a learning goal" value={goal} onChange={(e) => setGoal(e.target.value)} />
          <button className="btn" onClick={() => { if (goal.trim()) { setPlan([...plan, { w: "Week " + (plan.length + 1), t: goal.trim(), p: 0 }]); setGoal(""); } }}>Add goal</button>
          <label className="btn-o cursor-pointer">Upload certificate<input type="file" className="hidden" /></label></div></div>
    </div>
  );
}

export function JobsView({ p, applied, setApplied, saved, setSaved, go }: { p: Profile; applied: Record<number, number>; setApplied: (a: Record<number, number>) => void; saved: number[]; setSaved: (s: number[]) => void; go: (v: string) => void }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-5"><H t="Jobs matched to my skills" />
      <div className="grid gap-4 lg:grid-cols-2">{p.jobs.map((j) => { const miss = j.req.filter((r) => !j.have.includes(r)); const m = Math.round((j.have.length / j.req.length) * 100) - (j.lic ? 0 : 0); return (
        <div key={j.id} className="card space-y-2 text-sm">
          <div className="flex justify-between"><div><h3 className="text-base font-semibold text-navy">{j.t}</h3><div className="text-slate-500">{j.co} · {j.loc}</div></div><div className="text-right"><div className="text-2xl font-bold text-teal">{m}%</div><div className="text-xs text-slate-500">{j.lic ? "provisional match" : "skill match"}</div></div></div>
          <p>{j.sal} · {j.exp} · {j.qual}</p>{j.lic && <p className="text-xs text-amber-700">Regulated or licensed: {j.lic}. Not treated as qualified until checked.</p>}
          <div className="flex flex-wrap gap-1">{j.have.map((s) => <span key={s} className="tag !bg-teal/10 !text-teal">{s}</span>)}{miss.map((s) => <span key={s} className="tag !bg-amber-50 !text-amber-700">Missing: {s}</span>)}</div>
          {applied[j.id] !== undefined && <div className="font-medium text-royal">Status: {STAGES[applied[j.id]]}</div>}
          {open === j.id && <div className="space-y-1 rounded-lg bg-slate-50 p-3"><p><b>Skills {m}% · Experience required: {j.exp} · Qualification: {j.qual}</b></p><p>Suggested CV improvements: lead with {j.have[0]}; add {miss.join(", ") || "nothing further"} only if you genuinely have it.</p><p>Interview practice: {p.qs[0]}</p><Note>A match score does not guarantee selection.</Note></div>}
          <div className="flex flex-wrap gap-2 pt-1"><button className="btn-o" onClick={() => setOpen(open === j.id ? null : j.id)}>View job details</button>
            <button className="btn" disabled={applied[j.id] !== undefined} onClick={() => setApplied({ ...applied, [j.id]: 0 })}>{applied[j.id] !== undefined ? "Applied" : "Apply now"}</button>
            <button className="btn-o" onClick={() => setSaved(saved.includes(j.id) ? saved.filter((x) => x !== j.id) : [...saved, j.id])}>{saved.includes(j.id) ? "Saved" : "Save job"}</button>
            <button className="btn-o" onClick={() => go("ai")}>Ask AI about this job</button></div>
        </div>); })}</div></div>
  );
}

export function TrackerView({ applied }: { applied: Record<number, number> }) {
  const [adv, setAdv] = useState<Record<number, number>>({});
  const ids = Object.keys(applied).map(Number);
  return (
    <div className="space-y-5"><H t="My applications" s="Statuses advance here for demo purposes." />
      {!ids.length && <p className="text-sm text-slate-500">No applications yet. Apply to a matched job to start tracking.</p>}
      {ids.map((id) => { const j = ALLJOBS.find((x) => x.id === id)!; const cur = adv[id] ?? applied[id]; return (
        <div key={id} className="card"><div className="flex justify-between"><h3 className="font-semibold text-navy">{j.t} · {j.co}</h3><button className="btn-o !py-1" disabled={cur >= 6} onClick={() => setAdv({ ...adv, [id]: cur + 1 })}>Advance (demo)</button></div>
          <ol className="mt-4 flex flex-wrap gap-y-3">{STAGES.map((s, i) => (<li key={s} className="flex min-w-[110px] flex-1 flex-col items-center text-center text-xs"><span className={"mb-1 grid h-6 w-6 place-items-center rounded-full text-white " + (i <= cur ? "bg-teal" : "bg-slate-300")}>{i + 1}</span><span className={i === cur ? "font-semibold text-navy" : "text-slate-500"}>{s}</span></li>))}</ol>
          {cur === 2 && <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm">AI interview: instructions, schedule and job description appear here. Feedback and a competency report appear after completion.</p>}</div>); })}</div>
  );
}

export function Assistant({ go, compact, p }: { go: (v: string) => void; compact?: boolean; p: Profile }) {
  const [msgs, setMsgs] = useState<{ r: "u" | "a"; t: string; a?: [string, string] }[]>([{ r: "a", t: "Hi " + p.name.split(" ")[0] + ", I'm Career Intelligence AI (simulated). Ask me about your work as a " + p.role + "." }]);
  const [q, setQ] = useState("");
  const qs = ["What new skills should I learn as a " + p.role + "?", "Which jobs match my experience as a " + p.role + "?", "How can I improve my " + p.role + " CV?", "Which qualifications do I need to progress?"];
  const reply = (x: string): { t: string; a?: [string, string] } => { const l = x.toLowerCase();
    if (l.includes("cv")) return { t: p.ai[2], a: ["Open CV Studio", "cv"] };
    if (l.includes("job")) return { t: p.ai[1], a: ["See matched jobs", "jobs"] };
    if (l.includes("qualif") || l.includes("senior") || l.includes("progress")) return { t: p.ai[3], a: ["View career roadmap", "career"] };
    if (l.includes("learn") || l.includes("skill")) return { t: p.ai[0], a: ["View skill gaps", "gap"] };
    return { t: "I can help with skills to learn, matching jobs, CV improvements or qualifications for your " + p.role + " path." }; };
  const send = (x: string) => { if (!x.trim()) return; setMsgs([...msgs, { r: "u", t: x }, { r: "a", ...reply(x) }]); setQ(""); };
  return (
    <div className={compact ? "" : "card mx-auto max-w-2xl"}>
      <h3 className="mb-1 font-semibold text-navy">Career Intelligence AI</h3><p className="mb-3 text-xs text-slate-500">Demo mode: scripted responses based on the selected profile.</p>
      <div className={"space-y-2 overflow-y-auto " + (compact ? "max-h-64" : "max-h-96")}>{msgs.map((m, i) => (<div key={i} className={m.r === "u" ? "ml-10 rounded-lg bg-royal p-2.5 text-sm text-white" : "mr-10 rounded-lg bg-slate-100 p-2.5 text-sm"}>{m.t}{m.a && <button className="mt-2 block text-royal underline" onClick={() => go(m.a![1])}>{m.a[0]}</button>}</div>))}</div>
      <div className="my-3 flex flex-wrap gap-1.5">{qs.map((s) => <button key={s} className="tag hover:bg-slate-200" onClick={() => send(s)}>{s}</button>)}</div>
      <div className="flex gap-2"><input className="inp" value={q} placeholder="Ask a question" onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(q)} /><button className="btn" onClick={() => send(q)}>Send</button></div>
    </div>
  );
}

export function ProfileView({ skills, p }: { skills: Skill[]; p: Profile }) {
  const [share, setShare] = useState(false);
  return (
    <div className="space-y-5"><H t="My profile and Digital Skills Record" />
      <div className="card grid gap-3 text-sm sm:grid-cols-2">
        <div><b className="text-lg text-navy">{p.name}</b><p>{p.role} · {p.ind} · {p.exp}</p><p>{p.qual}</p><p className="mt-2 text-slate-500">Skills Record ID</p><p className="font-mono">SR-2026-{p.sid}</p></div>
        <div><p className="mb-1 font-medium">Skills on record ({skills.length})</p><div className="flex flex-wrap gap-1">{skills.map((s) => <span key={s.n} className="tag">{s.n} {s.v}%</span>)}</div></div></div>
      <div className="card text-sm"><h3 className="mb-2 font-semibold">Share with employers</h3>
        <label className="mr-4"><input type="checkbox" checked={share} onChange={() => setShare(!share)} /> Enable shareable profile link</label>
        {share && <p className="mt-2 rounded bg-slate-50 p-2 font-mono text-xs">https://skillsrecord.example/p/SR-2026-{p.sid}</p>}
        <p className="mt-2 text-slate-500">Shared view shows skills, levels and experience only. Contact details and date of birth stay private.</p></div>
    </div>
  );
}
