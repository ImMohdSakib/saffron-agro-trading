import { useState } from 'react';
import { Link } from 'react-router-dom';
import { varieties } from '../../data/catalog';

const PAGE = 12;

function Card({ v }) {
  return (
    <article className="glass group flex flex-col overflow-hidden">
      <div className="relative h-48 overflow-hidden bg-black/25">
        <img src={v.img} alt={v.name} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/80 to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-full bg-ivory px-3 py-0.5 text-xs font-semibold text-forest">
          {v.type}, {v.process}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl text-gold-soft">{v.name}</h3>
        <p className="mt-2 flex-1 text-sm text-white/70">{v.text}</p>
        <Link
          className="mt-4 rounded-full border border-gold/60 py-2 text-center text-sm font-semibold text-gold-soft transition-colors hover:bg-gold hover:text-deep"
          to={`/contact?product=${encodeURIComponent(v.name)}`}
        >
          Request quotation
        </Link>
      </div>
    </article>
  );
}

export default function Varieties({ limit }) {
  const [filter, setFilter] = useState('All');
  const [visible, setVisible] = useState(limit || PAGE);
  const filtered = varieties.filter((v) => filter === 'All' || v.type === filter);
  const shown = filtered.slice(0, limit || visible);
  const hasMore = !limit && visible < filtered.length;

  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h2 className="text-4xl text-gold-soft">Our rice varieties</h2>
      <p className="mt-2 mb-6 max-w-3xl text-white/65">
        Choose a variety and processing type, then tell us grade, broken %, moisture and packing.
      </p>
      {!limit && (
        <div className="mb-8 flex flex-wrap gap-2">
          {['All', 'Basmati', 'Non-Basmati'].map((x) => (
            <button
              key={x}
              type="button"
              onClick={() => {
                setFilter(x);
                setVisible(PAGE);
              }}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                filter === x
                  ? 'border-transparent bg-gradient-to-r from-[#e8d5a3] to-[#d4af6a] text-deep'
                  : 'border-white/20 bg-white/10 text-white/85 hover:border-gold'
              }`}
            >
              {x}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {shown.map((v) => (
          <Card key={v.name} v={v} />
        ))}
      </div>
      {hasMore && (
        <div className="mt-10 text-center">
          <button type="button" className="btn-gold" onClick={() => setVisible((n) => n + PAGE)}>
            Load more varieties
          </button>
        </div>
      )}
      {limit && (
        <Link className="btn-gold mt-8 inline-flex" to="/products">
          View all varieties
        </Link>
      )}
    </section>
  );
}
