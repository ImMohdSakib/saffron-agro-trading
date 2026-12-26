import { countries } from '../../data/catalog';

export default function Countries() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-4xl text-gold-soft">Our global footprint</h2>
      <p className="mt-2 mb-8 max-w-3xl text-white/65">
        Exporting to 30+ countries across the Middle East, Europe, North America, Asia and Africa.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {countries.map(([c, r]) => (
          <div key={c} className="glass p-8 text-center">
            <h3 className="text-2xl text-gold">{c}</h3>
            <p className="text-white/65">{r}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
