import { COLLEGE } from './config';

export function Header() {
  return (
    <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center gap-3">
      <img src={COLLEGE.logo} alt="College logo" style={{ width: "60px", height: "60px", objectFit: "contain",display: "block" }} />
      <div>
        <h1 className="text-lg font-bold text-slate-800 leading-tight">{COLLEGE.name}</h1>
        <p className="text-xs text-slate-500">{COLLEGE.tagline}</p>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 text-sm px-4 py-5">
      <div className="grid gap-3 md:grid-cols-3">
        <div><p className="font-semibold text-white">{COLLEGE.name}</p><p>{COLLEGE.address}</p></div>
        <div><p>Email: {COLLEGE.email}</p><p>Phone: {COLLEGE.phone}</p></div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <a href={COLLEGE.website} target="_blank" rel="noreferrer" className="underline">Website</a>
          {(COLLEGE.links || []).map((l) => <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="underline">{l.label}</a>)}
        </div>
      </div>
      <p className="text-xs text-slate-500 mt-3">© {new Date().getFullYear()} {COLLEGE.name}. All rights reserved.</p>
    </footer>
  );
}
