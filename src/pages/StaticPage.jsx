import Hero from '../components/ui/Hero';

export default function StaticPage({ title, text, items }) {
  return (
    <>
      <Hero title={title} text={text} />
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-16 md:grid-cols-2">
        {items.map(([h, t]) => (
          <div key={h} className="glass p-6">
            <h2 className="text-2xl text-gold-soft">{h}</h2>
            <p className="mt-2 text-white/65">{t}</p>
          </div>
        ))}
      </section>
    </>
  );
}
