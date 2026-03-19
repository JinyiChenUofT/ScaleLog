import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../lib/storage';

const SPECIES = [
  'Ball Python', 'Corn Snake', 'Boa Constrictor', 'King Snake', 'Milk Snake',
  'Hognose Snake', 'Carpet Python', 'Blood Python',
  'Bearded Dragon', 'Leopard Gecko', 'Crested Gecko', 'Blue Tongue Skink',
  'Uromastyx', 'Ackie Monitor', 'Savannah Monitor', 'Green Iguana',
  'Veiled Chameleon', 'Panther Chameleon', 'Jackson\'s Chameleon',
  'Russian Tortoise', 'Sulcata Tortoise', 'Red-Footed Tortoise',
  'Box Turtle', 'Red-Eared Slider',
  'Other',
];

export default function AddAnimal() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', species: '', morph: '', sex: 'unknown' as 'male' | 'female' | 'unknown',
    birthDate: '', acquisitionDate: '', weight: '', enclosureSize: '', notes: '', photoUrl: '',
  });

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const animal = db.animals.save({
      ...form,
      weight: parseFloat(form.weight) || 0,
    });
    navigate(`/animal/${animal.id}`);
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-6">Add New Animal</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Card title="Basic Info">
          <Field label="Name *" required>
            <input required className={input} value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. Mango" />
          </Field>
          <Field label="Species *" required>
            <select required className={input} value={form.species} onChange={e => set('species', e.target.value)}>
              <option value="">Select species...</option>
              {SPECIES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="Morph / Variant">
            <input className={input} value={form.morph} onChange={e => set('morph', e.target.value)} placeholder="e.g. Spider, Hypo, Pastel..." />
          </Field>
          <Field label="Sex">
            <div className="flex gap-3">
              {(['male', 'female', 'unknown'] as const).map(s => (
                <label key={s} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="sex" value={s} checked={form.sex === s} onChange={() => set('sex', s)} className="accent-brand-500" />
                  <span className="text-sm text-gray-300 capitalize">{s}</span>
                </label>
              ))}
            </div>
          </Field>
        </Card>

        <Card title="Dates">
          <Field label="Date of Birth">
            <input type="date" className={input} value={form.birthDate} onChange={e => set('birthDate', e.target.value)} />
          </Field>
          <Field label="Acquisition Date">
            <input type="date" className={input} value={form.acquisitionDate} onChange={e => set('acquisitionDate', e.target.value)} />
          </Field>
        </Card>

        <Card title="Details">
          <Field label="Current Weight (grams)">
            <input type="number" className={input} value={form.weight} onChange={e => set('weight', e.target.value)} placeholder="e.g. 450" />
          </Field>
          <Field label="Enclosure Size">
            <input className={input} value={form.enclosureSize} onChange={e => set('enclosureSize', e.target.value)} placeholder='e.g. 4x2x2 PVC' />
          </Field>
          <Field label="Notes">
            <textarea rows={3} className={input} value={form.notes} onChange={e => set('notes', e.target.value)} placeholder="Any additional info..." />
          </Field>
        </Card>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => navigate(-1)} className="flex-1 border border-gray-700 text-gray-300 hover:text-white py-2.5 rounded-lg font-medium text-sm transition-colors">
            Cancel
          </button>
          <button type="submit" className="flex-1 bg-brand-600 hover:bg-brand-500 text-white py-2.5 rounded-lg font-medium text-sm transition-colors">
            Save Animal
          </button>
        </div>
      </form>
    </div>
  );
}

const input = 'w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-500';

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="px-4 py-2.5 bg-gray-800/50 border-b border-gray-800">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</h2>
      </div>
      <div className="p-4 space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, children, required }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm text-gray-400 mb-1.5">{label}{required && <span className="text-brand-400 ml-0.5">*</span>}</label>
      {children}
    </div>
  );
}
