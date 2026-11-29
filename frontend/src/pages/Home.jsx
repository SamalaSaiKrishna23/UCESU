import { useState, useEffect } from 'react';
import { api } from '../api';
import { COLLEGE, HOME } from '../config';
import { Footer } from '../Layout';
import { Icon } from '../icons';

// Shows a photo; if the file is missing it shows a coloured box with the first letter instead.
function Photo({ src, alt, className = '' }) {
  const [bad, setBad] = useState(false);
  if (!src || bad) return <div className={`grid place-items-center bg-gradient-to-br from-indigo-100 to-slate-200 text-indigo-400 text-4xl font-bold ${className}`}>{alt?.[0]}</div>;
  return <img src={src} alt={alt} onError={() => setBad(true)} className={`object-cover ${className}`} />;
}

const Section = ({ title, children }) => (
  <section className="max-w-6xl mx-auto px-4 py-8">
    <h2 className="text-2xl font-bold text-slate-800 mb-5">{title}</h2>{children}
  </section>
);

const LOGINS = [
  ['faculty', 'Faculty Login', 'Mark & review attendance', 'bg-indigo-50 text-indigo-700'],
  ['admin', 'Admin Login', 'Manage the system', 'bg-slate-100 text-slate-700'],
];

export function Home({ onPick }) {
  const [open, setOpen] = useState(false), [faculty, setFaculty] = useState([]);
  useEffect(() => { api('/public/faculty').then(setFaculty).catch(() => {}); }, []);
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative">
      {/* 1. Faint building photo behind everything (fixed = stays while scrolling, pointer-events-none = clicks pass through) */}
      <img src={HOME.background} alt="" onError={(e) => (e.target.style.display = 'none')}
        className="fixed inset-0 w-full h-full object-cover opacity-20 pointer-events-none" />

      {/* 2. Top bar with logo + menu button on the right */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200 px-4 py-2 flex items-center gap-3">
        <img src={COLLEGE.logo} alt="logo" className="w-12 h-12 object-contain" />
        <div className="flex-1 min-w-0">
          <h1 className="text-base md:text-lg font-bold text-slate-800 leading-tight truncate">{COLLEGE.name}</h1>
          <p className="text-xs text-slate-500 truncate">{COLLEGE.tagline}</p>
        </div>
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="p-2 rounded-lg hover:bg-slate-100 text-slate-700"><Icon name="menu" size={26} /></button>
      </header>

      {/* 3. Side drawer: dark overlay + panel that slides in from the right */}
      {open && <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setOpen(false)} />}
      <aside className={`fixed top-0 right-0 z-50 h-full w-72 max-w-[85%] bg-white shadow-xl p-5 transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-slate-800">Staff login</h3>
          <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-1 rounded hover:bg-slate-100"><Icon name="close" /></button>
        </div>
        <div className="space-y-3">
          {LOGINS.map(([role, label, hint, tone]) => (
            <button key={role} onClick={() => onPick(role)} className="w-full flex items-center gap-3 border border-slate-200 rounded-xl p-3 text-left hover:shadow hover:border-indigo-300">
              <span className={`w-11 h-11 rounded-lg grid place-items-center ${tone}`}><Icon name={role} size={24} /></span>
              <span className="flex-1"><span className="block font-semibold text-slate-800">{label}</span><span className="block text-xs text-slate-500">{hint}</span></span>
              <Icon name="arrow" size={16} className="text-slate-400" />
            </button>
          ))}
        </div>
      </aside>

      <main className="flex-1 relative z-10">
        <div className="text-center px-4 py-14 md:py-20">
          <h2 className="text-3xl md:text-5xl font-bold text-slate">{HOME.hero.heading}</h2>
          <p className="mt-3 text-slate-600 max-w-xl mx-auto">{HOME.hero.text}</p>
          <button onClick={() => onPick('student')} className="mt-6 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium">Student Login</button>
        </div>

        <Section title="About us">
          {HOME.about.map((p, i) => <p key={i} className="text-slate-700 mb-2">{p}</p>)}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
            {HOME.stats.map(([n, l]) => <div key={l} className="bg-black/80 rounded-xl border p-4 text-center"><p className="text-2xl font-bold text-white">{n}</p><p className="text-sm text-white">{l}</p></div>)}
          </div>
        </Section>

        <Section title="Infrastructure">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HOME.infrastructure.map((x) => (
              <div key={x.title} className="bg-black/80 rounded-xl border overflow-hidden">
                <Photo src={x.photo} alt={x.title} className="w-full h-40" />
                <div className="p-3"><p className="font-semibold text-white">{x.title}</p><p className="text-sm text-slate-300">{x.text}</p></div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Major events">
          <div className="grid md:grid-cols-3 gap-4">
            {HOME.events.map((x) => (
              <div key={x.title} className="bg-black/80 rounded-xl border overflow-hidden">
                <Photo src={x.photo} alt={x.title} className="w-full h-44" />
                <div className="p-3"><p className="text-xs text-white">{x.date}</p><p className="font-semibold text-white">{x.title}</p><p className="text-sm text-slate-300">{x.text}</p></div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Leadership">
          <div className="grid md:grid-cols-3 gap-4">
            {HOME.leaders.map((x) => (
              <div key={x.role} className="bg-black/80 rounded-xl border p-4 text-center">
                <Photo src={x.photo} alt={x.name} className="w-28 h-28 rounded-full mx-auto" />
                <p className="mt-3 font-semibold text-white">{x.name}</p>
                <p className="text-sm text-white">{x.role}</p>
                {x.message && <p className="text-sm text-slate-300 mt-2">{x.message}</p>}
              </div>
            ))}
          </div>
        </Section>

        {faculty.length > 0 && (
          <Section title="Our faculty">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {faculty.map((x, i) => (
                <div key={i} className="bg-black/80 rounded-xl border p-3 text-center">
                  <div className="w-14 h-14 rounded-full bg-indigo-100 text-indigo-600 grid place-items-center text-xl font-bold mx-auto">{x.name?.[0]}</div>
                  <p className="mt-2 font-medium text-white text-sm">{x.name}</p>
                  <p className="text-xs text-slate-300">{x.designation || 'Faculty'}</p>
                  <p className="text-xs text-indigo-600">{x.department}</p>
                </div>
              ))}
            </div>
          </Section>
        )}
      </main>
      <div className="relative z-10"><Footer /></div>
    </div>
  );
}
