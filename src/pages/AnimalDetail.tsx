import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Trash2, ChevronLeft, Plus, X } from 'lucide-react';
import { db, daysBetween } from '../lib/storage';
import type { Animal, FeedingLog, SheddingLog, WeightLog, UVBLog, VetLog } from '../lib/storage';

type Tab = 'feeding' | 'shedding' | 'weight' | 'uvb' | 'vet';

export default function AnimalDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [animal, setAnimal] = useState<Animal | null>(null);
  const [tab, setTab] = useState<Tab>('feeding');
  const [refresh, setRefresh] = useState(0);
  const bump = useCallback(() => setRefresh(r => r + 1), []);

  useEffect(() => {
    if (!id) return;
    const a = db.animals.get(id);
    if (!a) navigate('/dashboard');
    else setAnimal(a);
  }, [id, navigate, refresh]);

  if (!animal || !id) return null;

  const handleDelete = () => {
    if (!confirm(`Delete ${animal.name}? This cannot be undone.`)) return;
    db.animals.delete(id);
    navigate('/dashboard');
  };

  const tabs: { key: Tab; label: string; emoji: string }[] = [
    { key: 'feeding', label: 'Feeding', emoji: '🍖' },
    { key: 'shedding', label: 'Shedding', emoji: '🐍' },
    { key: 'weight', label: 'Weight', emoji: '⚖️' },
    { key: 'uvb', label: 'UVB', emoji: '☀️' },
    { key: 'vet', label: 'Vet', emoji: '🏥' },
  ];

  const age = animal.birthDate
    ? Math.floor(daysBetween(animal.birthDate) / 365) + 'y ' + Math.floor((daysBetween(animal.birthDate) % 365) / 30) + 'm'
    : null;

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="text-gray-500 hover:text-white transition-colors">
            <ChevronLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">{animal.name}</h1>
            <p className="text-gray-500 text-sm">{animal.species}{animal.morph ? ` · ${animal.morph}` : ''}{age ? ` · ${age} old` : ''}</p>
          </div>
        </div>
        <button onClick={handleDelete} className="text-gray-600 hover:text-red-400 transition-colors p-1">
          <Trash2 size={17} />
        </button>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Sex', value: animal.sex === 'unknown' ? '—' : animal.sex },
          { label: 'Weight', value: animal.weight ? `${animal.weight}g` : '—' },
          { label: 'Enclosure', value: animal.enclosureSize || '—' },
          { label: 'Acquired', value: animal.acquisitionDate || '—' },
        ].map(s => (
          <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-lg p-3">
            <div className="text-xs text-gray-600 mb-0.5">{s.label}</div>
            <div className="text-sm font-medium text-gray-300 capitalize">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-900 border border-gray-800 p-1 rounded-xl mb-4 overflow-x-auto">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors flex-1 justify-center ${
              tab === t.key ? 'bg-brand-700 text-white' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <span>{t.emoji}</span> {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'feeding' && <FeedingTab animalId={id} onRefresh={bump} />}
      {tab === 'shedding' && <SheddingTab animalId={id} onRefresh={bump} />}
      {tab === 'weight' && <WeightTab animalId={id} onRefresh={bump} />}
      {tab === 'uvb' && <UVBTab animalId={id} onRefresh={bump} />}
      {tab === 'vet' && <VetTab animalId={id} onRefresh={bump} />}
    </div>
  );
}

