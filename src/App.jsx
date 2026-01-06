import React, { useState, useEffect } from 'react';
import { 
  Heart, Wallet, Brain, GraduationCap, Briefcase, 
  Dumbbell, Calendar, Users, Save, TrendingUp 
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// --- Utility Components ---
const Section = ({ title, icon: Icon, children }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
    <div className="flex items-center gap-2 mb-4 border-b pb-2">
      <Icon className="text-indigo-600" size={24} />
      <h2 className="text-xl font-bold text-gray-800">{title}</h2>
    </div>
    {children}
  </div>
);

const ProgressBar = ({ current, target, label, color = "bg-indigo-600" }) => {
  const percentage = Math.min(100, Math.max(0, (current / target) * 100));
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm font-medium mb-1">
        <span>{label}</span>
        <span>{Math.round(percentage)}% ({current}/{target})</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div className={`${color} h-2.5 rounded-full transition-all duration-500`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
};

// --- Main Application ---
export default function App() {
  const initialState = {
    physical: {
      me: { weight: 0, weightGoal: 70, gymCount: 0, gymTarget: 3 },
      partner: { weight: 0, weightGoal: 85, yogaCount: 0, yogaTarget: 1 },
    },
    financial: {
      savings: { me: 0, partner: 0, goal: 1500 },
      debt: { me: 1000, partner: 1000 },
    },
    academic: {
      grades: [], 
    },
    career: {
      followers: 0,
      postsThisWeek: 0,
      applications: { internships: 0, jobs: 0 },
    },
    mental: {
      mindfulnessMinutes: 0,
      journalEntries: 0
    },
    relationship: {
      sundaySync: [] 
    }
  };

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('resolutionTracker2026');
    return saved ? JSON.parse(saved) : initialState;
  });

  useEffect(() => {
    localStorage.setItem('resolutionTracker2026', JSON.stringify(data));
  }, [data]);

  const updatePhysical = (person, field, value) => {
    setData(prev => ({
      ...prev,
      physical: { ...prev.physical, [person]: { ...prev.physical[person], [field]: Number(value) } }
    }));
  };

  const updateFinancial = (field, subField, value) => {
    setData(prev => ({
      ...prev,
      financial: { ...prev.financial, [field]: subField ? { ...prev.financial[field], [subField]: Number(value) } : Number(value) }
    }));
  };

  const addGrade = (module, score) => {
    setData(prev => ({
      ...prev,
      academic: { ...prev.academic, grades: [...prev.academic.grades, { module, score: Number(score) }] }
    }));
  };

  const addSundaySync = (entry) => {
    setData(prev => ({
      ...prev,
      relationship: { ...prev.relationship, sundaySync: [entry, ...prev.relationship.sundaySync] }
    }));
  };

  const currentGradeAvg = data.academic.grades.length > 0 
    ? data.academic.grades.reduce((acc, curr) => acc + curr.score, 0) / data.academic.grades.length 
    : 0;
  
  const getGradeEmoji = (avg) => {
    if (avg >= 70) return "🚀 First Class! (Killing it)";
    if (avg >= 60) return "👍 2:1 (Keep pushing)";
    if (avg >= 50) return "😐 2:2 (Focus up)";
    return "🚩 Needs Attention";
  };

  const totalSavings = data.financial.savings.me + data.financial.savings.partner;
  const jointSavingsGoal = data.financial.savings.goal * 2;

  const savingsData = [
    { name: 'Me', amount: data.financial.savings.me },
    { name: 'Partner', amount: data.financial.savings.partner },
    { name: 'Target (Indiv)', amount: 1500 }
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <header className="max-w-6xl mx-auto mb-8 flex justify-between items-center bg-indigo-700 text-white p-6 rounded-2xl shadow-lg">
        <div>
          <h1 className="text-3xl font-bold">2026 Resolution Tracker</h1>
          <p className="opacity-90">Building our future together.</p>
        </div>
        <div className="text-right hidden md:block">
          <p className="font-mono text-sm">{new Date().toDateString()}</p>
          <p className="text-sm bg-indigo-600 px-3 py-1 rounded-full mt-2 inline-block">
            {Math.round((new Date() - new Date('2026-01-01')) / (1000 * 60 * 60 * 24))} Days into 2026
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* --- PHYSICAL GOALS --- */}
        <Section title="Physical Health" icon={Dumbbell}>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-bold text-blue-800 mb-2">Me</h3>
              <div className="space-y-2">
                <label className="text-xs text-gray-500">Weight (kg)</label>
                <input type="number" className="w-full p-1 border rounded" value={data.physical.me.weight} onChange={(e) => updatePhysical('me', 'weight', e.target.value)} />
                <label className="text-xs text-gray-500">Gym Sessions (Weekly)</label>
                <div className="flex items-center gap-2">
                   <button onClick={() => updatePhysical('me', 'gymCount', data.physical.me.gymCount + 1)} className="bg-blue-200 px-2 rounded">+</button>
                   <span>{data.physical.me.gymCount}/3</span>
                </div>
              </div>
            </div>
            <div className="bg-pink-50 p-4 rounded-lg">
              <h3 className="font-bold text-pink-800 mb-2">Partner</h3>
              <div className="space-y-2">
                <label className="text-xs text-gray-500">Weight (kg)</label>
                <input type="number" className="w-full p-1 border rounded" value={data.physical.partner.weight} onChange={(e) => updatePhysical('partner', 'weight', e.target.value)} />
                <label className="text-xs text-gray-500">Yoga Sessions</label>
                 <div className="flex items-center gap-2">
                   <button onClick={() => updatePhysical('partner', 'yogaCount', data.physical.partner.yogaCount + 1)} className="bg-pink-200 px-2 rounded">+</button>
                   <span>{data.physical.partner.yogaCount}/1</span>
                </div>
              </div>
            </div>
          </div>
          <ProgressBar current={data.physical.me.weight} target={data.physical.me.weightGoal} label="My Weight Goal Progress (Inv)" color="bg-blue-500" />
        </Section>

        {/* --- FINANCIAL GOALS --- */}
        <Section title="Financial Growth" icon={Wallet}>
          <div className="grid grid-cols-2 gap-4 mb-4">
             <div>
                <label className="text-sm font-semibold">My Savings (£)</label>
                <input type="number" className="w-full border p-2 rounded" value={data.financial.savings.me} onChange={(e) => updateFinancial('savings', 'me', e.target.value)} />
             </div>
             <div>
                <label className="text-sm font-semibold">Partner Savings (£)</label>
                <input type="number" className="w-full border p-2 rounded" value={data.financial.savings.partner} onChange={(e) => updateFinancial('savings', 'partner', e.target.value)} />
             </div>
          </div>
          <div className="h-48 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={savingsData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 pt-4 border-t">
            <ProgressBar current={totalSavings} target={jointSavingsGoal} label="Joint Savings Goal (3000 GBP)" color="bg-green-500" />
          </div>
        </Section>

        {/* --- ACADEMIC GOALS --- */}
        <Section title="Academic: First Class" icon={GraduationCap}>
          <div className="bg-indigo-50 p-4 rounded-lg mb-4 text-center">
            <p className="text-gray-600 text-sm">Current Average</p>
            <p className="text-4xl font-bold text-indigo-700">{currentGradeAvg.toFixed(1)}%</p>
            <p className="text-lg mt-2 font-medium">{getGradeEmoji(currentGradeAvg)}</p>
          </div>
          <div className="space-y-2 mb-4">
            <h4 className="font-semibold text-sm">Add Module Grade</h4>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              addGrade(formData.get('module'), formData.get('score'));
              e.target.reset();
            }} className="flex gap-2">
              <input name="module" placeholder="Module Name" className="border p-2 rounded flex-1 text-sm" required />
              <input name="score" type="number" placeholder="%" className="border p-2 rounded w-20 text-sm" required max="100" />
              <button className="bg-indigo-600 text-white px-3 rounded text-sm">Add</button>
            </form>
          </div>
          <div className="space-y-1">
            {data.academic.grades.map((g, i) => (
              <div key={i} className="flex justify-between text-sm bg-gray-50 p-2 rounded">
                <span>{g.module}</span>
                <span className={g.score >= 70 ? "text-green-600 font-bold" : "text-gray-600"}>{g.score}%</span>
              </div>
            ))}
          </div>
        </Section>

        {/* --- CAREER & SOCIAL --- */}
        <Section title="Career & Social" icon={Briefcase}>
           <div className="mb-6">
             <h3 className="font-semibold mb-2">Social Media Growth</h3>
             <ProgressBar current={data.career.followers} target={5000} label="Followers (Goal: 5k)" color="bg-purple-500" />
             <div className="flex justify-between items-center mt-2">
               <span className="text-sm text-gray-600">Posts this week: {data.career.postsThisWeek}/3</span>
               <div className="flex gap-1">
                 <button className="bg-gray-200 px-2 py-1 rounded text-xs" onClick={() => setData(p => ({...p, career: {...p.career, followers: p.career.followers + 10}}))}>+ Follows</button>
                 <button className="bg-gray-200 px-2 py-1 rounded text-xs" onClick={() => setData(p => ({...p, career: {...p.career, postsThisWeek: p.career.postsThisWeek + 1}}))}>+ Post</button>
               </div>
             </div>
           </div>
           <div className="grid grid-cols-2 gap-4 text-center">
             <div className="bg-orange-50 p-3 rounded">
               <p className="text-2xl font-bold">{data.career.applications.internships}</p>
               <p className="text-xs uppercase text-gray-500">Internships</p>
               <button className="text-xs text-orange-600 font-bold mt-1" onClick={() => setData(p => ({...p, career: {...p.career, applications: {...p.career.applications, internships: p.career.applications.internships + 1}}}))}>+ Log App</button>
             </div>
             <div className="bg-teal-50 p-3 rounded">
               <p className="text-2xl font-bold">{data.career.applications.jobs}</p>
               <p className="text-xs uppercase text-gray-500">Sponsorship Jobs</p>
               <button className="text-xs text-teal-600 font-bold mt-1" onClick={() => setData(p => ({...p, career: {...p.career, applications: {...p.career.applications, jobs: p.career.applications.jobs + 1}}}))}>+ Log App</button>
             </div>
           </div>
        </Section>

        {/* --- RELATIONSHIP: SUNDAY SYNC --- */}
        <Section title="Relationship & Sunday Sync" icon={Heart}>
          <div className="flex gap-2 mb-6">
             <button className="flex-1 bg-pink-100 text-pink-700 py-2 rounded-lg font-bold flex justify-center gap-2 items-center hover:bg-pink-200 transition">
               <Calendar size={18} /> Plan Date
             </button>
             <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-bold flex justify-center gap-2 items-center hover:bg-gray-200 transition" onClick={() => alert("Calendar API would trigger here to add 'Sunday Sync' to Google Calendar")}>
               <Users size={18} /> Sync Cal
             </button>
          </div>
          <div className="border-t pt-4">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2"><Users size={20}/> Sunday Sync Log</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.target);
              addSundaySync({
                date: new Date().toLocaleDateString(),
                wins: f.get('wins'),
                struggles: f.get('struggles'),
                goals: f.get('goals')
              });
              e.target.reset();
            }} className="space-y-3">
              <textarea name="wins" placeholder="Wins this week..." className="w-full border rounded p-2 text-sm h-16" required></textarea>
              <div className="grid grid-cols-2 gap-2">
                 <textarea name="struggles" placeholder="Struggles..." className="w-full border rounded p-2 text-sm h-16" required></textarea>
                 <textarea name="goals" placeholder="Goals next week..." className="w-full border rounded p-2 text-sm h-16" required></textarea>
              </div>
              <button className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">Log Weekly Sync</button>
            </form>
            <div className="mt-4 space-y-4 max-h-48 overflow-y-auto">
              {data.relationship.sundaySync.map((sync, i) => (
                <div key={i} className="bg-gray-50 p-3 rounded border text-sm">
                  <p className="font-bold text-indigo-600 text-xs mb-1">{sync.date}</p>
                  <p><strong>🏆:</strong> {sync.wins}</p>
                  <p><strong>🚧:</strong> {sync.struggles}</p>
                  <p><strong>🎯:</strong> {sync.goals}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* --- MENTAL HEALTH --- */}
        <Section title="Mental Growth" icon={Brain}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-gray-500 text-sm">Mindfulness Minutes</p>
              <p className="text-2xl font-bold">{data.mental.mindfulnessMinutes}</p>
            </div>
            <button 
              className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-bold hover:bg-green-200"
              onClick={() => setData(p => ({...p, mental: {...p.mental, mindfulnessMinutes: p.mental.mindfulnessMinutes + 10}}))}
            >
              + 10 Mins
            </button>
          </div>
           <div className="flex items-center justify-between border-t pt-4">
            <div>
              <p className="text-gray-500 text-sm">Journal Entries</p>
              <p className="text-2xl font-bold">{data.mental.journalEntries}</p>
            </div>
            <button 
              className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-lg font-bold hover:bg-yellow-200"
              onClick={() => setData(p => ({...p, mental: {...p.mental, journalEntries: p.mental.journalEntries + 1}}))}
            >
              + Logged Entry
            </button>
          </div>
        </Section>
      </main>
    </div>
  );
}