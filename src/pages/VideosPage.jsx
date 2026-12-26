import Hero from '../components/ui/Hero';
import { videos } from '../data/catalog';

export default function VideosPage() {
  return (
    <>
      <Hero title="Videos" text="Placeholder videos — replace with your company footage anytime." />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {videos.map((v) => (
            <article key={v.id} className="glass overflow-hidden !p-0">
              <iframe
                src={v.yt}
                title={v.title}
                loading="lazy"
                className="aspect-video w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <div className="p-4">
                <h3 className="text-xl text-gold-soft">{v.title}</h3>
                <p className="mt-1 text-sm text-white/65">{v.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