// ---------- Feeding Tab ----------
function FeedingTab({ animalId, onRefresh }: { animalId: string; onRefresh: () => void }) {
  const [logs, setLogs] = useState<FeedingLog[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date: today(), preyType: 'Frozen/Thawed Mouse', preySize: 'Small', preyCount: '1', accepted: true, notes: '' });

  useEffect(() => setLogs(db.feedings.forAnimal(animalId)), [animalId, showForm]);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    db.feedings.save({ animalId, ...form, preyCount: parseInt(form.preyCount) || 1 });
    setShowForm(false);
    onRefresh();
  };

  const del = (id: string) => { db.feedings.delete(id); setLogs(db.feedings.forAnimal(animalId)); };

  return (
    <TabShell title="Feeding Log" onAdd={() => setShowForm(true)}>
      {showForm && (
        <FormCard onClose={() => setShowForm(false)} onSubmit={save} title="Log Feeding">
          <Row label="Date"><input type="date" className={inp} value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} /></Row>
          <Row label="Prey Type">
            <select className={inp} value={form.preyType} onChange={e => setForm(f => ({ ...f, preyType: e.target.value }))}>
              {['Frozen/Thawed Mouse', 'Frozen/Thawed Rat', 'Live Mouse', 'Live Rat', 'Dubia Roach', 'Cricket', 'Mealworm', 'Superworm', 'Waxworm', 'Hornworm', 'Pinky', 'Fuzzy', 'Other'].map(p => <option key={p}>{p}</option>)}
            </select>
          </Row>
          <Row label="Size">
            <select className={inp} value={form.preySize} onChange={e => setForm(f => ({ ...f, preySize: e.target.value }))}>
              {['Extra Small', 'Small', 'Medium', 'Large', 'Extra Large', 'Jumbo'].map(s => <option key={s}>{s}</option>)}
            </select>
          </Row>
          <Row label="Count"><input type="number" min="1" className={inp} value={form.preyCount} onChange={e => setForm(f => ({ ...f, preyCount: e.target.value }))} /></Row>
          <Row label="Accepted">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.accepted} onChange={e => setForm(f => ({ ...f, accepted: e.target.checked }))} className="accent-brand-500" />
              <span className="text-sm text-gray-300">{form.accepted ? 'Yes — ate successfully' : 'No — refused'}</span>
            </label>
          </Row>
          <Row label="Notes"><input className={inp} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Optional..." /></Row>
        </FormCard>
      )}
      <LogList>
        {logs.map(l => (
          <LogRow key={l.id} onDelete={() => del(l.id)}>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${l.accepted ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
                {l.accepted ? 'Ate' : 'Refused'}
              </span>
              <span className="text-sm text-gray-300">{l.preyCount}× {l.preySize} {l.preyType}</span>
            </div>
            <div className="text-xs text-gray-600 mt-0.5">{l.date}{l.notes ? ` · ${l.notes}` : ''}</div>
          </LogRow>
        ))}
      </LogList>
    </TabShell>
  );
}

// ---------- Shedding Tab ----------
function SheddingTab({ animalId, onRefresh }: { animalId: string; onRefresh: () => void }) {
  const [logs, setLogs] = useState<SheddingLog[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ startDate: today(), completeDate: '', complete: true, notes: '' });

  useEffect(() => setLogs(db.shedding.forAnimal(animalId)), [animalId, showForm]);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    db.shedding.save({ animalId, ...form });
    setShowForm(false);
    onRefresh();
  };

  const del = (id: string) => { db.shedding.delete(id); setLogs(db.shedding.forAnimal(animalId)); };

  // Avg shed interval
  const completed = logs.filter(l => l.complete && l.completeDate);
  let avgInterval: number | null = null;
  if (completed.length >= 2) {
    const intervals = completed.slice(0, -1).map((l, i) => daysBetween(completed[i + 1].completeDate, new Date(l.completeDate)));
    avgInterval = Math.round(intervals.reduce((a, b) => a + b, 0) / intervals.length);
  }

  return (
    <TabShell title="Shedding Log" onAdd={() => setShowForm(true)}>
      {avgInterval && (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-3 mb-3 text-sm text-gray-400">
          📊 Average shed interval: <strong className="text-brand-400">{avgInterval} days</strong>
        </div>
      )}
      {showForm && (
        <FormCard onClose={() => setShowForm(false)} onSubmit={save} title="Log Shed">
          <Row label="Shed Started"><input type="date" className={inp} value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} /></Row>
          <Row label="Completed">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.complete} onChange={e => setForm(f => ({ ...f, complete: e.target.checked }))} className="accent-brand-500" />
              <span className="text-sm text-gray-300">Shed complete</span>
            </label>
          </Row>
          {form.complete && <Row label="Complete Date"><input type="date" className={inp} value={form.completeDate} onChange={e => setForm(f => ({ ...f, completeDate: e.target.value }))} /></Row>}
          <Row label="Notes"><input className={inp} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} placeholder="Complete, retained caps, etc." /></Row>
        </FormCard>
      )}
      <LogList>
        {logs.map(l => (
          <LogRow key={l.id} onDelete={() => del(l.id)}>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${l.complete ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'}`}>
                {l.complete ? 'Complete' : 'In-shed'}
              </span>
              <span className="text-sm text-gray-300">Started {l.startDate}{l.completeDate ? ` · Finished ${l.completeDate}` : ''}</span>
            </div>
            {l.notes && <div className="text-xs text-gray-600 mt-0.5">{l.notes}</div>}
          </LogRow>
        ))}
      </LogList>
    </TabShell>
  );
}

