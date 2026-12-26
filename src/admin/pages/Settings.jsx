import { company } from '../../data/company';

export default function AdminSettings() {
  return (
    <div>
      <h1 className="font-display text-3xl text-gold-soft">Settings</h1>
      <p className="mt-1 text-sm text-white/55">Values currently come from env / data files.</p>
      <dl className="mt-6 max-w-lg space-y-3 rounded-xl border border-white/10 bg-white/5 p-5 text-sm">
        {[
          ['Email', company.email],
          ['Phone', company.phone],
          ['WhatsApp', company.whatsapp],
          ['IEC', company.iec],
          ['Address', company.address],
        ].map(([k, v]) => (
          <div key={k} className="flex flex-col gap-0.5 border-b border-white/5 pb-3 last:border-0">
            <dt className="text-white/45">{k}</dt>
            <dd className="text-gold-soft">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
