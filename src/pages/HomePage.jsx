import { Link } from 'react-router-dom';
import Carousel from '../components/home/Carousel';
import Stats from '../components/home/Stats';
import Varieties from '../components/home/Varieties';
import Bags from '../components/home/Bags';
import Countries from '../components/home/Countries';
import Form from '../components/ui/Form';
import { products } from '../data/company';
import { img } from '../data/images';

function Split({ src, title, children, flip }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
      <img
        src={src}
        alt=""
        loading="lazy"
        className={`h-[28rem] w-full rounded-xl border border-gold/40 object-cover p-2 shadow-[12px_12px_0_#0d2b2299] ${flip ? 'md:order-2' : ''}`}
      />
      <div>
        <h2 className="mb-4 text-3xl text-gold-soft md:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function GlassGrid({ items, cols = 'md:grid-cols-4' }) {
  return (
    <div className={`mt-8 grid gap-4 ${cols}`}>
      {items.map(([h, t]) => (
        <div key={h} className="glass p-6">
          <h3 className="mb-2 text-xl text-gold">{h}</h3>
          <p className="text-white/65">{t}</p>
        </div>
      ))}
    </div>
  );
}

function Band({ src, children }) {
  return (
    <section
      className="relative bg-cover bg-center text-ivory"
      style={{ backgroundImage: `linear-gradient(rgb(7 26 20 / 0.75), rgb(7 26 20 / 0.55)), url("${src}")` }}
    >
      <div className="mx-auto max-w-6xl px-5 py-16">{children}</div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Carousel />
      <Stats />
      <section className="mx-auto max-w-6xl px-5 py-8">
        <div className="flex flex-wrap justify-center gap-3">
          {[
            ['IEC', 'AKEPT6560A'],
            ['DGFT', 'Registered exporter'],
            ['30+', 'Countries'],
            ['50+', 'Containers / month'],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
              <strong className="text-gold">{k}</strong> {v}
            </div>
          ))}
        </div>
        <p className="mt-4 text-center">
          <Link className="inline-flex rounded-full border border-gold/45 bg-white/10 px-4 py-2 text-sm font-semibold text-gold-soft hover:bg-gold/15" to="/certificate">
            View IEC Certificate
          </Link>
        </p>
      </section>

      <Split src={img.farm} title="Rooted in Quality. Driven by Trust.">
        <p className="text-white/65">
          Saffron Agro Trading Co focuses on rice trading and wholesale supply across premium basmati grades and long-grain non-basmati.
        </p>
        <Link className="btn-gold mt-6 inline-flex" to="/about">About the company</Link>
      </Split>

      <Band src={img.kerala}>
        <h2 className="text-4xl">What sets us apart</h2>
        <GlassGrid
          items={[
            ['Quality first', 'Grain length, moisture and broken % agreed before every order.'],
            ['Clear communication', 'Specifications, samples and terms discussed openly.'],
            ['Flexible packing', 'Retail pouches to jumbo bags and private label options.'],
            ['Global reach', 'Regular shipments to 30+ countries across five regions.'],
          ]}
        />
      </Band>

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
              <div className="mt-4 flex flex-wrap gap-3">
                <Link className="btn-gold" to="/products">View all grades</Link>
                <Link className="rounded-full border border-gold/45 bg-white/10 px-4 py-2 font-semibold text-gold-soft hover:bg-gold/15" to={`/contact?product=${p.slug}`}>
                  Request bulk quotation
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Varieties limit={8} />
      <Bags limit={4} />
      <Countries />

      <Split flip src={img.grain} title="Quality Begins with the Grain.">
        <ul className="list-disc space-y-2 pl-5 text-white/65">
          <li>Grain length and consistency</li>
          <li>Moisture requirement</li>
          <li>Broken grain percentage</li>
          <li>Grading and inspection needs</li>
        </ul>
        <Link className="btn-gold mt-6 inline-flex" to="/quality">Quality approach</Link>
      </Split>

      <Band src={img.harvest}>
        <h2 className="text-4xl">From enquiry to supply</h2>
        <GlassGrid
          cols="md:grid-cols-3"
          items={[
            ['1. Enquiry', 'Send your requirements.'],
            ['2. Review', 'We go through them.'],
            ['3. Specifications', 'Product details are discussed.'],
            ['4. Quotation', 'A quotation is shared.'],
            ['5. Terms', 'Business terms are finalised.'],
            ['6. Supply', 'Arrangements are coordinated.'],
          ]}
        />
      </Band>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="mb-6 text-4xl text-gold-soft">Common questions</h2>
        {[
          ['How do I get a price?', 'Send an enquiry with product, quantity, packaging and destination.'],
          ['Is there online ordering?', 'No. This is a business enquiry website; terms are agreed directly.'],
          ['Can I ask for specifications?', 'Yes. State your grain, moisture and broken percentage needs in the enquiry.'],
        ].map(([q, a]) => (
          <details key={q} className="glass mb-3 p-4">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-2 text-white/65">{a}</p>
          </details>
        ))}
      </section>

      <Band src={img.hero}>
        <div className="glass p-6 md:p-10">
          <h2 className="mb-5 text-3xl">Let’s Build a Long-Term Business Partnership.</h2>
          <Form />
        </div>
      </Band>
    </>
  );
}
