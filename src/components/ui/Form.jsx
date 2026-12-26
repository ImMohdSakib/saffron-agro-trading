import { useState } from 'react';
import { varieties } from '../../data/catalog';
import { company, products } from '../../data/company';

const fields = [
  ['fullName', 'Full name', 1],
  ['companyName', 'Company name', 1],
  ['email', 'Business email', 1, 'email'],
  ['phone', 'Phone number', 1, 'tel'],
  ['country', 'Country', 1],
  ['city', 'City', 1],
  ['quantity', 'Required quantity', 1, 'number'],
  ['destination', 'Delivery destination', 1],
  ['packaging', 'Packaging requirements'],
];

function Select({ name, label, options, def }) {
  return (
    <label className="block text-sm">
      {label}
      <select name={name} defaultValue={def}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export default function Form({ product }) {
  const [status, setStatus] = useState('');

  function send(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    data.delete('website');
    const text = 'Business enquiry\n' + [...data].map(([k, v]) => `${k}: ${v}`).join('\n');
    if (company.whatsapp) {
      window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setStatus('Send the prepared message in WhatsApp to finish.');
    } else if (company.email) {
      location.href = `mailto:${company.email}?subject=Rice enquiry&body=${encodeURIComponent(text)}`;
      setStatus('Send the prepared email to finish.');
    } else {
      setStatus('Add WhatsApp or email in .env');
    }
  }

  return (
    <form onSubmit={send} className="grid gap-4 md:grid-cols-2">
      {fields.map(([n, l, req, type = 'text']) => (
        <label key={n} className="block text-sm">
          {l}
          <input
            name={n}
            type={type}
            required={!!req}
            maxLength={200}
            min={type === 'number' ? 1 : undefined}
            pattern={type === 'tel' ? '[0-9+() \\-]{7,20}' : undefined}
          />
        </label>
      ))}
      <Select name="unit" label="Quantity unit" options={['KG', 'MT', 'Bags']} />
      <Select
        name="buyerType"
        label="Buyer type"
        options={[
          'Wholesaler', 'Distributor', 'Retailer', 'Supermarket',
          'Hotel or restaurant', 'Institution', 'Food business', 'Importer or exporter', 'Other',
        ]}
      />
      <Select
        name="product"
        label="Interested product"
        options={[...products.map((p) => p.name), ...varieties.map((v) => v.name)]}
        def={product}
      />
      <label className="block text-sm md:col-span-2">
        Additional requirements
        <textarea name="notes" rows={4} maxLength={2000} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="md:col-span-2">
        <button type="submit" className="btn-gold">Send enquiry</button>
        {status && <p className="mt-3 text-gold-soft" role="status">{status}</p>}
      </div>
    </form>
  );
}
