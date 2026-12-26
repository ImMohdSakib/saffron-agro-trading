import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

const productLinks = [
  ['/products', 'All varieties'],
  ['/bags', 'Bags & packaging'],
  ['/videos', 'Videos'],
];
const companyLinks = [
  ['/about', 'About us'],
  ['/quality', 'Quality'],
  ['/sourcing', 'Supply process'],
  ['/certificate', 'IEC Certificate'],
  ['/partnerships', 'Partnerships'],
];
const tradeLinks = [
  ['/export', 'Global export'],
  ['/packaging', 'Packaging solutions'],
  ['/contact', 'Request a quote'],
];

function Dropdown({ label, links, open, onOpen, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener('pointerdown', onDoc);
    return () => document.removeEventListener('pointerdown', onDoc);
  }, [open, onClose]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => onOpen()}
      onMouseLeave={() => onClose()}
    >
      <button
        type="button"
        className="inline-flex items-center gap-1 font-semibold hover:text-gold transition-colors"
        aria-expanded={open}
        onClick={() => (open ? onClose() : onOpen())}
      >
        {label}
        <span className="text-[0.65em] opacity-70">▾</span>
      </button>
      <div
        className={`absolute left-0 top-full z-30 min-w-[13rem] pt-2 ${
          open ? 'block' : 'hidden'
        }`}
      >
        <div className="flex flex-col gap-0.5 rounded-xl border border-white/15 bg-[#0d2b22]/95 p-2 shadow-2xl backdrop-blur-xl">
          {links.map(([to, l]) => (
            <Link
              key={to}
              to={to}
              onClick={onClose}
              className="rounded-lg px-3 py-2 text-sm text-white/85 hover:bg-gold/15 hover:text-gold transition-colors"
            >
              {l}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [drop, setDrop] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setDrop(null);
  }, [pathname]);

  const visible = scrolled || menuOpen || !isHome;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-20 px-3 pt-3 pb-2 md:px-5 md:pt-4 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
        <Logo />
        <div className={`glass-nav ml-auto flex flex-wrap items-center justify-end gap-3 px-3 py-2 lg:px-5 ${menuOpen ? 'w-full lg:w-auto' : ''}`}>

        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-xl border border-white/20 bg-white/10 lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="flex flex-col gap-[5px]">
            <span className={`block h-0.5 w-4 bg-gold-soft transition ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
            <span className={`block h-0.5 w-4 bg-gold-soft transition ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-4 bg-gold-soft transition ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
          </span>
        </button>

        <nav
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } w-full flex-col gap-4 font-semibold lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-5 lg:text-sm`}
        >
          <Link to="/" className="hover:text-gold transition-colors" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          <Dropdown
            label="Products"
            links={productLinks}
            open={drop === 'products'}
            onOpen={() => setDrop('products')}
            onClose={() => setDrop(null)}
          />
          <Dropdown
            label="Company"
            links={companyLinks}
            open={drop === 'company'}
            onOpen={() => setDrop('company')}
            onClose={() => setDrop(null)}
          />
          <Dropdown
            label="Trade"
            links={tradeLinks}
            open={drop === 'trade'}
            onOpen={() => setDrop('trade')}
            onClose={() => setDrop(null)}
          />

          <Link to="/certificate" className="hover:text-gold transition-colors" onClick={() => setMenuOpen(false)}>
            IEC
          </Link>
          <Link to="/contact" className="btn-gold !py-2 !px-4 text-sm" onClick={() => setMenuOpen(false)}>
            Request a quote
          </Link>
        </nav>
        </div>
      </div>
    </header>
  );
}
