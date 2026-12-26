import { Link } from 'react-router-dom';
import { bags } from '../../data/catalog';

function BagSvg({ name, color = '#153B2C', size = 'PACK' }) {
  return (
    <svg viewBox="0 0 200 260" role="img" aria-label={name} className="mx-auto h-56 drop-shadow-xl">
      <path d="M38 28H162L178 244Q100 258 22 244Z" fill={color} />
      <path d="M38 28H162L164 50H36Z" fill="#C5A15B" />
      <ellipse cx="100" cy="135" rx="62" ry="58" fill="#F5F2E9" />
      <text x="100" y="112" textAnchor="middle" fontSize="17" fontWeight="700" fill="#10291F">SAFFRON</text>
      <text x="100" y="128" textAnchor="middle" fontSize="9" fill="#10291F">AGRO TRADING CO</text>
      <text x="100" y="153" textAnchor="middle" fontSize="11" fontWeight="600" fill={color}>{name}</text>
      <text x="100" y="224" textAnchor="middle" fontSize="13" fill="#fff">RICE · {size}</text>
    </svg>
  );
}

export default function Bags({ limit }) {
  const list = bags.slice(0, limit);
  const colors = ['#2f6a4f', '#8f2b39', '#2b4a7d', '#8a6a35'];
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-4xl text-gold-soft">Our bags and packaging</h2>
      <p className="mt-2 mb-8 max-w-3xl text-white/65">
        Sample designs — final material, weight and printing are agreed per order.
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map(([n, s, t], i) => (
          <article key={n} className="glass px-4 pb-6 text-center">
            <BagSvg name={n} size={s} color={colors[i % 4]} />
            <h3 className="mt-3 text-xl text-gold">{n}</h3>
            <p className="font-semibold text-gold-soft">{s}</p>
            <p className="mt-1 text-sm text-white/65">{t}</p>
          </article>
        ))}
      </div>
      {limit && (
        <Link className="btn-gold mt-8 inline-flex" to="/bags">
          See every bag
        </Link>
      )}
    </section>
  );
}