// ---------- Weight Tab ----------
function WeightTab({ animalId, onRefresh }: { animalId: string; onRefresh: () => void }) {
  const [logs, setLogs] = useState<WeightLog[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date: today(), weight: '' });

  useEffect(() => setLogs(db.weights.forAnimal(animalId)), [animalId, showForm]);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    db.weights.save({ animalId, date: form.date, weight: parseFloat(form.weight) });
    setShowForm(false);
    onRefresh();
  };

  const del = (id: string) => { db.weights.delete(id); setLogs(db.weights.forAnimal(animalId)); };

  const diff = logs.length >= 2 ? logs[0].weight - logs[1].weight : null;

  return (
    <TabShell title="Weight Log" onAdd={() => setShowForm(true)}>
      {diff !== null && (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-3 mb-3 text-sm text-gray-400">
          Change since last weigh-in: <strong className={diff >= 0 ? 'text-green-400' : 'text-red-400'}>{diff >= 0 ? '+' : ''}{diff.toFixed(1)}g</strong>
        </div>
      )}
      {showForm && (
        <FormCard onClose={() => setShowForm(false)} onSubmit={save} title="Log Weight">
          <Row label="Date"><input type="date" className={inp} value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} /></Row>
          <Row label="Weight (grams)"><input type="number" required min="0" step="0.1" className={inp} value={form.weight} onChange={e => setForm(f => ({ ...f, weight: e.target.value }))} placeholder="e.g. 450" /></Row>
        </FormCard>
      )}
      <LogList>
        {logs.map((l, i) => {
          const prev = logs[i + 1];
          const d = prev ? l.weight - prev.weight : null;
          return (
            <LogRow key={l.id} onDelete={() => del(l.id)}>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-200">{l.weight}g</span>
                {d !== null && <span className={`text-xs ${d >= 0 ? 'text-green-400' : 'text-red-400'}`}>{d >= 0 ? '+' : ''}{d.toFixed(1)}g</span>}
              </div>
              <div className="text-xs text-gray-600">{l.date}</div>
            </LogRow>
          );
        })}
      </LogList>
    </TabShell>
  );
}

