import { Link } from 'react-router-dom';
import Hero from '../components/ui/Hero';
import Varieties from '../components/home/Varieties';
import { products } from '../data/company';
import { img } from '../data/images';

export default function ProductsPage() {
  return (
    <>
      <Hero
        title="Our Products"
        text="Premium basmati grades and long-grain non-basmati — raw, steam, creamy sella and golden sella."
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((p) => (
            <article key={p.slug} className="glass p-6">
              <img
                src={p.slug.includes('basmati') ? img.basmati : img.other}
                alt={p.name}
                loading="lazy"
                className="mb-5 h-52 w-full rounded-xl object-cover"
              />
              <h2 className="text-3xl text-gold-soft">{p.name}</h2>
              <p className="my-3 text-white/65">{p.text}</p>
              <Link className="btn-gold mt-2 inline-flex" to="/contact">Request bulk quotation</Link>
            </article>
          ))}
        </div>
      </section>
      <Varieties />
    </>
  );
}
