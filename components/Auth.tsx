"use client";
import { useState } from "react";
const STEPS = ["Personal", "Your occupation", "Work preferences", "Build your record", "AI profile"];
export default function Auth({ onDone }: { onDone: () => void }) {
  const [mode, setMode] = useState<"login" | "reg">("login");
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const next = () => { if (step < 4) setStep(step + 1); else { setBusy(true); setTimeout(onDone, 1800); } };
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-navy p-12 text-white lg:flex">
        <div className="text-xl font-bold">Skills Record</div>
        <div>
          <h1 className="text-4xl font-bold leading-tight">Right skills.<br />Right people.<br />Right opportunities.</h1>
          <p className="mt-4 max-w-sm text-white/70">A skills record that stays with you from your first job to your last, so you always know what you have, what to learn next, and where it leads.</p>
        </div>
        <svg viewBox="0 0 320 90" className="w-full max-w-sm">
          {[20, 34, 52, 66, 90].map((h, i) => <rect key={i} x={10 + i * 62} y={90 - h} width="44" height={h} rx="6" fill={["#F2A65A", "#F2D45A", "#9BD05A", "#21B6A8", "#3978D5"][i]} />)}
        </svg>
      </div>
      <div className="grid place-items-center p-6">
        <div className="w-full max-w-md">
          {mode === "login" ? (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">Sign in</h2>
              <input className="inp" defaultValue="alex.johnson@example.com" aria-label="Email address" />
              <input className="inp" type="password" defaultValue="demo-password" aria-label="Password" />
              <div className="flex justify-between text-sm"><label><input type="checkbox" defaultChecked /> Remember me</label><button className="text-royal">Forgot password?</button></div>
              <button className="btn w-full" onClick={onDone}>Sign in</button>
              <button className="btn-o w-full" onClick={onDone}>Continue with Google</button>
              <p className="text-sm text-slate-500">New here? <button className="text-royal" onClick={() => setMode("reg")}>Create an account</button></p>
              <p className="text-xs text-slate-400">Demo only. Any credentials open the sample profile for Alex Johnson.</p>
            </div>
          ) : busy ? (
            <div className="text-center"><div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-teal" /><h2 className="text-xl font-bold text-navy">Welcome to your AI Skills Intelligence Profile</h2><p className="mt-2 text-sm text-slate-500">Building your initial skills profile (simulated)...</p></div>
          ) : (
            <div className="space-y-4">
              <div className="flex gap-1">{STEPS.map((s, i) => <div key={s} className={"h-1.5 flex-1 rounded " + (i <= step ? "bg-teal" : "bg-slate-200")} />)}</div>
              <h2 className="text-2xl font-bold text-navy">{STEPS[step]}</h2>
              {step === 0 && ["Full name", "Email", "Mobile number", "Country", "City", "Date of birth"].map(f => <input key={f} className="inp" placeholder={f} />)}
              {step === 1 && <><select className="inp" aria-label="Employment status">{["Employed", "Student", "Fresher", "Self-employed", "Freelancer", "Skilled worker", "Looking for work"].map(o => <option key={o}>{o}</option>)}</select>{["What is your current occupation?", "Which industry do you work in?", "Experience level", "Qualifications you hold"].map(f => <input key={f} className="inp" placeholder={f} />)}<p className="text-xs text-slate-500">Questions in the next step adapt to the occupation you enter (simulated in this demo).</p></>}
              {step === 2 && <>{["What work are you looking for?", "Preferred country or location", "Expected salary"].map(f => <input key={f} className="inp" placeholder={f} />)}<select className="inp"><option>Hybrid</option><option>Remote</option><option>On-site</option></select></>}
              {step === 3 && <div className="space-y-2 text-sm"><p className="text-slate-600">No CV? No problem. Choose how to start:</p>{["Upload CV (PDF or DOCX)", "Create profile by voice (simulated)", "Answer guided questions", "Upload certificates", "Enter experience and practical skills"].map(o => <button key={o} className="btn-o w-full justify-start">{o}</button>)}</div>}
              {step === 4 && <p className="text-sm text-slate-600">We will create a starting skills profile from your CV and answers. You can review and edit everything afterwards. Profile completion starts at 85%.</p>}
              <div className="flex gap-2">{step > 0 && <button className="btn-o" onClick={() => setStep(step - 1)}>Back</button>}<button className="btn flex-1" onClick={next}>{step === 4 ? "Build my profile" : "Continue"}</button></div>
              <button className="text-sm text-royal" onClick={() => { setMode("login"); setStep(0); }}>Back to sign in</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
