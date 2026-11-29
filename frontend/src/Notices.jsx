import { useState } from 'react';
import { api } from './api';
import { Card } from './ui';
import { useLoad } from './ui';
import { Icon } from './icons';

const isNew = (d) => Date.now() - new Date(d).getTime() < 3 * 24 * 3600 * 1000; // newer than 3 days
const fmtDate = (d) => new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

// Shown at the top of the student and faculty pages
export function NoticeBar() {
  const { data, err } = useLoad(() => api('/notices'));
  const [all, setAll] = useState(false);
  if (err || !data) return null;
  const list = all ? data : data.slice(0, 2), fresh = data.filter((n) => isNew(n.createdAt)).length;
  return (
    <Card className="mb-4 border-amber-300 bg-amber-50">
      <div className="flex items-center gap-2 mb-2 text-amber-800">
        <Icon name="bell" size={18} /><h3 className="font-semibold">Latest updates</h3>
        {fresh > 0 && <span className="text-xs bg-red-600 text-white rounded-full px-2 py-0.5">{fresh} new</span>}
      </div>
      {!data.length && <p className="text-sm text-slate-500">No updates right now.</p>}
      <div className="space-y-2">
        {list.map((n) => (
          <div key={n.id} className="bg-white rounded-lg border border-amber-200 p-3">
            <p className="font-medium text-slate-800">{n.title} {isNew(n.createdAt) && <span className="text-[10px] bg-red-600 text-white rounded px-1.5 py-0.5 align-middle">NEW</span>}</p>
            <p className="text-sm text-slate-600 whitespace-pre-line">{n.body}</p>
            <p className="text-xs text-slate-400 mt-1">{fmtDate(n.createdAt)}</p>
          </div>
        ))}
      </div>
      {data.length > 2 && <button onClick={() => setAll(!all)} className="mt-2 text-sm text-amber-800 underline">{all ? 'Show less' : `Show all (${data.length})`}</button>}
    </Card>
  );
}
