import { Link } from 'react-router-dom';
import { CheckCircle, Calendar, Weight, Zap, Heart, FileText } from 'lucide-react';

const features = [
  { icon: <Calendar size={22} />, title: 'Feeding Logs', desc: 'Track every meal — prey type, size, refusals, and notes. Never wonder when they last ate.' },
  { icon: <Zap size={22} />, title: 'Shed Tracking', desc: 'Log shedding cycles, spot patterns, and get notified when a shed is overdue.' },
  { icon: <Weight size={22} />, title: 'Weight History', desc: 'Plot weight over time. Catch health problems early with trend graphs.' },
  { icon: <Heart size={22} />, title: 'Vet Records', desc: 'Store diagnoses, treatments, and costs. Export a full health summary before any vet visit.' },
  { icon: <Zap size={22} />, title: 'UVB Reminders', desc: 'Track bulb installation dates and get reminded before UV output degrades.' },
  { icon: <FileText size={22} />, title: 'Vet Export', desc: 'One-click printable health report — dates, weights, shedding history, meds. Vets love it.' },
];

const testimonials = [
  { text: "Finally an app that gets reptile keeping. My bearded dragon's care history is all in one place.", author: 'Alex T., r/BeardedDragons' },
  { text: "The UVB reminder alone is worth it. I used to lose track and my leo was going months with dead bulbs.", author: 'Sam K., leopard gecko keeper' },
  { text: "Showed the feeding log export to my vet and she asked what app it was. Three months of data in seconds.", author: 'Morgan L., ball python breeder' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* Nav */}
      <nav className="border-b border-gray-800 px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2 font-bold text-xl text-brand-400">
          <span className="text-2xl">🦎</span>
          ScaleLog
        </div>
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="text-gray-400 hover:text-white text-sm transition-colors">Sign In</Link>
          <Link to="/dashboard" className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Start Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-brand-950 border border-brand-800 text-brand-400 text-sm px-3 py-1 rounded-full mb-6">
          <span>🐍</span> The reptile keeper's care journal
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Track every scale.<br />
          <span className="text-brand-400">Miss nothing.</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Feeding logs, shed cycles, weight trends, UVB reminders, vet records — everything your reptiles need, in one place. Free to start.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/dashboard" className="bg-brand-600 hover:bg-brand-500 text-white px-8 py-3.5 rounded-xl font-semibold text-lg transition-colors">
            Start Tracking Free →
          </Link>
          <a href="#features" className="border border-gray-700 text-gray-300 hover:text-white hover:border-gray-600 px-8 py-3.5 rounded-xl font-semibold text-lg transition-colors">
            See Features
          </a>
        </div>
        <p className="text-sm text-gray-600 mt-4">No account required · Your data stays on your device · Free forever for 1 animal</p>
      </section>

      {/* Social proof stats */}
      <section className="border-y border-gray-800 bg-gray-900/50 py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-3 gap-8 text-center">
          {[
            { n: '100%', label: 'Works Offline' },
            { n: 'Free', label: 'For 1 Animal' },
            { n: '6', label: 'Trackers Built In' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-3xl font-bold text-brand-400 mb-1">{s.n}</div>
              <div className="text-gray-500 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-4">Everything a reptile keeper needs</h2>
        <p className="text-gray-400 text-center mb-12">Built by keepers, for keepers. Not a generic pet app.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(f => (
            <div key={f.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-brand-700 transition-colors">
              <div className="text-brand-400 mb-3">{f.icon}</div>
              <h3 className="font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Supported species */}
      <section className="bg-gray-900/40 border-y border-gray-800 py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-500 text-sm mb-6 uppercase tracking-wider">Works for any reptile</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['🐍 Ball Pythons', '🦎 Bearded Dragons', '🦎 Leopard Geckos', '🐢 Tortoises', '🦎 Blue Tongue Skinks',
              '🐊 Monitor Lizards', '🐍 Corn Snakes', '🦎 Crested Geckos', '🐢 Box Turtles', '🐍 Boa Constrictors'].map(s => (
              <span key={s} className="bg-gray-800 text-gray-300 text-sm px-3 py-1.5 rounded-full">{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-bold text-white text-center mb-10">What keepers are saying</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.author} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <p className="text-gray-300 text-sm leading-relaxed mb-4">"{t.text}"</p>
              <p className="text-gray-600 text-xs">— {t.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-3xl mx-auto px-6 py-12 pb-20">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Simple pricing</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {/* Free */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <div className="text-xl font-bold text-white mb-1">Free</div>
            <div className="text-3xl font-bold text-white mb-4">$0</div>
            <ul className="space-y-3 text-sm text-gray-400 mb-8">
              {['1 animal profile', 'Feeding & shedding logs', 'Weight tracking', 'UVB reminders', 'Works offline'].map(f => (
                <li key={f} className="flex items-center gap-2"><CheckCircle size={15} className="text-brand-500 shrink-0" />{f}</li>
              ))}
            </ul>
            <Link to="/dashboard" className="block text-center border border-gray-700 text-white py-2.5 rounded-lg hover:border-gray-500 transition-colors text-sm font-medium">
              Start Free
            </Link>
          </div>
          {/* Pro */}
          <div className="bg-brand-950 border border-brand-700 rounded-2xl p-8 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>
            <div className="text-xl font-bold text-white mb-1">Pro</div>
            <div className="mb-4">
              <span className="text-3xl font-bold text-white">$4.99</span>
              <span className="text-gray-400 text-sm">/month</span>
            </div>
            <ul className="space-y-3 text-sm text-gray-300 mb-8">
              {['Unlimited animals', 'Vet visit records', 'PDF health export', 'Weight trend graphs', 'Shedding interval alerts', 'Everything in Free'].map(f => (
                <li key={f} className="flex items-center gap-2"><CheckCircle size={15} className="text-brand-400 shrink-0" />{f}</li>
              ))}
            </ul>
            <Link to="/dashboard" className="block text-center bg-brand-600 hover:bg-brand-500 text-white py-2.5 rounded-lg transition-colors text-sm font-medium">
              Start 14-Day Trial →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-600 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2 text-brand-400 font-semibold">
          <span>🦎</span> ScaleLog
        </div>
        <p>Built for reptile keepers · Your data stays on your device · No account needed</p>
      </footer>
    </div>
  );
}
