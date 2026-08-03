"use client";
import dynamic from "next/dynamic";
import Footer from "./footer";
import Hero from "./hero";
import Examples from "./examples";
import Workspace from "./workspace";

import Navbar from "./navbar";
import { useEffect, useMemo, useState } from "react";
import { specs } from "../lib/specs";
import { sandboxDocument } from "../lib/sandbox";
import { defaultSettings, readProjects, readSettings, writeProjects, type AppProject } from "../lib/local-data";
import { useSpeechRecognition } from "../hooks/use-speech-recognition";

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), { ssr: false, loading: () => <div className="code-loading">Loading code editor…</div> });
const suggestions = ["Expense Tracker", "Study Planner", "Portfolio Website", "Recipe Manager", "Travel Planner", "Workout Tracker", "Invoice Generator", "Attendance System", "CRM Dashboard", "Inventory Management", "Hospital Dashboard", "Task Manager", "Weather App", "Budget Planner", "School Management System"];
type HistoryItem = { id: string; prompt: string; html: string; createdAt: number };
const historyKey = "voice-to-app-history";

export default function VoiceToApp() {
  const [live, setLive] = useState(false), [ready, setReady] = useState(false), [prompt, setPrompt] = useState(""), [html, setHtml] = useState(""), [activeDemo, setActiveDemo] = useState<number | null>(null), [loading, setLoading] = useState(false), [error, setError] = useState(""), [theme, setTheme] = useState<"light" | "dark">("dark"), [tab, setTab] = useState<"preview" | "code">("preview"), [device, setDevice] = useState("desktop"), [history, setHistory] = useState<HistoryItem[]>([]), [projects, setProjects] = useState<AppProject[]>([]), [copied, setCopied] = useState(false), [full, setFull] = useState(false), [editMode, setEditMode] = useState(false), [voiceFeedback, setVoiceFeedback] = useState(false), [voiceLanguage, setVoiceLanguage] = useState(defaultSettings.voiceLanguage), [speechRate, setSpeechRate] = useState(defaultSettings.speechRate);
  const speech = useSpeechRecognition(voiceLanguage, setPrompt);
  const preview = useMemo(() => html ? sandboxDocument(html) : "", [html]);
  useEffect(() => { const stored=localStorage.getItem(historyKey); if(stored) setHistory(JSON.parse(stored)); const settings=readSettings(); setTheme(settings.theme); setVoiceFeedback(settings.voiceFeedback); setVoiceLanguage(settings.voiceLanguage); setSpeechRate(settings.speechRate); setProjects(readProjects()); fetch("/api/mode").then(r=>r.json()).then(data=>setLive(Boolean(data.live))).catch(()=>setLive(false)).finally(()=>setReady(true)); }, []);
  function saveHistory(item: HistoryItem) { const next=[item,...history.filter(x=>x.id!==item.id)].slice(0,8); setHistory(next); localStorage.setItem(historyKey,JSON.stringify(next)); }
  function chooseDemo(index: number) { const spec=specs[index]; setActiveDemo(index); setPrompt(spec.transcript); setHtml(spec.html); setError(""); setTab("preview"); }
  async function generate() { if(!prompt.trim()||loading) return; if(!live) { setError("Live AI is not configured. Try a bundled demo, or add GEMINI_API_KEY and set DEMO_MODE=false."); return; } setLoading(true); setError(""); setActiveDemo(null); try { const res=await fetch("/api/build",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({spec:prompt,currentHtml:editMode?html:undefined})}); const data=await res.json(); if(!res.ok) throw new Error(data.error); setHtml(data.html); setTab("preview"); setEditMode(false); saveHistory({id:crypto.randomUUID(),prompt,html:data.html,createdAt:Date.now()}); if(voiceFeedback&&"speechSynthesis" in window){const utterance=new SpeechSynthesisUtterance("Your application has been generated successfully.");utterance.rate=speechRate;window.speechSynthesis.speak(utterance);} } catch(e) { setError(e instanceof Error?e.message:"Something went wrong. Please retry."); } finally { setLoading(false); } }
  function applyTweak() { if(activeDemo===null) return; setHtml(specs[activeDemo].tweak.html); }
  async function copy() { await navigator.clipboard.writeText(html); setCopied(true); setTimeout(()=>setCopied(false),1800); }
  function download() { const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([html],{type:"text/html"})); a.download="voice-to-app.html"; a.click(); URL.revokeObjectURL(a.href); }
  async function downloadZip() { const JSZip=(await import("jszip")).default; const zip=new JSZip(); zip.file("index.html",html); const blob=await zip.generateAsync({type:"blob"}); const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="voice-to-app.zip"; a.click(); URL.revokeObjectURL(a.href); }
  function saveProject() { if(!html)return; const project={id:crypto.randomUUID(),name:prompt.slice(0,42)||"Untitled app",prompt,voiceTranscript:speech.transcript,html,updatedAt:Date.now()};const next=[project,...projects].slice(0,30);setProjects(next);writeProjects(next); }
  const steps=["Thinking…","Planning layout…","Generating HTML…","Styling…","Adding interactions…","Optimizing responsiveness…"];
  return <div className={`product ${theme}`}>
    <div className="bg-particles">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>
   <Navbar
  theme={theme}
  live={live}
  ready={ready}
  onThemeToggle={() =>
    setTheme(theme === "light" ? "dark" : "light")
  }
  onLogoClick={() => {
    setHtml("");
    setActiveDemo(null);
  }}
