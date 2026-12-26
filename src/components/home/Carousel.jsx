import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { img } from '../../data/images';

const slides = [
  [img.hero, 'Beyond Rice. Built on Trust.', 'Premium basmati grades and long-grain non-basmati for buyers across India and the world.', '/products', 'Explore our products'],
  [img.farm, 'From Indian Fields to Global Tables', 'Exporting to 30+ countries with 50+ containers every month.', '/export', 'See our export reach'],
  [img.harvest, 'Packed the Way Your Market Sells', 'Retail pouches, wholesale sacks, bulk and private label bags.', '/bags', 'View our bags'],
];
const names = ['Our Rice', 'Global Export', 'Our Packaging'];

export default function Carousel() {
  const [i, setI] = useState(0);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) return;
    const t = setTimeout(() => setI((i + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [i, pause]);

  return (
    <section className="relative h-[100svh] min-h-[36rem] overflow-hidden bg-deep text-ivory">
      {slides.map(([src, h, p, to, cta], n) => (
        <div key={h} className={`slide ${n === i ? 'on' : ''}`} inert={n !== i ? '' : undefined}>
          <div className="bg" style={{ backgroundImage: `url("${src}")` }} />
          <div className="relative mx-auto flex h-full max-w-6xl items-center px-5">
            <div className="max-w-3xl md:border-l md:border-gold md:pl-10">
              <h2 className="text-5xl md:text-7xl">{h}</h2>
              <p className="my-6 text-xl text-white/70">{p}</p>
              <Link className="btn-gold" to={to}>{cta}</Link>
            </div>
          </div>
        </div>
      ))}
      <button
        type="button"
        className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-gold text-2xl text-gold backdrop-blur-md hover:bg-gold hover:text-deep sm:grid"
        aria-label="Previous"
        onClick={() => setI((i + slides.length - 1) % slides.length)}
      >
        ‹
      </button>
      <button
        type="button"
        className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-gold text-2xl text-gold backdrop-blur-md hover:bg-gold hover:text-deep sm:grid"
        aria-label="Next"
        onClick={() => setI((i + 1) % slides.length)}
      >
        ›
      </button>
      <div className="absolute bottom-0 inset-x-0 mx-auto flex max-w-5xl items-end gap-3 px-4 pb-5">
        {names.map((t, n) => (
          <button key={t} type="button" onClick={() => setI(n)} className="flex-1 text-left">
            <span className="mb-1 block h-0.5 overflow-hidden rounded bg-white/25">
              <i
                className={`block h-full origin-left bg-gold ${n === i ? 'animate-[grow_6s_linear_forwards]' : 'scale-x-0'}`}
                style={{ animationPlayState: pause ? 'paused' : 'running' }}
              />
            </span>
            <span className="font-display text-gold mr-1">0{n + 1}</span>
            <span className="hidden text-sm sm:inline">{t}</span>
          </button>
        ))}
        <button type="button" className="text-sm text-gold" onClick={() => setPause(!pause)}>
          {pause ? 'Play' : 'Pause'}
        </button>
      </div>
      <style>{`@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </section>
  );
}
