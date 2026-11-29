import { useState, useEffect } from 'react';
import { api } from './api';
import { COLLEGE } from './config';
import { Card, Btn, Field, fail } from './ui';
import { Header, Footer } from './Layout';
import { Home } from './pages/Home';
import { NoticeBar } from './Notices';
import { Dashboard, Setup, Notices, ResultsReport } from './pages/Admin';
import { Mark, Reports, PostResults } from './pages/Faculty';
import { Summary, Calendar, MyResults } from './pages/Student';

function ChangePassword({ forced, onDone }) {
  const [f, setF] = useState({ currentPassword: '', newPassword: '' });
  const submit = async (e) => {
    e.preventDefault();
    try { await api('/auth/change-password', { method: 'POST', body: f }); alert('Password updated'); setF({ currentPassword: '', newPassword: '' }); onDone?.(); } catch (x) { fail(x); }
  };
  return (
    <Card title={forced ? 'Set a new password to continue' : 'Change password'} className="max-w-md">
      <form onSubmit={submit} className="space-y-3">
        <Field label="Current password" type="password" required value={f.currentPassword} onChange={(e) => setF({ ...f, currentPassword: e.target.value })} />
        <Field label="New password (min 8 characters)" type="password" minLength={8} required value={f.newPassword} onChange={(e) => setF({ ...f, newPassword: e.target.value })} />
        <Btn>Update password</Btn>
      </form>
    </Card>
  );
}

const ROLES = {
  student: { title: 'Student Login', idLabel: 'Roll No' },
  faculty: { title: 'Faculty Login', idLabel: 'Faculty ID' },
  admin: { title: 'Admin Login', idLabel: 'Admin ID' },
};

// The role now comes from the home page menu (prop), so this screen only shows the form
function Login({ role, onBack, onLogin }) {
  const [f, setF] = useState({ userId: '', password: '' }), [err, setErr] = useState('');
  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try { const r = await api('/auth/login', { method: 'POST', body: { ...f, role } }); localStorage.setItem('token', r.token); onLogin(r.user); } catch (x) { setErr(x.message); }
  };
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <Header />
      <div className="flex-1 grid place-items-center p-4">
        <form onSubmit={submit} className="bg-white rounded-2xl shadow p-6 w-full max-w-sm space-y-4">
          <button type="button" onClick={onBack} className="text-sm text-slate-500 hover:text-slate-800">← Back to home</button>
          <h2 className="text-xl font-bold text-slate-800">{ROLES[role].title}</h2>
          <Field label={ROLES[role].idLabel} required autoFocus value={f.userId} onChange={(e) => setF({ ...f, userId: e.target.value })} />
          <Field label="Password" type="password" required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
          {err && <p className="text-sm text-red-600">{err}</p>}
          <Btn className="w-full">Sign in</Btn>
        </form>
      </div>
      <Footer />
    </div>
  );
}

const NAV = {
  admin: [['Dashboard', <Dashboard key="d" />], ['Results', <ResultsReport key="x" />], ['Setup', <Setup key="u" />], ['Notices', <Notices key="n" />]],
  faculty: [['Mark attendance', <Mark key="m" />], ['Reports', <Reports key="r" />], ['Post results', <PostResults key="pr" />]],
  student: [['My attendance', <Summary key="a" />], ['Calendar', <Calendar key="c" />], ['My results', <MyResults key="mr" />]],
};

export default function App() {
  const [user, setUser] = useState(null), [ready, setReady] = useState(false), [tab, setTab] = useState(0), [loginRole, setLoginRole] = useState(null);
  useEffect(() => { document.title = COLLEGE.name; }, []);
  useEffect(() => {
    if (!localStorage.getItem('token')) return setReady(true);
    api('/auth/me').then(setUser).catch(() => localStorage.removeItem('token')).finally(() => setReady(true));
  }, []);
  if (!ready) return null;
  if (!user) return loginRole
    ? <Login role={loginRole} onBack={() => setLoginRole(null)} onLogin={setUser} />
    : <Home onPick={setLoginRole} />;
  const logout = () => { localStorage.removeItem('token'); setUser(null); setTab(0); setLoginRole(null); };
  const pages = [...NAV[user.role], ['Password', <ChangePassword key="p" />]];
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <div className="flex-1 md:flex">
        <aside className="md:w-56 bg-slate-900 text-slate-200 p-3 flex md:block gap-1 overflow-x-auto">
          {!user.mustChangePassword && pages.map(([n], i) => (
            <button key={n} onClick={() => setTab(i)} className={`block md:w-full text-left px-3 py-2 rounded-lg text-sm whitespace-nowrap ${tab === i ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}>{n}</button>
          ))}
        </aside>
        <main className="flex-1 p-4 min-w-0">
          <div className="flex justify-between items-start mb-4">
            <div><h2 className="font-semibold text-slate-800">{user.name}</h2><p className="text-xs text-slate-500">{user.userId} · {user.role}</p></div>
            <Btn color="slate" onClick={logout}>Logout</Btn>
          </div>
          {user.role !== 'admin' && !user.mustChangePassword && <NoticeBar />}
          {user.mustChangePassword
            ? <ChangePassword forced onDone={() => setUser({ ...user, mustChangePassword: false })} />
            : pages[tab][1]}
        </main>
      </div>
      <Footer />
    </div>
  );
}