/>
    {!html && <>
    <Hero
  onStart={() =>
    document
      .getElementById("workspace")
      ?.scrollIntoView({
        behavior: "smooth",
      })
  }
  onDemo={() => chooseDemo(0)}
/>
  
      <section className="momentum"><span>01 · Describe it</span><i>→</i><span>02 · Watch it build</span><i>→</i><span>03 · Make it yours</span></section>
      <Examples
  onSelect={(title) =>
    setPrompt(
      `Build a professional ${title} with modern UI, responsive layout and dashboard.`
    )
  }
/>
      <section className="feature-row"><article><span>01</span><h3>One self-contained file</h3><p>Every app includes its HTML, CSS, and JavaScript—nothing else to install.</p></article><article><span>02</span><h3>Safe by design</h3><p>Interactive previews run in a tightly isolated browser sandbox.</p></article><article><span>03</span><h3>Made to keep moving</h3><p>Inspect source, refine the result, or download a portable HTML file.</p></article></section>
    </>}
    <section id="workspace" className={`workspace ${html?"workspace-active":""}`}><aside className="composer"><div className="panel-heading"><p className="eyebrow">{live?"GEMINI WORKSPACE":"DEMO WORKSPACE"}</p><h2>{html?"Keep shaping it.":"What will you build?"}</h2><p>{live?"Describe the experience, features, and visual direction you have in mind.":"Try a local example or configure Gemini to generate any app."}</p></div><label className="prompt-label" htmlFor="app-prompt">{editMode?"Voice or text change":"Your app brief"} <span>{prompt.length}/2000</span></label><textarea id="app-prompt" maxLength={2000} value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder={editMode?"Make the buttons blue, add charts, or use glassmorphism…":"Build an expense tracker with monthly charts, category budgets, and a calm dark interface…"}/><div className="voice-controls"><button className={`mic-button ${speech.status==="listening"?"listening":""}`} onClick={speech.status==="listening"?speech.pause:speech.status==="paused"?speech.resume:speech.start} aria-label="Start or pause voice input">◉</button><div><b>{speech.status==="listening"?"Listening":speech.status==="paused"?"Paused":"Voice input"}</b><span>{speech.status==="listening"?`${speech.duration}s · tap to pause`:speech.status==="unsupported"?"Not supported in this browser":"Speak naturally; edit before generating."}</span></div>{speech.status==="listening"||speech.status==="paused"?<button className="stop-voice" onClick={speech.stop}>Stop</button>:null}</div>{speech.error&&<p className="voice-error" role="status">{speech.error}</p>}<div className="composer-tools"><span>{live?"Gemini 2.5 Flash":"Local-first demo"}</span>{html&&<button className="quiet-action" onClick={()=>{setEditMode(true);setPrompt("")}}>Edit this app</button>}</div><button className="primary generate" disabled={!prompt.trim()||loading} onClick={generate}>{loading?(editMode?"Applying changes…":"Building your app…"):(editMode?"Apply changes →":"Generate with AI →")}</button>{html&&<button className="quiet-action" onClick={saveProject}>Save project locally</button>}{!live&&<button className="quiet-action" onClick={()=>chooseDemo(0)}>Or start with a demo</button>}
      <div className="suggestion-wrap"><p>Try a prompt</p><div className="suggestions">{suggestions.slice(0,9).map(item=><button key={item} onClick={()=>setPrompt(`Build a ${item.toLowerCase()} with a polished, useful interface.`)}>{item}</button>)}</div></div>
      {history.length>0&&<div className="history"><div><p>Recent generations</p><button aria-label="Clear history" onClick={()=>{setHistory([]);localStorage.removeItem(historyKey)}}>Clear</button></div>{history.slice(0,3).map(item=><button key={item.id} onClick={()=>{setHtml(item.html);setPrompt(item.prompt);setActiveDemo(null)}}><span>{item.prompt}</span><i>↗</i></button>)}</div>}
    </aside>
    <section className="preview-panel"><div className="preview-bar"><div className="view-tabs"><button className={tab==="preview"?"selected":""} onClick={()=>setTab("preview")}>Preview</button><button className={tab==="code"?"selected":""} disabled={!html} onClick={()=>setTab("code")}>Code</button></div>{html&&<div className="preview-actions"><span className="devices" aria-label="Preview device"><button onClick={()=>setDevice("desktop")} aria-pressed={device==="desktop"}>Desktop</button><button onClick={()=>setDevice("tablet")} aria-pressed={device==="tablet"}>Tablet</button><button onClick={()=>setDevice("mobile")} aria-pressed={device==="mobile"}>Mobile</button></span><button aria-label="Copy generated code" onClick={copy}>{copied?"Copied":"Copy"}</button><button onClick={download}>Download</button><button aria-label="Fullscreen preview" onClick={()=>setFull(true)}>⛶</button></div>}</div>{loading?<div className="loading-state"><div className="load-orb"/><div className="load-orb"></div><h3>Turning your idea into an app</h3><p>Gemini is composing a self-contained experience.</p><div className="progress-steps">{steps.map((step,i)=><div key={step} style={{animationDelay:`${i*.5}s`}}><i/> {step}</div>)}</div></div>:error?<div className="error-state"><span>!</span><h3>We couldn’t build that just yet.</h3><p>{error}</p><div><button className="primary" onClick={generate}>Retry</button><button className="secondary" onClick={()=>chooseDemo(0)}>Use demo instead</button></div></div>:!html?<div className="empty-preview"><div className="preview-illustration"><span/><span/><span/></div><h3>Your app will appear here.</h3><p>Pick a sample or describe an app on the left. The preview stays private and isolated.</p></div>:tab==="preview"?<div className={`frame-wrap ${device}`}><iframe title="Generated application preview" data-testid="app-preview" sandbox="allow-scripts" srcDoc={preview}/></div>:<div className="code code-pane"><CodeMirror value={html} editable={false}theme="dark" basicSetup={{lineNumbers:true,foldGutter:false}} /></div>}{html&&activeDemo!==null&&<div className="tweakbar"><span>Demo app ready</span><button onClick={applyTweak}>✦ {specs[activeDemo].tweak.label}</button></div>}</section>
    </section>
    <Footer />
    {full&&<div className="fullscreen" role="dialog" aria-modal="true" aria-label="Fullscreen generated preview"><button onClick={()=>setFull(false)} className="close">Close ×</button><iframe title="Fullscreen generated application preview" sandbox="allow-scripts" srcDoc={preview}/></div>}
  </div>;
}
