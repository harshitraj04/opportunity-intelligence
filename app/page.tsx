"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Bell, Bookmark, BriefcaseBusiness, Building2,
  Check, ChevronDown, Compass, FileText, Filter, Globe2, LayoutDashboard,
  Lightbulb, Linkedin, Menu, MessageSquareText, MoreHorizontal, Plus,
  Search, Settings2, Sparkles, Target, TrendingUp, Users, WandSparkles,
  X, Zap, MapPin, Clock3, ExternalLink, ShieldCheck, CircleHelp
} from "lucide-react";

type Opportunity = {
  company: string; initials: string; role: string; category: string;
  location: string; signal: string; fit: number; reason: string; color: string;
};

const opportunities: Opportunity[] = [
  { company:"Perplexity", initials:"P", role:"AI Product Manager", category:"Product · AI", location:"San Francisco / Remote", signal:"New product expansion", fit:96, reason:"Your data platform experience maps to their answer quality and product analytics challenges.", color:"#25243a" },
  { company:"Mercor", initials:"M", role:"Product Operations Lead", category:"Product · Operations", location:"Remote · Global", signal:"Team scaling", fit:92, reason:"A fast-growing AI team where technical fluency and cross-functional execution matter.", color:"#d9f2e8" },
  { company:"Sarvam AI", initials:"S", role:"Associate Product Manager", category:"AI · Product", location:"Bengaluru, India", signal:"Recent product launch", fit:89, reason:"Your engineering background and interest in applied AI create a credible transition story.", color:"#f8e5d8" },
  { company:"Linear", initials:"L", role:"Product Analyst", category:"Product · SaaS", location:"Remote / New York", signal:"Hiring momentum", fit:84, reason:"Strong overlap with product analytics, workflow tools and customer-centric problem solving.", color:"#eeeaff" },
];

const navItems = [
  { label:"Overview", icon:LayoutDashboard },
  { label:"Discover opportunities", icon:Compass },
  { label:"Company intelligence", icon:Building2 },
  { label:"People & connections", icon:Users },
  { label:"Outreach studio", icon:MessageSquareText },
  { label:"Career strategy", icon:Target },
];

