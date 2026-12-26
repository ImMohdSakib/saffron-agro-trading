
import { useEffect, useRef, useState } from 'react';
import { Globe2, Ship, PackageCheck } from 'lucide-react';

function Count({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    let raf;
    let start;

    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;

      io.disconnect();

      const step = (t) => {
        start ??= t;
        const k = Math.min((t - start) / 2200, 1);
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))));

        if (k < 1) raf = requestAnimationFrame(step);
      };

      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });

    if (ref.current) io.observe(ref.current);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return <span ref={ref}>{n.toLocaleString('en-IN')}+</span>;
}

export default function Stats() {
  const total = Number(import.meta.env.VITE_CONTAINERS_DELIVERED);


const items = [
  {
    value: 30,
    label: 'Countries',
    description: 'Global export destinations',
    icon: Globe2,
  },
  {
    value: 50,
    label: 'Containers / Month',
    description: 'Monthly export capacity',
    icon: Ship,
  },
  {
    value: 500,
    label: 'Containers Delivered',
    description: 'Our export track record',
    icon: PackageCheck,
  },
];


  return (
    <section className="relative overflow-hidden border-y border-gold/20 bg-[#071b14]">

      {/* Ambient Glow */}
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-20 md:py-24">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <span className="text-xs font-semibold uppercase tracking-[5px] text-gold">
            Our Global Presence
          </span>

          <h2 className="mt-4 font-display text-3xl text-white md:text-5xl">
            Numbers That <span className="text-gold">Build Trust</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/50">
            Connecting global markets through quality, reliability and
            excellence in agricultural exports.
          </p>
        </div>

        {/* Glass Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.055] p-8 text-center shadow-[0_8px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:bg-white/[0.09] hover:shadow-[0_15px_45px_rgba(212,175,55,0.12)] md:p-10"
              >

                {/* Top Shine */}
                <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/70 to-transparent" />

                {/* Background Glow */}
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gold/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Icon */}
                <div className="relative mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/15 to-transparent shadow-inner shadow-gold/10 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:border-gold/60">
                  <Icon
                    size={29}
                    strokeWidth={1.5}
                    className="text-gold"
                  />
                </div>

                {/* Number */}
                <h3 className="relative font-display text-5xl font-semibold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#fff1bd] via-gold to-[#b88a32] md:text-6xl">
                  <Count to={item.value} />
                </h3>

                {/* Label */}
                <p className="relative mt-5 text-lg font-semibold text-white">
                  {item.label}
                </p>

                {/* Description */}
                <p className="relative mt-2 text-sm leading-6 text-white/45">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="mx-auto mt-7 h-[2px] w-10 rounded-full bg-gold/50 transition-all duration-500 group-hover:w-20 group-hover:bg-gold" />

                {/* Card Number */}
                <span className="absolute bottom-4 right-5 text-xs font-medium text-white/10">
                  0{index + 1}
                </span>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
