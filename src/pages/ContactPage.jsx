import { useSearchParams } from 'react-router-dom';
import Hero from '../components/ui/Hero';
import Form from '../components/ui/Form';
import { company, products } from '../data/company';
import { varieties } from '../data/catalog';

export default function ContactPage() {
  const [q] = useSearchParams();
  const product =
    products.find((p) => p.slug === q.get('product'))?.name ||
    varieties.find((v) => v.name === q.get('product'))?.name;

  return (
    <>
      <Hero title="Contact Us" text="Tell us what rice you need, how much and where." />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <address className="glass mb-8 grid gap-4 p-6 not-italic md:grid-cols-2">
          <div>
            <p className="mb-1 text-xs uppercase tracking-wide text-gold">Email</p>
            <p>{company.email}</p>
          </div>
          <div>
            <p className="mb-1 text-xs uppercase tracking-wide text-gold">Phone</p>
            <p>{company.phone} <span className="text-white/40">(demo)</span></p>
          </div>
          <div className="md:col-span-2">
            <p className="mb-1 text-xs uppercase tracking-wide text-gold">Registered office</p>
            <p>{company.address}</p>
          </div>
          <div>
            <p className="mb-1 text-xs uppercase tracking-wide text-gold">IEC</p>
            <p className="font-semibold text-gold-soft">{company.iec}</p>
          </div>
          <div>
            <p className="mb-1 text-xs uppercase tracking-wide text-gold">WhatsApp</p>
            <a className="text-gold-soft hover:underline" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer">
              +91 97587 34337
            </a>
          </div>
        </address>
        <div className="glass p-6 md:p-8">
          <Form key={q.get('product')} product={product} />
        </div>
      </section>
    </>
  );
}
