import React, { useState, useEffect } from 'react';
import { 
  Heart, Wallet, Brain, Sparkles, Briefcase, 
  Dumbbell, Calendar, Trash2, ArrowLeft, Plus,
  TrendingUp, BookOpen, Star, Home, ChevronRight
} from 'lucide-react';

// --- SLEEK UI COMPONENTS ---

const GlassCard = ({ children, className = "" }) => (
  <div className={`backdrop-blur-xl bg-white/70 border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl overflow-hidden ${className}`}>
    {children}
  </div>
);

const SleekButton = ({ children, onClick, variant = "primary", className = "" }) => {
  const base = "px-4 py-3 rounded-2xl text-xs font-bold tracking-wide uppercase transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 shadow-sm";
  const variants = {
    primary: "bg-slate-800 text-white hover:bg-slate-700 hover:shadow-lg hover:-translate-y-0.5",
    glass: "bg-white/50 text-slate-600 border border-white/60 hover:bg-white hover:text-slate-900 hover:shadow-md backdrop-blur-sm",
    danger: "bg-red-50 text-red-400 hover:bg-red-100",
    ghost: "bg-transparent text-slate-400 hover:text-slate-600"
  };
  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const PageHeader = ({ title, subtitle, onBack }) => (
  <div className="flex items-center gap-4 mb-8 pt-2">
    <button 
      onClick={onBack}
      className="p-3 rounded-full bg-white border border-gray-100 shadow-sm text-slate-400 hover:text-slate-800 hover:shadow-md transition-all"
    >
      <ArrowLeft size={20} />
    </button>
    <div>
      <h1 className="text-2xl font-serif font-bold text-slate-800">{title}</h1>
      <p className="text-xs text-slate-500 uppercase tracking-widest">{subtitle}</p>
    </div>
  </div>
);

const NavCard = ({ icon: Icon, title, count, color, onClick }) => (
  <button onClick={onClick} className="text-left w-full group">
    <GlassCard className="p-5 h-full transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_20px_40px_rgb(0,0,0,0.05)] hover:border-white">
      <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-4 ${color} text-white shadow-md`}>
        <Icon size={20} />
      </div>
      <div className="flex justify-between items-end">
        <div>
          <h3 className="font-bold text-slate-700 text-lg group-hover:text-slate-900">{title}</h3>
          <p className="text-xs text-slate-400 mt-1 font-medium">{count}</p>
        </div>
        <ChevronRight size={18} className="text-slate-300 group-hover:text-slate-800 transition-colors" />
      </div>
    </GlassCard>
  </button>
);

// --- MAIN APP COMPONENT ---

export default function App() {
  // --- STATE MANAGEMENT ---
  const [activePage, setActivePage] = useState('home'); // 'home', 'physical', 'financial', etc.
  
  const initialState = {
    physical: [{ id: 1, date: "2026-01-01", category: "Pilates", metric: "45 mins", healthy: true, notes: "Morning glow ✨" }],
    financialGoals: [{ id: 1, name: "Emergency Fund", current: 2500, target: 10000 }],
    passiveIncome: [{ id: 1, source: "Digital Products", income: 125, status: "Active" }],
    mental: [{ id: 1, date: "2026-01-05", vibe: "Grateful 🌸", completed: true, log: "Slow morning." }],
    academic: [{ id: 1, assignment: "Dissertation", module: "Research", grade: 75, weight: 20, status: "First Class" }],
    jobs: [{ id: 1, company: "Vogue", role: "Intern", status: "Applied" }],
    social: [{ id: 1, date: "2026-01-05", platform: "Instagram", status: "Posted", followers: 2350 }],
    relationship: [{ id: 1, date: "2026-01-05", type: "Date Night", memory: "Rooftop dinner", cost: 120 }],
    sundaySync: { wins: ["Drank 2L water"], friction: ["Procrastinated"], goals: ["Read 50 pages"] }
  };

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('aestheticTracker_v4');
    return saved ? JSON.parse(saved) : initialState;
  });

  useEffect(() => {
    localStorage.setItem('aestheticTracker_v4', JSON.stringify(data));
  }, [data]);

  // --- ACTIONS ---
  const addItem = (section, item) => setData(p => ({ ...p, [section]: [{ ...item, id: Date.now() }, ...p[section]] }));
  const removeItem = (section, id) => setData(p => ({ ...p, [section]: p[section].filter(i => i.id !== id) }));
  const updateFinance = (id, field, value) => setData(p => ({ ...p, financialGoals: p.financialGoals.map(g => g.id === id ? { ...g, [field]: Number(value) } : g) }));
  
  // Stats
  const totalSavings = data.financialGoals.reduce((acc, c) => acc + c.current, 0);

  // --- PAGES ---

  const renderHome = () => (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-slate-800">2026 Vision</h1>
          <p className="text-slate-500 text-sm">Welcome back, icon.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 text-xs font-bold text-slate-600">
          Savings: £{totalSavings.toLocaleString()}
        </div>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <NavCard icon={Dumbbell} title="Wellness" count={`${data.physical.length} Workouts`} color="bg-rose-400" onClick={() => setActivePage('physical')} />
        <NavCard icon={Wallet} title="Wealth" count={`£${totalSavings.toLocaleString()}`} color="bg-emerald-400" onClick={() => setActivePage('financial')} />
        <NavCard icon={Brain} title="Mind" count={`${data.mental.length} Entries`} color="bg-violet-400" onClick={() => setActivePage('mental')} />
        <NavCard icon={BookOpen} title="Uni" count={`${data.academic.length} Tasks`} color="bg-blue-400" onClick={() => setActivePage('academic')} />
        <NavCard icon={Briefcase} title="Career" count={`${data.jobs.length} Apps`} color="bg-amber-400" onClick={() => setActivePage('career')} />
        <NavCard icon={Heart} title="Love" count={`${data.relationship.length} Memories`} color="bg-red-400" onClick={() => setActivePage('relationship')} />
      </div>

      <button onClick={() => setActivePage('sunday')} className="w-full mt-6 group">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl p-8 text-white shadow-xl shadow-slate-200 transition-all group-hover:shadow-2xl group-hover:-translate-y-1 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-20 bg-white/10 rounded-full blur-3xl"></div>
           <div className="flex justify-between items-center relative z-10">
             <div>
               <h3 className="text-2xl font-serif font-bold flex items-center gap-2"><Star className="text-yellow-300 fill-yellow-300" /> Sunday Sync</h3>
               <p className="text-slate-400 text-sm mt-1">Weekly Reset & Reflection</p>
             </div>
             <div className="bg-white/20 p-3 rounded-full"><ChevronRight /></div>
           </div>
        </div>
      </button>
    </div>
  );

  const renderPhysical = () => (
    <div className="animate-in slide-in-from-right-10 duration-300">
      <PageHeader title="Wellness Era" subtitle="Pilates & Glow" onBack={() => setActivePage('home')} />
      
      <GlassCard className="p-6 mb-6">
        <form onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.target);
          addItem('physical', { date: f.get('date'), category: f.get('category'), metric: f.get('metric'), notes: f.get('notes') });
          e.target.reset();
        }} className="grid gap-3">
           <div className="grid grid-cols-2 gap-3">
             <input name="date" type="date" className="p-3 bg-rose-50/50 rounded-xl text-xs font-bold text-slate-600 outline-none" required />
             <select name="category" className="p-3 bg-rose-50/50 rounded-xl text-xs font-bold text-slate-600 outline-none">
               <option>Pilates</option><option>Gym</option><option>Walk</option><option>Cycle</option>
             </select>
           </div>
           <input name="metric" placeholder="Duration/Stats" className="p-3 bg-rose-50/50 rounded-xl text-sm outline-none placeholder:text-slate-400" />
           <input name="notes" placeholder="How did it feel?" className="p-3 bg-rose-50/50 rounded-xl text-sm outline-none placeholder:text-slate-400" />
           <SleekButton className="w-full bg-rose-400 hover:bg-rose-500 text-white shadow-rose-200">Log Workout</SleekButton>
        </form>
      </GlassCard>

      <div className="space-y-3">
        {data.physical.map(item => (
          <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-50 flex justify-between items-center group">
             <div className="flex gap-4 items-center">
               <div className="bg-rose-100 text-rose-500 p-2 rounded-full"><Dumbbell size={18}/></div>
               <div>
                 <p className="font-bold text-slate-700 text-sm">{item.category}</p>
                 <p className="text-xs text-slate-400">{item.date} • {item.metric}</p>
               </div>
             </div>
             <button onClick={() => removeItem('physical', item.id)} className="text-slate-300 hover:text-red-400"><Trash2 size={16}/></button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderFinancial = () => (
    <div className="animate-in slide-in-from-right-10 duration-300">
      <PageHeader title="Wealth Ledger" subtitle="Building the Empire" onBack={() => setActivePage('home')} />
      
      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-700">Goals</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              addItem('financialGoals', { name: "New Goal", current: 0, target: 1000 });
            }}><SleekButton variant="glass" className="py-1 px-3 text-[10px]">+ Add</SleekButton></form>
          </div>
          <div className="space-y-6">
            {data.financialGoals.map(g => {
              const pct = g.target > 0 ? Math.round((g.current / g.target) * 100) : 0;
              return (
                <div key={g.id} className="group relative">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="font-bold text-slate-600">{g.name}</span>
                    <button onClick={() => removeItem('financialGoals', g.id)} className="text-slate-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={12}/></button>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-emerald-500 font-serif">£</span>
                    <input type="number" value={g.current} onChange={(e) => updateFinance(g.id, 'current', e.target.value)} className="w-full bg-transparent border-b border-slate-200 focus:border-emerald-500 outline-none font-mono text-lg text-slate-700"/>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-400 h-full transition-all duration-1000" style={{width: `${Math.min(100, pct)}%`}}></div>
                  </div>
                  <p className="text-right text-[10px] text-slate-400 mt-1">{pct}% of £{g.target.toLocaleString()}</p>
                </div>
              )
            })}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-bold text-slate-700 mb-4">Passive Income</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            addItem('passiveIncome', { source: e.target.s.value, income: e.target.i.value, status: 'Active' });
            e.target.reset();
          }} className="flex gap-2 mb-4">
            <input name="s" placeholder="Source" className="bg-emerald-50/50 p-2 rounded-lg text-xs w-full outline-none" required />
            <input name="i" placeholder="£" className="bg-emerald-50/50 p-2 rounded-lg text-xs w-20 outline-none" required />
            <SleekButton className="py-2 px-3 bg-emerald-500 hover:bg-emerald-600">+</SleekButton>
          </form>
          <div className="space-y-2">
            {data.passiveIncome.map(inc => (
              <div key={inc.id} className="flex justify-between items-center p-3 bg-white rounded-xl shadow-sm border border-slate-50">
                <span className="text-sm font-medium text-slate-700">{inc.source}</span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-emerald-600 font-bold">£{inc.income}</span>
                  <button onClick={() => removeItem('passiveIncome', inc.id)} className="text-slate-300 hover:text-red-400"><Trash2 size={14}/></button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );

  const renderMental = () => (
    <div className="animate-in slide-in-from-right-10 duration-300">
      <PageHeader title="Mindfulness" subtitle="Protect Your Peace" onBack={() => setActivePage('home')} />
      <GlassCard className="p-6 mb-6 bg-violet-50/30">
        <form onSubmit={(e) => {
          e.preventDefault();
          addItem('mental', { date: e.target.d.value, vibe: e.target.v.value, log: e.target.l.value });
          e.target.reset();
        }}>
          <div className="flex gap-3 mb-3">
            <input name="d" type="date" className="p-3 rounded-xl text-xs bg-white shadow-sm outline-none" required />
            <input name="v" placeholder="Current Vibe ✨" className="p-3 rounded-xl text-xs bg-white shadow-sm outline-none w-full" required />
          </div>
          <textarea name="l" placeholder="Self-Connection Log..." className="w-full p-4 rounded-xl text-sm bg-white shadow-sm outline-none h-24 resize-none mb-3" required></textarea>
          <SleekButton className="w-full bg-violet-400 hover:bg-violet-500 shadow-violet-200 text-white">Save Entry</SleekButton>
        </form>
      </GlassCard>
      <div className="grid md:grid-cols-2 gap-4">
        {data.mental.map(m => (
          <div key={m.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-50 relative group">
            <button onClick={() => removeItem('mental', m.id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14}/></button>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-slate-400">{m.date}</span>
              <span className="text-[10px] bg-violet-100 text-violet-600 px-2 py-1 rounded-full font-bold">{m.vibe}</span>
            </div>
            <p className="text-slate-600 text-sm italic">"{m.log}"</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAcademic = () => (
    <div className="animate-in slide-in-from-right-10 duration-300">
      <PageHeader title="First Class Hub" subtitle="Academic Excellence" onBack={() => setActivePage('home')} />
      <GlassCard className="p-6">
        <form onSubmit={(e) => {
          e.preventDefault();
          addItem('academic', { assignment: e.target.a.value, module: e.target.m.value, grade: e.target.g.value });
          e.target.reset();
        }} className="flex gap-2 mb-6">
          <input name="a" placeholder="Assignment" className="p-3 rounded-xl bg-blue-50/50 text-xs w-full outline-none" required />
          <input name="m" placeholder="Module" className="p-3 rounded-xl bg-blue-50/50 text-xs w-full outline-none" required />
          <input name="g" placeholder="%" className="p-3 rounded-xl bg-blue-50/50 text-xs w-20 outline-none" />
          <SleekButton className="bg-blue-500 hover:bg-blue-600 text-white">+</SleekButton>
        </form>
        <table className="w-full text-sm text-left">
          <thead className="text-slate-400 text-xs uppercase border-b border-slate-100"><tr><th className="pb-2">Task</th><th className="pb-2">Module</th><th className="pb-2">Grade</th><th></th></tr></thead>
          <tbody className="divide-y divide-slate-50">
            {data.academic.map(a => (
              <tr key={a.id}>
                <td className="py-3 font-medium text-slate-700">{a.assignment}</td>
                <td className="py-3 text-slate-500">{a.module}</td>
                <td className="py-3 font-bold text-blue-500">{a.grade}%</td>
                <td className="py-3 text-right"><button onClick={() => removeItem('academic', a.id)} className="text-slate-300 hover:text-red-400"><Trash2 size={14}/></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );

  const renderCareer = () => (
    <div className="animate-in slide-in-from-right-10 duration-300">
      <PageHeader title="Growth Engine" subtitle="Career Pipeline" onBack={() => setActivePage('home')} />
      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="font-bold text-slate-700 mb-4">Applications</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            addItem('jobs', { company: e.target.c.value, status: 'Applied' });
            e.target.reset();
          }} className="flex gap-2 mb-4">
            <input name="c" placeholder="Company" className="p-2 bg-amber-50/50 rounded-lg text-xs w-full outline-none" required />
            <SleekButton className="bg-amber-400 hover:bg-amber-500 text-white">+</SleekButton>
          </form>
          <div className="space-y-2">
            {data.jobs.map(j => (
              <div key={j.id} className="flex justify-between p-3 bg-white rounded-xl shadow-sm border border-amber-50">
                <span className="text-sm font-bold text-slate-700">{j.company}</span>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-1 rounded-full">{j.status}</span>
                  <button onClick={() => removeItem('jobs', j.id)} className="text-slate-300 hover:text-red-400"><Trash2 size={14}/></button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard className="p-6">
          <h3 className="font-bold text-slate-700 mb-4">Social Stats</h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            addItem('social', { platform: e.target.p.value, followers: e.target.f.value });
            e.target.reset();
          }} className="flex gap-2 mb-4">
            <select name="p" className="p-2 bg-pink-50/50 rounded-lg text-xs w-full outline-none"><option>Instagram</option><option>TikTok</option></select>
            <input name="f" placeholder="Count" className="p-2 bg-pink-50/50 rounded-lg text-xs w-24 outline-none" />
            <SleekButton className="bg-pink-400 hover:bg-pink-500 text-white">+</SleekButton>
          </form>
          <div className="space-y-2">
             {data.social.map(s => (
               <div key={s.id} className="flex justify-between p-3 bg-white rounded-xl shadow-sm border border-pink-50 text-sm">
                 <span className="font-medium text-slate-600">{s.platform}</span>
                 <div className="flex gap-3">
                   <span className="font-bold text-slate-800">{s.followers}</span>
                   <button onClick={() => removeItem('social', s.id)} className="text-slate-300 hover:text-red-400"><Trash2 size={14}/></button>
                 </div>
               </div>
             ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );

  const renderRelationship = () => (
    <div className="animate-in slide-in-from-right-10 duration-300">
      <PageHeader title="Connection Bank" subtitle="Memories & Love" onBack={() => setActivePage('home')} />
      <GlassCard className="p-6 mb-6">
        <form onSubmit={(e) => {
          e.preventDefault();
          addItem('relationship', { date: e.target.d.value, type: e.target.t.value, memory: e.target.m.value, cost: e.target.c.value });
          e.target.reset();
        }} className="grid md:grid-cols-4 gap-3">
           <input name="d" type="date" className="p-3 bg-red-50/50 rounded-xl text-xs outline-none" required />
           <select name="t" className="p-3 bg-red-50/50 rounded-xl text-xs outline-none"><option>Date Night</option><option>Gift</option><option>Travel</option></select>
           <input name="c" placeholder="Cost" className="p-3 bg-red-50/50 rounded-xl text-xs outline-none" />
           <input name="m" placeholder="Memory..." className="p-3 bg-red-50/50 rounded-xl text-xs outline-none md:col-span-3" required />
           <SleekButton className="bg-red-400 hover:bg-red-500 text-white">Add</SleekButton>
        </form>
      </GlassCard>
      <div className="grid md:grid-cols-3 gap-4">
        {data.relationship.map(r => (
          <div key={r.id} className="bg-white p-6 rounded-3xl shadow-sm border border-red-50 group relative hover:shadow-lg transition-all">
            <button onClick={() => removeItem('relationship', r.id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={16}/></button>
            <div className="text-[10px] font-bold uppercase tracking-widest text-red-400 mb-2">{r.date} • {r.type}</div>
            <p className="text-slate-700 font-medium mb-4">"{r.memory}"</p>
            <div className="text-xs font-mono text-slate-400 bg-slate-50 inline-block px-2 py-1 rounded">£{r.cost}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSunday = () => (
    <div className="animate-in slide-in-from-right-10 duration-300">
      <PageHeader title="Sunday Sync" subtitle="Reflect & Reset" onBack={() => setActivePage('home')} />
      <div className="grid md:grid-cols-3 gap-6">
        {['Wins', 'Friction', 'Goals'].map((type) => {
           const key = type.toLowerCase();
           const colors = { wins: 'text-yellow-500 bg-yellow-50', friction: 'text-red-500 bg-red-50', goals: 'text-emerald-500 bg-emerald-50' };
           return (
             <GlassCard key={type} className="p-6 min-h-[300px]">
               <h3 className={`font-bold mb-4 flex items-center gap-2 p-2 rounded-lg w-fit ${colors[key]}`}>
                 {type === 'Wins' ? <Sparkles size={16}/> : type === 'Friction' ? <TrendingUp size={16}/> : <Star size={16}/>} {type}
               </h3>
               <ul className="space-y-3 mb-4">
                 {data.sundaySync[key].map((item, i) => (
                   <li key={i} className="text-sm text-slate-600 flex justify-between border-b border-slate-50 pb-2">
                     {item} <button onClick={() => setData(p => ({...p, sundaySync: {...p.sundaySync, [key]: p.sundaySync[key].filter((_, idx) => idx !== i)}}))} className="text-slate-300 hover:text-red-400">×</button>
                   </li>
                 ))}
               </ul>
               <form onSubmit={(e) => {
                 e.preventDefault();
                 if(e.target.val.value) setData(p => ({...p, sundaySync: {...p.sundaySync, [key]: [...p.sundaySync[key], e.target.val.value]}}));
                 e.target.reset();
               }}>
                 <input name="val" placeholder={`Add ${type}...`} className="w-full bg-slate-50 p-2 rounded-lg text-xs outline-none focus:ring-2 ring-slate-100" />
               </form>
             </GlassCard>
           )
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFF0F5] font-sans text-slate-600 pb-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-100 via-[#FFF0F5] to-purple-100">
      <div className="max-w-5xl mx-auto p-6 md:p-12">
        {activePage === 'home' && renderHome()}
        {activePage === 'physical' && renderPhysical()}
        {activePage === 'financial' && renderFinancial()}
        {activePage === 'mental' && renderMental()}
        {activePage === 'academic' && renderAcademic()}
        {activePage === 'career' && renderCareer()}
        {activePage === 'relationship' && renderRelationship()}
        {activePage === 'sunday' && renderSunday()}
      </div>
    </div>
  );
}