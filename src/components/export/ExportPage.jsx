import Stats from '../home/Stats';
import Countries from '../home/Countries';

const steps = [
  ['Requirement', 'Share the variety, quantity, packing and destination port.'],
  ['Sample and specification', 'Grain length, moisture, broken percentage and polish are agreed.'],
  ['Quotation and terms', 'Price basis, payment terms and shipment schedule are confirmed in writing.'],
  ['Packing and marking', 'Bags are filled, marked and labelled for the destination market.'],
  ['Inspection and documents', 'Required inspection and shipping documents are arranged as agreed.'],
  ['Container shipment', 'Cargo is loaded and dispatched, and shipment details are shared with you.'],
];

export default function ExportPage() {
  return (
    <>
      <Stats />
      <Countries />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="mb-8 text-4xl text-gold-soft">How an export order moves</h2>
        {steps.map(([h, t], i) => (
          <div key={h} className="relative ml-6 border-l-2 border-gold/45 pb-8 pl-12 last:pb-0">
            <span className="absolute -left-5 top-0 grid h-10 w-10 place-items-center rounded-full border-2 border-gold bg-deep font-bold text-gold">
              {i + 1}
            </span>
            <h3 className="text-2xl text-gold-soft">{h}</h3>
            <p className="text-white/65">{t}</p>
          </div>
        ))}
      </section>
    </>
  );
}
