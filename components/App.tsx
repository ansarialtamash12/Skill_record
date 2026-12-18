"use client";
import { useState } from "react";
import { PROFILES } from "@/lib/data";
import Auth from "./Auth";
import { Demo, Monitor, OccView } from "./ai";
import { Dashboard, SkillsView, GapView } from "./views1";
import { CVStudio, CareerView, JobsView, TrackerView, Assistant, ProfileView } from "./views2";

const NAV: [string, [string, string][]][] = [
  ["Dashboard", [["Overview", "dash"]]],
  ["My Skills", [["Occupation Intelligence", "occ"], ["My Skills Intelligence", "skills"], ["Skill Assessment", "skills"], ["Skill Gap Analysis", "gap"], ["Skill Verification", "skills"]]],
  ["My Career", [["Career Roadmap", "career"], ["Learning Plan", "career"], ["Certifications", "career"]]],
  ["My Resume", [["Upload CV", "cv"], ["AI CV Analyzer", "cv"], ["CV Builder", "cv"], ["My CV Library", "cv"]]],
  ["Opportunities", [["Jobs Matched to Me", "jobs"], ["Saved Jobs", "jobs"], ["My Applications", "apps"]]],
  ["AI", [["Career Intelligence AI", "ai"], ["AI Services Monitor", "mon"]]],
  ["My Profile", [["Professional Profile", "profile"], ["Privacy & Settings", "profile"]]],
];

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [view, setView] = useState("dash");
  const [pid, setPid] = useState("doc");
  const p = PROFILES.find((x) => x.id === pid)!;
  const [skills, setSkills] = useState(p.skills);
  const [applied, setApplied] = useState<Record<number, number>>({});
  const [saved, setSaved] = useState<number[]>([]);
  const [chatOpen, setChatOpen] = useState(false);
  if (!authed) return <Auth onDone={() => setAuthed(true)} />;
  const go = (v: string) => { setView(v); setChatOpen(false); };
  const sw = (id: string) => { setPid(id); setSkills(PROFILES.find((x) => x.id === id)!.skills); };
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 overflow-y-auto bg-navy p-4 text-white lg:block">
        <div className="mb-1 px-2 text-lg font-bold">Skills Record</div>
        <div className="mb-5 px-2 text-xs text-white/60">Right Skills. Right People. Right Opportunities.</div>
        {NAV.map(([g, items]) => (
          <div key={g} className="mb-4">
            <div className="px-2 pb-1 text-xs font-semibold text-white/50">{g}</div>
            {items.map(([l, v]) => (
              <button key={l} onClick={() => go(v)} className={"block w-full rounded-md px-2 py-1.5 text-left text-sm transition " + (view === v && l === items.find((i) => i[1] === v)![0] ? "bg-white/15" : "text-white/75 hover:bg-white/10")}>{l}</button>
            ))}
          </div>
        ))}
      </aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b border-slate-200 bg-white/90 px-6 py-3 backdrop-blur">
          <Demo />
          <label className="flex items-center gap-2 text-sm text-slate-500">Demo profile
            <select className="inp w-auto font-medium text-navy" value={pid} onChange={(e) => sw(e.target.value)}>{PROFILES.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}</select></label>
          <div className="flex-1" />
          <select className="inp w-auto lg:hidden" value={view} onChange={(e) => go(e.target.value)}>
            {["dash", "occ", "skills", "gap", "career", "cv", "jobs", "apps", "ai", "mon", "profile"].map((v) => <option key={v}>{v}</option>)}</select>
          <button className="btn-o" onClick={() => go("mon")}>AI services</button>
          <button className="btn-o" onClick={() => setChatOpen(!chatOpen)}>Ask AI</button>
          <div className="grid h-9 w-9 place-items-center rounded-full bg-royal text-sm font-semibold text-white" title={p.name}>{p.name.replace("Dr. ", "").split(" ").map((w) => w[0]).join("")}</div>
        </header>
        <main className="p-6" key={pid}>
          {view === "dash" && <Dashboard skills={skills} go={go} p={p} />}
          {view === "occ" && <OccView p={p} />}
          {view === "skills" && <SkillsView skills={skills} setSkills={setSkills} />}
          {view === "gap" && <GapView go={go} p={p} />}
          {view === "cv" && <CVStudio skills={skills} p={p} />}
          {view === "career" && <CareerView p={p} />}
          {view === "jobs" && <JobsView p={p} applied={applied} setApplied={setApplied} saved={saved} setSaved={setSaved} go={go} />}
          {view === "apps" && <TrackerView applied={applied} />}
          {view === "ai" && <Assistant go={go} p={p} />}
          {view === "mon" && <Monitor p={p} />}
          {view === "profile" && <ProfileView skills={skills} p={p} />}
        </main>
      </div>
      {chatOpen && <div className="fixed bottom-4 right-4 z-20 w-[380px] max-w-[94vw] rounded-xl border border-slate-200 bg-white p-4 shadow-xl"><Assistant go={go} compact p={p} /></div>}
    </div>
  );
}
