import Hero from '../components/ui/Hero';
import { company } from '../data/company';

export default function CertificatePage() {
  const meta = [
    ['IEC Number', company.iec],
    ['PAN', company.pan],
    ['Firm Name', company.firm],
    ['Nature of Concern', company.nature],
    ['Date of Issue', company.iecDate],
    ['Signatory', company.signatory],
  ];
  return (
    <>
      <Hero
        title="Importer–Exporter Code"
        text="Official IEC certificate issued by the Directorate General of Foreign Trade, Government of India."
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {meta.map(([k, v]) => (
            <div key={k} className="glass p-5">
              <p className="mb-1 text-xs uppercase tracking-wider text-gold">{k}</p>
              <p className="text-lg font-semibold text-gold-soft">{v}</p>
            </div>
          ))}
        </div>
        <div className="glass mb-6 p-4 md:p-6">
          <p className="mb-4 text-sm text-white/65">Registered address: {company.address}</p>
          <div className="overflow-hidden rounded-xl border border-gold/40 bg-white shadow-2xl">
            <img src="/iec-certificate-1.jpg" alt="IEC certificate" loading="lazy" className="w-full block" />
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <a className="btn-gold" href="/iec-certificate.pdf" target="_blank" rel="noreferrer">Download PDF</a>
          <a className="rounded-full border border-gold/45 bg-white/10 px-5 py-2.5 font-semibold text-gold-soft hover:bg-gold/15" href="https://dgft.gov.in" target="_blank" rel="noreferrer">
            Verify on DGFT
          </a>
        </div>
        <p className="mt-6 max-w-2xl text-sm text-white/55">
          Authenticity can be checked on dgft.gov.in or by scanning the QR code on the certificate.
        </p>
      </section>
    </>
  );
}
