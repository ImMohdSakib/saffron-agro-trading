import { Link } from 'react-router-dom';
import { varieties } from '../../data/catalog';
import { company } from '../../data/company';

export default function Dashboard() {
  const cards = [
    ['Varieties listed', varieties.length],
    ['IEC', company.iec],
    ['Export markets', '30+'],
    ['Containers / month', '50+'],
  ];
  return (
    <div>
      <h1 className="font-display text-3xl text-gold-soft">Dashboard</h1>
      <p className="mt-1 text-white/55">Overview of your public website content.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([l, v]) => (
          <div key={l} className="rounded-xl border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-wide text-white/45">{l}</p>
            <p className="mt-2 text-2xl font-semibold text-gold">{v}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-lg text-gold-soft">Quick links</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><Link className="hover:text-gold" to="/webadmin/products">Manage product list</Link></li>
            <li><Link className="hover:text-gold" to="/webadmin/enquiries">View enquiries (demo)</Link></li>
            <li><Link className="hover:text-gold" to="/" target="_blank">Open public site</Link></li>
          </ul>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-lg text-gold-soft">Company</h2>
          <p className="mt-2 text-sm text-white/65">{company.firm}</p>
          <p className="text-sm text-white/50">{company.address}</p>
          <p className="mt-2 text-sm">{company.email}</p>
        </div>
      </div>
    </div>
  );
}