export default function Home() {
  const [view, setView] = useState("landing");
  const [activeNav, setActiveNav] = useState("Overview");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All opportunities");
  const [saved, setSaved] = useState<string[]>([]);
  const [selected, setSelected] = useState<Opportunity | null>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [profileName, setProfileName] = useState("Alex Morgan");
  const [toast, setToast] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const filtered = useMemo(() => opportunities.filter(o =>
    (filter === "All opportunities" || (filter === "Best fit" ? o.fit >= 90 : o.category.toLowerCase().includes(filter.toLowerCase()))) &&
    (o.company + o.role + o.category + o.location).toLowerCase().includes(query.toLowerCase())
  ), [filter, query]);

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  if (view === "landing") return (
    <main className="min-h-screen overflow-hidden bg-white">
      <header className="shell flex h-[76px] items-center justify-between border-b border-[#f0eff5]">
        <button onClick={() => setView("landing")} className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6958e8] text-white"><Compass size={19}/></span>
          <span className="font-display text-[19px] font-extrabold tracking-[-.06em]">northstar<span className="text-[#6958e8]">.</span></span>
        </button>
        <nav className="hide-mobile flex items-center gap-9">
          <a className="nav-link" href="#how-it-works">How it works</a>
          <a className="nav-link" href="#platform">Platform</a>
          <a className="nav-link" href="#principles">Our approach</a>
        </nav>
        <div className="flex items-center gap-3">
          <button className="hide-mobile nav-link" onClick={() => setView("dashboard")}>Log in</button>
          <button className="btn-primary flex items-center gap-2" onClick={() => setView("dashboard")}>Get early access <ArrowRight size={14}/></button>
        </div>
      </header>

      <section className="hero-grid relative">
        <div className="shell relative grid min-h-[650px] grid-cols-2 items-center gap-12 py-20">
          <div className="relative z-10 max-w-[570px]">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#e8e4ff] bg-white px-3 py-2 text-[11px] font-bold text-[#6756d9] shadow-sm"><Sparkles size={13}/> A more intelligent way to move forward</div>
            <h1 className="hero-title font-display text-[62px] font-extrabold leading-[1.08] tracking-[-.065em] text-[#171725]">Your next move<br/>is <span className="text-[#6958e8]">out there.</span><br/>Let's find it.</h1>
            <p className="mt-7 max-w-[470px] text-[16px] leading-7 text-[#737584]">Go beyond job boards. Discover companies on the rise, understand where your skills matter, and build the relationships that move your career forward.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button className="btn-primary flex items-center gap-2 px-5 py-3.5" onClick={() => setView("dashboard")}>Explore the platform <ArrowRight size={15}/></button>
              <a href="#how-it-works" className="btn-secondary px-5 py-3.5">See how it works</a>
            </div>
            <div className="mt-10 flex items-center gap-5 text-[11px] font-semibold text-[#858694]">
              <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-[#6958e8]"/> Your data stays yours</span>
              <span className="h-1 w-1 rounded-full bg-[#c8c6d1]"/>
              <span>Built for thoughtful career moves</span>
            </div>
          </div>
          <div className="relative hidden h-[470px] items-center justify-center md:flex">
            <div className="absolute right-0 top-4 h-[400px] w-[400px] rounded-full bg-[#f0edff] blur-[2px]"/>
            <div className="glass-card relative z-10 w-[440px] rounded-2xl p-5">
              <div className="flex items-center justify-between border-b border-[#efedf5] pb-4">
                <div><div className="text-[11px] font-bold text-[#8c8b99]">YOUR OPPORTUNITY RADAR</div><div className="mt-1 font-display text-[17px] font-bold tracking-tight">Signals worth your attention</div></div>
                <span className="rounded-lg bg-[#f1efff] p-2 text-[#6958e8]"><WandSparkles size={17}/></span>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#f8f7fc] p-3">
                <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#242337] text-sm font-bold text-white">P</span><div><div className="text-[13px] font-bold">Perplexity</div><div className="text-[10px] text-[#8b8b98]">AI · San Francisco</div></div></div>
                <span className="pill bg-[#e9f8f0] text-[#24875a]">96% fit</span>
              </div>
              <div className="mt-3 rounded-xl border border-[#efedf5] p-3.5">
                <div className="flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-wider text-[#9695a2]">Why this matters</span><TrendingUp size={15} className="text-[#6958e8]"/></div>
                <p className="mt-2 text-[12px] leading-5 text-[#626474]">Your data engineering experience could help their product team improve answer quality and product analytics.</p>
                <div className="mt-3 flex flex-wrap gap-1.5"><span className="tag">AI product</span><span className="tag">Data platforms</span><span className="tag">Growth signal</span></div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#f8f7fc] p-3"><div className="text-[10px] text-[#92919f]">New signals</div><div className="mt-1 font-display text-2xl font-extrabold">+18</div><div className="text-[10px] text-[#7f8090]">this week</div></div>
                <div className="rounded-xl bg-[#f8f7fc] p-3"><div className="text-[10px] text-[#92919f]">Potential matches</div><div className="mt-1 font-display text-2xl font-extrabold">42</div><div className="text-[10px] text-[#7f8090]">across 12 industries</div></div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[10px] text-[#92919f]"><span className="h-1.5 w-1.5 rounded-full bg-[#36b77a]"/> Intelligence preview · Illustrative data</div>
            </div>
            <div className="absolute -bottom-1 -left-2 z-20 rounded-xl border border-[#eeeaf9] bg-white p-3.5 shadow-xl">
              <div className="flex items-center gap-2"><span className="rounded-lg bg-[#e9f8f0] p-2 text-[#26915f]"><Users size={15}/></span><div><div className="text-[11px] font-bold">People to know</div><div className="text-[10px] text-[#92919f]">Find your path in</div></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#f0eff5] bg-[#fcfbff] py-7">
        <div className="shell flex flex-wrap items-center justify-center gap-x-12 gap-y-3 text-center text-[11px] font-bold uppercase tracking-[.13em] text-[#9998a5]"><span>Career intelligence</span><span className="text-[#d8d5e2]">✳</span><span>Company signals</span><span className="text-[#d8d5e2]">✳</span><span>Meaningful connections</span><span className="text-[#d8d5e2]">✳</span><span>Human-led action</span></div>
      </section>

      <section id="how-it-works" className="shell py-24">
        <div className="mx-auto max-w-[620px] text-center"><div className="text-[11px] font-bold uppercase tracking-[.16em] text-[#6958e8]">A different kind of career platform</div><h2 className="font-display mt-4 text-[39px] font-extrabold leading-tight tracking-[-.055em]">Less searching. More <span className="text-[#6958e8]">signal.</span></h2><p className="mt-4 text-[14px] leading-7 text-[#777987]">The best opportunities don't always start with a job post. We help you see the bigger picture and make your next move with intent.</p></div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[{n:"01",icon:Lightbulb,title:"Understand your edge",desc:"Build a clear picture of your strengths, ambitions and the value you bring to a team."},{n:"02",icon:Globe2,title:"See around corners",desc:"Spot company momentum, emerging needs and opportunities before they become obvious."},{n:"03",icon:MessageSquareText,title:"Make the connection",desc:"Find relevant people, start thoughtful conversations and build relationships that last."}].map(item=><div key={item.n} className="card p-7"><div className="flex items-center justify-between"><span className="rounded-xl bg-[#f0edff] p-3 text-[#6958e8]"><item.icon size={20}/></span><span className="font-display text-[12px] font-bold text-[#c2bfce]">{item.n}</span></div><h3 className="font-display mt-7 text-[18px] font-extrabold tracking-tight">{item.title}</h3><p className="mt-3 text-[13px] leading-6 text-[#777987]">{item.desc}</p></div>)}
        </div>
      </section>

      <section id="platform" className="bg-[#171725] py-24 text-white">
        <div className="shell grid items-center gap-12 md:grid-cols-2">
          <div><div className="text-[11px] font-bold uppercase tracking-[.16em] text-[#a99fff]">Built around your ambition</div><h2 className="font-display mt-4 text-[40px] font-extrabold leading-tight tracking-[-.055em]">A clearer view of<br/>what's <span className="text-[#a99fff]">possible.</span></h2><p className="mt-5 max-w-[430px] text-[14px] leading-7 text-[#b4b3c1]">Bring your career context into one place. Explore companies, understand the people behind them, and turn insight into a considered next step.</p><button onClick={()=>setView("dashboard")} className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-[13px] font-bold text-[#27243b]">Explore the workspace <ArrowUpRight size={15}/></button></div>
          <div className="grid grid-cols-2 gap-3">{[{icon:BriefcaseBusiness,title:"Opportunity map",desc:"Find teams where your skills can make a difference."},{icon:Building2,title:"Company context",desc:"Understand products, momentum and challenges."},{icon:Users,title:"People graph",desc:"Discover relevant decision-makers and connections."},{icon:Zap,title:"Outreach studio",desc:"Turn research into authentic conversations."}].map(x=><div key={x.title} className="rounded-xl border border-white/10 bg-white/[.05] p-5"><x.icon size={19} className="text-[#b3aaff]"/><div className="mt-5 text-[14px] font-bold">{x.title}</div><div className="mt-2 text-[11px] leading-5 text-[#aaa9b9]">{x.desc}</div></div>)}</div>
        </div>
      </section>

      <section id="principles" className="shell py-20 text-center"><div className="mx-auto max-w-[600px]"><ShieldCheck size={25} className="mx-auto text-[#6958e8]"/><h2 className="font-display mt-5 text-[30px] font-extrabold tracking-[-.045em]">Intelligence should empower you.</h2><p className="mt-4 text-[13px] leading-6 text-[#777987]">Your career is personal. Your data should be treated that way. We are building with privacy, transparency and human choice at the centre. No messages sent without your say-so. No black-box career decisions.</p></div></section>
      <footer className="border-t border-[#efedf4] py-7"><div className="shell flex flex-wrap items-center justify-between gap-4"><div className="font-display text-[16px] font-extrabold tracking-[-.05em]">northstar<span className="text-[#6958e8]">.</span></div><div className="text-[11px] text-[#9998a5]">A more thoughtful way to find what's next. · Early product preview</div><div className="text-[11px] text-[#9998a5]">© 2026 Northstar</div></div></footer>
    </main>
  );

  return (
    <div className="min-h-screen bg-[#f8f8fb]">
      <header className="fixed top-0 z-30 flex h-[66px] w-full items-center justify-between border-b border-[#ececf1] bg-white/95 px-5 backdrop-blur md:px-8">
        <div className="flex items-center gap-3"><button className="md:hidden" onClick={()=>setMobileMenu(!mobileMenu)}><Menu size={19}/></button><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#6958e8] text-white"><Compass size={17}/></span><span className="font-display text-[17px] font-extrabold tracking-[-.06em]">northstar<span className="text-[#6958e8]">.</span></span><span className="ml-2 hidden rounded-md bg-[#f2f0ff] px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-[#6958e8] sm:inline">Preview</span></div>
        <div className="hidden w-[330px] items-center gap-2 rounded-lg border border-[#ececf1] bg-[#fafafd] px-3 py-2 md:flex"><Search size={14} className="text-[#9a9ba7]"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search companies, roles, people..." className="w-full bg-transparent text-[11px] outline-none"/></div>
        <div className="flex items-center gap-4"><button onClick={()=>notify("You're all caught up.")} className="relative text-[#777987]"><Bell size={17}/><span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#ed8e75] ring-2 ring-white"/></button><button onClick={()=>setShowProfile(true)} className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e9e5ff] text-[11px] font-bold text-[#5d4ed2]">{profileName.split(" ").map(x=>x[0]).join("").slice(0,2)}</span><span className="hide-mobile text-[12px] font-bold">{profileName}</span><ChevronDown size={13} className="hide-mobile text-[#999]"/></button></div>
      </header>

      {mobileMenu && <div className="fixed inset-0 z-40 bg-black/20 md:hidden" onClick={()=>setMobileMenu(false)}><aside className="h-full w-[270px] bg-white p-5" onClick={e=>e.stopPropagation()}><button onClick={()=>setMobileMenu(false)} className="mb-5"><X/></button>{navItems.map(n=><button key={n.label} onClick={()=>{setActiveNav(n.label);setMobileMenu(false)}} className="sidebar-item w-full"><n.icon size={16}/>{n.label}</button>)}</aside></div>}

      <div className="flex pt-[66px]">
        <aside className="sidebar fixed bottom-0 left-0 top-[66px] z-20 hidden w-[238px] border-r border-[#ececf1] bg-white px-4 py-6 md:block">
          <div className="mb-3 px-3 text-[9px] font-bold uppercase tracking-[.15em] text-[#aaaab5]">Workspace</div>
          {navItems.map(n=><button key={n.label} onClick={()=>setActiveNav(n.label)} className={`sidebar-item mb-1 w-full ${activeNav===n.label?"selected":""}`}><n.icon size={16}/>{n.label}{n.label==="Discover opportunities"&&<span className="ml-auto rounded-full bg-[#e9e5ff] px-1.5 py-0.5 text-[9px] text-[#6958e8]">4</span>}</button>)}
          <div className="mb-3 mt-9 px-3 text-[9px] font-bold uppercase tracking-[.15em] text-[#aaaab5]">Personal</div>
          <button onClick={()=>setShowProfile(true)} className="sidebar-item w-full"><Settings2 size={16}/>Profile & preferences</button>
          <button onClick={()=>notify("Help centre coming soon.")} className="sidebar-item w-full"><CircleHelp size={16}/>Help & support</button>
          <div className="absolute bottom-5 left-4 right-4 rounded-xl bg-[#f7f6ff] p-4"><div className="flex items-center gap-2 text-[11px] font-bold text-[#5142c9]"><Sparkles size={14}/> Your next chapter</div><p className="mt-2 text-[10px] leading-5 text-[#77748e]">A little progress, consistently made, adds up.</p><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e5e1fb]"><div className="h-full w-[42%] rounded-full bg-[#7868eb]"/></div><div className="mt-1.5 text-right text-[9px] text-[#8985a1]">Profile strength · 42%</div></div>
        </aside>

        <main className="main-content min-h-[calc(100vh-66px)] w-full p-7 md:ml-[238px] md:p-9">
          <div className="mx-auto max-w-[1120px]">
            <div className="mb-7 flex flex-wrap items-start justify-between gap-4"><div><div className="text-[11px] font-semibold text-[#9999a6]">MONDAY, DECEMBER 8, 2026</div><h1 className="font-display mt-2 text-[27px] font-extrabold tracking-[-.05em]">{activeNav==="Overview"?"Your opportunity landscape":activeNav}</h1><p className="mt-1 text-[12px] text-[#858694]">A clearer picture of where you could make your next impact.</p></div><button onClick={()=>notify("Your latest intelligence scan is up to date.")} className="btn-secondary flex items-center gap-2"><Sparkles size={14} className="text-[#6958e8]"/> Refresh insights</button></div>

            {activeNav==="Overview" || activeNav==="Discover opportunities" ? <>
              <div className="hero-card relative mb-6 overflow-hidden rounded-2xl bg-[#24213b] p-7 text-white md:p-8"><div className="absolute -right-12 -top-24 h-72 w-72 rounded-full bg-[#6554dc]/30 blur-3xl"/><div className="relative z-10 max-w-[650px]"><div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-[#b9b0ff]"><Sparkles size={13}/> Your career intelligence briefing</div><h2 className="font-display mt-4 text-[24px] font-extrabold tracking-[-.04em]">Good morning, {profileName.split(" ")[0]}.</h2><p className="mt-2 max-w-[560px] text-[12px] leading-6 text-[#c0bfd0]">We found a few interesting signals across AI and product teams. Here's where your experience could create value.</p><div className="mt-5 flex flex-wrap gap-2"><span className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 text-[10px] text-[#e5e2ff]">AI & emerging tech</span><span className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 text-[10px] text-[#e5e2ff]">Product management</span><span className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 text-[10px] text-[#e5e2ff]">India · Remote</span></div></div><div className="absolute bottom-6 right-7 hidden h-28 w-28 items-center justify-center rounded-full border border-white/10 md:flex"><div className="absolute inset-2 rounded-full border border-dashed border-[#a89cff]/50"/><Compass size={35} className="text-[#b9b0ff]"/></div></div>

              <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">{[{label:"Relevant opportunities",value:"42",change:"+12 this week",icon:Compass},{label:"Companies to watch",value:"18",change:"Across 6 sectors",icon:Building2},{label:"People to connect with",value:"26",change:"8 shared connections",icon:Users},{label:"Profile strength",value:"42%",change:"Complete your profile",icon:TrendingUp}].map(m=><div key={m.label} className="card p-4"><div className="flex items-center justify-between"><span className="text-[10px] font-semibold text-[#858694]">{m.label}</span><m.icon size={15} className="text-[#9388e8]"/></div><div className="metric mt-3 text-[27px] font-extrabold">{m.value}</div><div className="mt-1 text-[10px] text-[#8a8b98]">{m.change}</div></div>)}</div>

              <div className="dashboard-grid grid grid-cols-[1fr_285px] gap-5">
                <section className="card overflow-hidden"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efeff3] p-5"><div><h3 className="font-display text-[14px] font-extrabold tracking-tight">Opportunities worth exploring</h3><p className="mt-1 text-[10px] text-[#9293a0]">Ranked by relevance to your career direction</p></div><button className="flex items-center gap-1.5 text-[10px] font-bold text-[#6958e8]" onClick={()=>setActiveNav("Discover opportunities")}>View all <ArrowRight size={12}/></button></div>
                  <div className="flex flex-wrap items-center gap-2 border-b border-[#f0f0f4] px-5 py-3"><div className="flex items-center gap-2 rounded-lg border border-[#ececf1] px-2.5 py-2 md:hidden"><Search size={12}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search..." className="w-28 text-[10px] outline-none"/></div><Filter size={13} className="text-[#9999a5]"/>{["All opportunities","Best fit","AI","Product"].map(f=><button key={f} onClick={()=>setFilter(f)} className={`rounded-md px-2.5 py-1.5 text-[10px] font-semibold ${filter===f?"bg-[#f0edff] text-[#6252d5]":"text-[#858694] hover:bg-[#f7f7fa]"}`}>{f}</button>)}</div>
                  <div>{filtered.map((o,i)=><div key={o.company} onClick={()=>setSelected(o)} className="opportunity-row flex cursor-pointer items-center gap-3 border-b border-[#f1f1f5] px-5 py-4 last:border-0"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[14px] font-extrabold" style={{background:o.color,color:o.color==="#25243a"?"white":"#504b72"}}>{o.initials}</div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="text-[12px] font-bold">{o.company}</span><span className="tag">{o.signal}</span></div><div className="mt-1 text-[11px] text-[#777987]">{o.role} <span className="text-[#c3c2cc]">·</span> {o.location}</div></div><div className="hidden text-right sm:block"><div className="text-[13px] font-extrabold text-[#328866]">{o.fit}%</div><div className="text-[9px] text-[#9696a2]">match</div></div><button onClick={e=>{e.stopPropagation();setSaved(s=>s.includes(o.company)?s.filter(x=>x!==o.company):[...s,o.company]);notify(saved.includes(o.company)?"Removed from saved":"Opportunity saved")}} className="rounded-lg p-2 text-[#a0a0ac] hover:bg-[#f1efff] hover:text-[#6958e8]"><Bookmark size={15} fill={saved.includes(o.company)?"currentColor":"none"}/></button><ArrowUpRight size={14} className="text-[#b0afba]"/></div>)}</div>
                  {filtered.length===0&&<div className="p-8 text-center text-[12px] text-[#9293a0]">No matches found. Try another search.</div>}
                </section>
                <div className="space-y-5">
                  <section className="card p-5"><div className="flex items-center justify-between"><h3 className="font-display text-[13px] font-extrabold">Your next best steps</h3><span className="rounded-md bg-[#f0edff] p-1.5 text-[#6958e8]"><Target size={14}/></span></div><div className="mt-4 space-y-4">{[{t:"Add your latest experience",d:"Help us understand your strengths",p:"5 min"},{t:"Choose target companies",d:"Focus your opportunity radar",p:"3 min"},{t:"Review your AI product story",d:"Make your transition narrative clear",p:"8 min"}].map((x,i)=><div key={x.t} className="flex gap-3"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#e6e3f7] text-[10px] font-bold text-[#6958e8]">{i+1}</span><div className="flex-1"><div className="text-[11px] font-bold">{x.t}</div><div className="mt-1 text-[10px] text-[#8d8e9b]">{x.d}</div></div><span className="text-[9px] text-[#a0a0ab]">{x.p}</span></div>)}</div><button onClick={()=>setShowProfile(true)} className="btn-secondary mt-5 w-full">Complete your profile <ArrowRight size={12} className="ml-1 inline"/></button></section>
                  <section className="rounded-xl border border-[#e9e5ff] bg-[#f5f3ff] p-5"><div className="flex items-center gap-2 text-[11px] font-bold text-[#5f50c9]"><Lightbulb size={15}/> A thought to consider</div><p className="mt-3 text-[11px] leading-5 text-[#686482]">Your engineering experience is an advantage. Look for product teams that value technical depth alongside customer empathy.</p><div className="mt-3 text-[9px] font-semibold text-[#8a82bd]">CAREER INSIGHT · PREVIEW</div></section>
                </div>
              </div>
            </> : <section className="card p-8 md:p-12"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f0edff] text-[#6958e8]"><Sparkles size={22}/></div><h2 className="font-display mt-6 text-[22px] font-extrabold">{activeNav}</h2><p className="mt-2 max-w-[520px] text-[13px] leading-6 text-[#777987]">This workspace is part of the product roadmap. The first preview focuses on opportunity discovery. We'll connect company research, people intelligence and outreach workflows in upcoming iterations.</p><div className="mt-6 flex flex-wrap gap-2"><span className="tag">Planned for next milestone</span><span className="tag">Your feedback shapes the roadmap</span></div><button className="btn-primary mt-7" onClick={()=>setActiveNav("Overview")}>Back to overview</button></section>}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#a1a1ad]"><span>Northstar · Opportunity intelligence preview</span><span className="flex items-center gap-1"><ShieldCheck size={12}/> Sample data · No real opportunities verified</span></div>
          </div>
        </main>
      </div>

      {selected&&<div className="fixed inset-0 z-50 flex items-center justify-center bg-[#171725]/35 p-4" onClick={()=>setSelected(null)}><div className="w-full max-w-[490px] rounded-2xl bg-white p-6 shadow-2xl" onClick={e=>e.stopPropagation()}><div className="flex items-start justify-between"><div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl text-[15px] font-extrabold" style={{background:selected.color,color:selected.color==="#25243a"?"white":"#504b72"}}>{selected.initials}</span><div><div className="font-display text-[17px] font-extrabold">{selected.company}</div><div className="text-[11px] text-[#858694]">{selected.category}</div></div></div><button onClick={()=>setSelected(null)}><X size={18} className="text-[#999]"/></button></div><div className="mt-6 text-[10px] font-bold uppercase tracking-wider text-[#9696a2]">Potential opportunity</div><h3 className="mt-1 text-[18px] font-bold">{selected.role}</h3><div className="mt-2 flex items-center gap-2 text-[11px] text-[#858694]"><MapPin size={13}/>{selected.location}</div><div className="mt-5 rounded-xl bg-[#f6f5ff] p-4"><div className="flex items-center justify-between"><span className="text-[11px] font-bold text-[#5142c9]">Illustrative fit score</span><span className="text-[17px] font-extrabold text-[#5142c9]">{selected.fit}%</span></div><p className="mt-2 text-[11px] leading-5 text-[#6e6b86]">{selected.reason}</p></div><div className="mt-4 flex items-center gap-2 text-[10px] text-[#8b8c99]"><TrendingUp size={13}/> Signal: {selected.signal}</div><p className="mt-4 text-[10px] leading-5 text-[#9a9aa5]">This is demonstration content, not a verified job opening or live hiring signal.</p><div className="mt-6 flex gap-2"><button onClick={()=>{setSaved(s=>s.includes(selected.company)?s:[...s,selected.company]);setSelected(null);notify("Saved to your opportunities")}} className="btn-primary flex-1">Save opportunity <Bookmark size={13} className="ml-1 inline"/></button><button onClick={()=>setSelected(null)} className="btn-secondary">Close</button></div></div></div>}

      {showProfile&&<div className="fixed inset-0 z-50 flex items-center justify-center bg-[#171725]/35 p-4" onClick={()=>setShowProfile(false)}><div className="w-full max-w-[430px] rounded-2xl bg-white p-6 shadow-2xl" onClick={e=>e.stopPropagation()}><div className="flex items-center justify-between"><h3 className="font-display text-[17px] font-extrabold">Your profile preview</h3><button onClick={()=>setShowProfile(false)}><X size={18}/></button></div><p className="mt-2 text-[11px] leading-5 text-[#858694]">Personalise your workspace. Account creation and secure profile storage will be added in the next setup stage.</p><label className="mt-5 block text-[11px] font-bold">Your name</label><input className="input mt-2" value={profileName} onChange={e=>setProfileName(e.target.value)} placeholder="Your name"/><label className="mt-4 block text-[11px] font-bold">Career direction</label><div className="mt-2 rounded-lg border border-[#e5e5ec] p-3 text-[12px] text-[#626474]">AI Product · Product Management · Data & AI</div><button onClick={()=>{setShowProfile(false);notify("Profile preview updated")}} className="btn-primary mt-6 w-full">Save preview</button></div></div>}
      {toast&&<div className="fixed bottom-6 right-6 z-[70] flex items-center gap-2 rounded-xl bg-[#24213b] px-4 py-3 text-[12px] font-semibold text-white shadow-xl"><Check size={15} className="text-[#92e2b8]"/>{toast}</div>}
    </div>
  );
}