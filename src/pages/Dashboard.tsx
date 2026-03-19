import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, AlertTriangle, Clock, Weight } from 'lucide-react';
import { db, daysBetween } from '../lib/storage';
import type { Animal } from '../lib/storage';

function AnimalCard({ animal }: { animal: Animal }) {
  const feedings = db.feedings.forAnimal(animal.id);
  const sheds = db.shedding.forAnimal(animal.id);
  const weights = db.weights.forAnimal(animal.id);
  const uvb = db.uvb.latest(animal.id);

  const daysSinceFeed = feedings[0] ? daysBetween(feedings[0].date) : null;
  const daysSinceShed = sheds[0]?.completeDate ? daysBetween(sheds[0].completeDate) : null;
  const latestWeight = weights[0]?.weight;

  const uvbDaysLeft = uvb
    ? uvb.replaceDays - daysBetween(uvb.installedDate)
    : null;

  const feedAlert = daysSinceFeed !== null && daysSinceFeed > 14;
  const uvbAlert = uvbDaysLeft !== null && uvbDaysLeft < 14;

  return (
    <Link to={`/animal/${animal.id}`} className="block bg-gray-900 border border-gray-800 hover:border-brand-700 rounded-xl p-5 transition-colors group">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-white group-hover:text-brand-400 transition-colors">{animal.name}</h3>
          <p className="text-sm text-gray-500">{animal.species}{animal.morph ? ` · ${animal.morph}` : ''}</p>
        </div>
        {(feedAlert || uvbAlert) && (
          <AlertTriangle size={16} className="text-yellow-400 shrink-0 mt-0.5" />
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Stat
          icon={<Clock size={13} />}
          label="Last Fed"
          value={daysSinceFeed !== null ? `${daysSinceFeed}d ago` : 'No data'}
          warn={feedAlert}
        />
        <Stat
          icon={<span className="text-xs">🐍</span>}
          label="Last Shed"
          value={daysSinceShed !== null ? `${daysSinceShed}d ago` : 'No data'}
        />
        <Stat
          icon={<Weight size={13} />}
          label="Weight"
          value={latestWeight ? `${latestWeight}g` : 'No data'}
        />
      </div>

      {uvb && (
        <div className={`mt-3 text-xs flex items-center gap-1.5 ${uvbAlert ? 'text-yellow-400' : 'text-gray-600'}`}>
          <Zap size={11} />
          {uvbDaysLeft !== null && uvbDaysLeft > 0
            ? `UVB bulb: ${uvbDaysLeft}d left`
            : uvbDaysLeft !== null && uvbDaysLeft <= 0
            ? 'UVB bulb overdue — replace now!'
            : ''}
        </div>
      )}
    </Link>
  );
}

function Zap({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>;
}

function Stat({ icon, label, value, warn = false }: { icon: React.ReactNode; label: string; value: string; warn?: boolean }) {
  return (
    <div className="bg-gray-800/50 rounded-lg p-2.5">
      <div className={`flex items-center gap-1 text-xs mb-1 ${warn ? 'text-yellow-400' : 'text-gray-500'}`}>
        {icon} {label}
      </div>
      <div className={`text-sm font-medium ${warn ? 'text-yellow-300' : 'text-gray-300'}`}>{value}</div>
    </div>
  );
}

export default function Dashboard() {
  const [animals, setAnimals] = useState<Animal[]>([]);

  useEffect(() => {
    setAnimals(db.animals.list());
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">My Animals</h1>
          <p className="text-gray-500 text-sm mt-0.5">{animals.length} animal{animals.length !== 1 ? 's' : ''} tracked</p>
        </div>
        <Link
          to="/animal/new"
          className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          <Plus size={16} /> Add Animal
        </Link>
      </div>

      {animals.length === 0 ? (
        <div className="text-center py-20 bg-gray-900 border border-dashed border-gray-700 rounded-xl">
          <div className="text-5xl mb-4">🦎</div>
          <h2 className="text-xl font-semibold text-white mb-2">No animals yet</h2>
          <p className="text-gray-500 mb-6">Add your first reptile to start tracking their care</p>
          <Link to="/animal/new" className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors">
            <Plus size={16} /> Add Your First Animal
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {animals.map(a => <AnimalCard key={a.id} animal={a} />)}
        </div>
      )}
    </div>
  );
}
