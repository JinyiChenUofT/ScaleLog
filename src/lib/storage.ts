export interface Animal {
  id: string;
  name: string;
  species: string;
  morph: string;
  sex: 'male' | 'female' | 'unknown';
  birthDate: string;
  acquisitionDate: string;
  weight: number; // grams
  enclosureSize: string;
  photoUrl: string;
  notes: string;
  createdAt: string;
}

export interface FeedingLog {
  id: string;
  animalId: string;
  date: string;
  preyType: string;
  preySize: string;
  preyCount: number;
  accepted: boolean;
  notes: string;
}

export interface SheddingLog {
  id: string;
  animalId: string;
  startDate: string;
  completeDate: string;
  complete: boolean;
  notes: string;
}

export interface WeightLog {
  id: string;
  animalId: string;
  date: string;
  weight: number; // grams
}

export interface UVBLog {
  id: string;
  animalId: string;
  bulbBrand: string;
  bulbType: string;
  installedDate: string;
  replaceDays: number; // days until replace
}

export interface VetLog {
  id: string;
  animalId: string;
  date: string;
  reason: string;
  vet: string;
  diagnosis: string;
  treatment: string;
  cost: number;
  nextVisit: string;
  notes: string;
}

// --- Storage helpers ---

function get<T>(key: string): T[] {
  try {
    return JSON.parse(localStorage.getItem(key) || '[]');
  } catch {
    return [];
  }
}

function set<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

function uid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

// Animals
export const db = {
  animals: {
    list: (): Animal[] => get<Animal>('sl_animals'),
    get: (id: string): Animal | undefined => get<Animal>('sl_animals').find(a => a.id === id),
    save: (animal: Omit<Animal, 'id' | 'createdAt'>): Animal => {
      const all = get<Animal>('sl_animals');
      const newA: Animal = { ...animal, id: uid(), createdAt: new Date().toISOString() };
      set('sl_animals', [...all, newA]);
      return newA;
    },
    update: (id: string, data: Partial<Animal>): void => {
      const all = get<Animal>('sl_animals').map(a => a.id === id ? { ...a, ...data } : a);
      set('sl_animals', all);
    },
    delete: (id: string): void => {
      set('sl_animals', get<Animal>('sl_animals').filter(a => a.id !== id));
      // cascade delete
      set('sl_feedings', get<FeedingLog>('sl_feedings').filter(f => f.animalId !== id));
      set('sl_shedding', get<SheddingLog>('sl_shedding').filter(s => s.animalId !== id));
      set('sl_weights', get<WeightLog>('sl_weights').filter(w => w.animalId !== id));
      set('sl_uvb', get<UVBLog>('sl_uvb').filter(u => u.animalId !== id));
      set('sl_vet', get<VetLog>('sl_vet').filter(v => v.animalId !== id));
    },
  },
  feedings: {
    forAnimal: (id: string): FeedingLog[] =>
      get<FeedingLog>('sl_feedings').filter(f => f.animalId === id).sort((a, b) => b.date.localeCompare(a.date)),
    save: (log: Omit<FeedingLog, 'id'>): FeedingLog => {
      const all = get<FeedingLog>('sl_feedings');
      const newL: FeedingLog = { ...log, id: uid() };
      set('sl_feedings', [...all, newL]);
      return newL;
    },
    delete: (id: string): void => set('sl_feedings', get<FeedingLog>('sl_feedings').filter(f => f.id !== id)),
  },
  shedding: {
    forAnimal: (id: string): SheddingLog[] =>
      get<SheddingLog>('sl_shedding').filter(s => s.animalId === id).sort((a, b) => b.startDate.localeCompare(a.startDate)),
    save: (log: Omit<SheddingLog, 'id'>): SheddingLog => {
      const all = get<SheddingLog>('sl_shedding');
      const newL: SheddingLog = { ...log, id: uid() };
      set('sl_shedding', [...all, newL]);
      return newL;
    },
    delete: (id: string): void => set('sl_shedding', get<SheddingLog>('sl_shedding').filter(s => s.id !== id)),
  },
  weights: {
    forAnimal: (id: string): WeightLog[] =>
      get<WeightLog>('sl_weights').filter(w => w.animalId === id).sort((a, b) => b.date.localeCompare(a.date)),
    save: (log: Omit<WeightLog, 'id'>): WeightLog => {
      const all = get<WeightLog>('sl_weights');
      const newL: WeightLog = { ...log, id: uid() };
      set('sl_weights', [...all, newL]);
      return newL;
    },
    delete: (id: string): void => set('sl_weights', get<WeightLog>('sl_weights').filter(w => w.id !== id)),
  },
  uvb: {
    forAnimal: (id: string): UVBLog[] =>
      get<UVBLog>('sl_uvb').filter(u => u.animalId === id).sort((a, b) => b.installedDate.localeCompare(a.installedDate)),
    save: (log: Omit<UVBLog, 'id'>): UVBLog => {
      const all = get<UVBLog>('sl_uvb');
      const newL: UVBLog = { ...log, id: uid() };
      set('sl_uvb', [...all, newL]);
      return newL;
    },
    delete: (id: string): void => set('sl_uvb', get<UVBLog>('sl_uvb').filter(u => u.id !== id)),
    latest: (animalId: string): UVBLog | undefined =>
      get<UVBLog>('sl_uvb').filter(u => u.animalId === animalId).sort((a, b) => b.installedDate.localeCompare(a.installedDate))[0],
  },
  vet: {
    forAnimal: (id: string): VetLog[] =>
      get<VetLog>('sl_vet').filter(v => v.animalId === id).sort((a, b) => b.date.localeCompare(a.date)),
    save: (log: Omit<VetLog, 'id'>): VetLog => {
      const all = get<VetLog>('sl_vet');
      const newL: VetLog = { ...log, id: uid() };
      set('sl_vet', [...all, newL]);
      return newL;
    },
    delete: (id: string): void => set('sl_vet', get<VetLog>('sl_vet').filter(v => v.id !== id)),
  },
};

export function daysBetween(dateStr: string, from = new Date()): number {
  const d = new Date(dateStr);
  return Math.floor((from.getTime() - d.getTime()) / 86400000);
}