// ---------- UVB Tab ----------
function UVBTab({ animalId, onRefresh }: { animalId: string; onRefresh: () => void }) {
  const [logs, setLogs] = useState<UVBLog[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ bulbBrand: '', bulbType: 'T5 HO 10.0', installedDate: today(), replaceDays: '180' });

  useEffect(() => setLogs(db.uvb.forAnimal(animalId)), [animalId, showForm]);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    db.uvb.save({ animalId, ...form, replaceDays: parseInt(form.replaceDays) });
    setShowForm(false);
    onRefresh();
  };

  const del = (id: string) => { db.uvb.delete(id); setLogs(db.uvb.forAnimal(animalId)); };

  return (
    <TabShell title="UVB Bulbs" onAdd={() => setShowForm(true)}>
      {showForm && (
        <FormCard onClose={() => setShowForm(false)} onSubmit={save} title="Log UVB Bulb">
          <Row label="Brand"><input className={inp} value={form.bulbBrand} onChange={e => setForm(f => ({ ...f, bulbBrand: e.target.value }))} placeholder="e.g. Arcadia, Zoo Med, Exo Terra" /></Row>
          <Row label="Type">
            <select className={inp} value={form.bulbType} onChange={e => setForm(f => ({ ...f, bulbType: e.target.value }))}>
              {['T5 HO 6%', 'T5 HO 10.0', 'T5 HO 12%', 'T8 5.0', 'T8 10.0', 'Compact 5.0', 'Compact 10.0', 'Mercury Vapor', 'Other'].map(t => <option key={t}>{t}</option>)}
            </select>
          </Row>
          <Row label="Installed Date"><input type="date" className={inp} value={form.installedDate} onChange={e => setForm(f => ({ ...f, installedDate: e.target.value }))} /></Row>
          <Row label="Replace After (days)">
            <select className={inp} value={form.replaceDays} onChange={e => setForm(f => ({ ...f, replaceDays: e.target.value }))}>
              <option value="90">90 days (~3 months)</option>
              <option value="180">180 days (~6 months)</option>
              <option value="365">365 days (~1 year)</option>
            </select>
          </Row>
        </FormCard>
      )}
      <LogList>
        {logs.map(l => {
          const daysLeft = l.replaceDays - daysBetween(l.installedDate);
          const status = daysLeft < 0 ? 'overdue' : daysLeft < 14 ? 'soon' : 'ok';
          return (
            <LogRow key={l.id} onDelete={() => del(l.id)}>
              <div className="flex items-center gap-2">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  status === 'overdue' ? 'bg-red-900 text-red-300' :
                  status === 'soon' ? 'bg-yellow-900 text-yellow-300' :
                  'bg-green-900 text-green-300'}`}>
                  {status === 'overdue' ? `${Math.abs(daysLeft)}d overdue` : status === 'soon' ? `${daysLeft}d left` : `${daysLeft}d left`}
                </span>
                <span className="text-sm text-gray-300">{l.bulbBrand} {l.bulbType}</span>
              </div>
              <div className="text-xs text-gray-600">Installed {l.installedDate} · Replace after {l.replaceDays}d</div>
            </LogRow>
          );
        })}
      </LogList>
    </TabShell>
  );
}

// ---------- Vet Tab ----------
function VetTab({ animalId, onRefresh }: { animalId: string; onRefresh: () => void }) {
  const [logs, setLogs] = useState<VetLog[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date: today(), reason: '', vet: '', diagnosis: '', treatment: '', cost: '', nextVisit: '', notes: '' });

  useEffect(() => setLogs(db.vet.forAnimal(animalId)), [animalId, showForm]);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    db.vet.save({ animalId, ...form, cost: parseFloat(form.cost) || 0 });
    setShowForm(false);
    onRefresh();
  };

  const del = (id: string) => { db.vet.delete(id); setLogs(db.vet.forAnimal(animalId)); };

  const totalSpend = logs.reduce((s, l) => s + (l.cost || 0), 0);

  return (
    <TabShell title="Vet Visits" onAdd={() => setShowForm(true)}>
      {logs.length > 0 && (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-3 mb-3 text-sm text-gray-400">
          Total vet spend: <strong className="text-gray-200">${totalSpend.toFixed(2)}</strong>
        </div>
      )}
      {showForm && (
        <FormCard onClose={() => setShowForm(false)} onSubmit={save} title="Log Vet Visit">
          <Row label="Date"><input type="date" className={inp} value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} /></Row>
          <Row label="Reason *"><input required className={inp} value={form.reason} onChange={e => setForm(f => ({ ...f, reason: e.target.value }))} placeholder="Annual checkup, respiratory infection..." /></Row>
          <Row label="Vet / Clinic"><input className={inp} value={form.vet} onChange={e => setForm(f => ({ ...f, vet: e.target.value }))} placeholder="Dr. Smith, Exotic Animal Clinic" /></Row>
          <Row label="Diagnosis"><input className={inp} value={form.diagnosis} onChange={e => setForm(f => ({ ...f, diagnosis: e.target.value }))} /></Row>
          <Row label="Treatment"><textarea rows={2} className={inp} value={form.treatment} onChange={e => setForm(f => ({ ...f, treatment: e.target.value }))} /></Row>
          <Row label="Cost ($)"><input type="number" min="0" step="0.01" className={inp} value={form.cost} onChange={e => setForm(f => ({ ...f, cost: e.target.value }))} placeholder="0.00" /></Row>
          <Row label="Next Visit"><input type="date" className={inp} value={form.nextVisit} onChange={e => setForm(f => ({ ...f, nextVisit: e.target.value }))} /></Row>
          <Row label="Notes"><textarea rows={2} className={inp} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} /></Row>
        </FormCard>
      )}
      <LogList>
        {logs.map(l => (
          <LogRow key={l.id} onDelete={() => del(l.id)}>
            <div className="flex items-start justify-between">
              <div>
                <span className="text-sm font-medium text-gray-200">{l.reason}</span>
                {l.vet && <span className="text-xs text-gray-500 ml-2">@ {l.vet}</span>}
              </div>
              {l.cost > 0 && <span className="text-xs text-gray-400">${l.cost.toFixed(2)}</span>}
            </div>
            {l.diagnosis && <div className="text-xs text-gray-500 mt-0.5">Dx: {l.diagnosis}</div>}
            <div className="text-xs text-gray-600 mt-0.5">{l.date}{l.nextVisit ? ` · Next: ${l.nextVisit}` : ''}</div>
          </LogRow>
        ))}
      </LogList>
    </TabShell>
  );
}

// ---------- Shared UI ----------
const inp = 'w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-500';

function today() {
  return new Date().toISOString().split('T')[0];
}

function TabShell({ title, onAdd, children }: { title: string; onAdd: () => void; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-gray-300">{title}</h2>
        <button onClick={onAdd} className="flex items-center gap-1.5 bg-brand-700 hover:bg-brand-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors">
          <Plus size={13} /> Log
        </button>
      </div>
      {children}
    </div>
  );
}

function FormCard({ title, onClose, onSubmit, children }: { title: string; onClose: () => void; onSubmit: (e: React.FormEvent) => void; children: React.ReactNode }) {
  return (
    <div className="bg-gray-900 border border-brand-800 rounded-xl p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-white text-sm">{title}</h3>
        <button onClick={onClose} className="text-gray-600 hover:text-white"><X size={16} /></button>
      </div>
      <form onSubmit={onSubmit} className="space-y-3">
        {children}
        <div className="flex gap-2 pt-1">
          <button type="button" onClick={onClose} className="flex-1 border border-gray-700 text-gray-400 py-2 rounded-lg text-sm hover:text-white transition-colors">Cancel</button>
          <button type="submit" className="flex-1 bg-brand-600 hover:bg-brand-500 text-white py-2 rounded-lg text-sm font-medium transition-colors">Save</button>
        </div>
      </form>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs text-gray-500 mb-1">{label}</label>
      {children}
    </div>
  );
}

function LogList({ children }: { children: React.ReactNode }) {
  const arr = Array.isArray(children) ? children : [children];
  const valid = arr.filter(Boolean);
  if (valid.length === 0) return <div className="text-center py-8 text-gray-600 text-sm">No entries yet — tap Log to add one</div>;
  return <div className="space-y-2">{children}</div>;
}

function LogRow({ children, onDelete }: { children: React.ReactNode; onDelete: () => void }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 flex items-start justify-between gap-3">
      <div className="flex-1 min-w-0">{children}</div>
      <button onClick={onDelete} className="text-gray-700 hover:text-red-400 transition-colors shrink-0 mt-0.5">
        <Trash2 size={14} />
      </button>
    </div>
  );
}
