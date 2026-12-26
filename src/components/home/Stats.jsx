import { useEffect, useRef, useState } from 'react';

function Count({ to }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let start;
        const step = (t) => {
          start ??= t;
          const k = Math.min((t - start) / 2200, 1);
          setN(Math.round(to * (1 - (1 - k) ** 3)));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    io.observe(ref.current);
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
    [30, 'Countries we export to'],
    [50, 'Containers exported every month'],
    ...(total ? [[total, 'Containers delivered so far']] : []),
  ];
  return (
    <section className="border-y border-gold/35 bg-gradient-to-b from-[#0d2b22]/90 to-[#071a14]/95">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 text-center md:grid-flow-col md:auto-cols-fr">
        {items.map(([a, b]) => (
          <div key={b} className="glass p-6">
            <p className="font-display text-6xl tabular-nums text-gold md:text-7xl">
              <Count to={a} />
            </p>
            <p className="mt-2 text-lg text-white/70">{b}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
