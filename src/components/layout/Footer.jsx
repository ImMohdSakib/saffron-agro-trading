import { Link } from 'react-router-dom';
import Logo from './Logo';
import { company } from '../../data/company';

export default function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-gradient-to-b from-[#071a14]/90 to-[#050f0c]">
      <div className="mx-auto max-w-6xl px-5 pt-12 pb-5">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo large />
            <p className="mt-3 text-sm text-white/60 leading-relaxed">
              Rice trading & wholesale supply. IEC-registered exporter from Saharanpur, Uttar Pradesh.
            </p>
            <p className="mt-3 text-sm">
              <span className="text-gold">IEC</span>{' '}
              <span className="font-semibold text-gold-soft">{company.iec}</span>
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">Rice varieties</h4>
            <div className="flex flex-col gap-1 text-sm text-white/70">
              <Link to="/products" className="hover:text-gold-soft">All products</Link>
              <Link to="/products" className="hover:text-gold-soft">1121 / 1509 / 1401 Basmati</Link>
              <Link to="/products" className="hover:text-gold-soft">PR 14 White & Golden Sella</Link>
              <Link to="/bags" className="hover:text-gold-soft">Bags & packaging</Link>
            </div>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">Company</h4>
            <div className="flex flex-col gap-1 text-sm text-white/70">
              <Link to="/about" className="hover:text-gold-soft">About us</Link>
              <Link to="/quality" className="hover:text-gold-soft">Quality</Link>
              <Link to="/certificate" className="hover:text-gold-soft">IEC Certificate</Link>
              <Link to="/export" className="hover:text-gold-soft">Global export</Link>
              <Link to="/videos" className="hover:text-gold-soft">Videos</Link>
            </div>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">Contact</h4>
            <div className="flex flex-col gap-1 text-sm text-white/70">
              <Link to="/contact" className="hover:text-gold-soft">Request a quote</Link>
              <p className="mt-2 leading-relaxed text-white/55">{company.address}</p>
              <p className="mt-1">{company.email}</p>
              <p>
                {company.phone} <span className="text-white/35">(demo)</span>
              </p>
              <a
                className="text-gold-soft hover:underline"
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp +91 97587 34337
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 pr-32 xl:pr-0 text-sm text-white/45">
          <p>© {new Date().getFullYear()} Saffron Agro Trading Co. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/privacy" className="hover:text-gold">Privacy</Link>
            <Link to="/terms" className="hover:text-gold">Terms</Link>
            <Link to="/certificate" className="hover:text-gold">IEC {company.iec}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
