import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Loader from './Loader';
import { img } from '../../data/images';
import { company } from '../../data/company';

export default function SiteLayout() {
  const [loading, setLoading] = useState(true);
  const { pathname } = useLocation();

  // Splash stays until the page and its main image have loaded.
  useEffect(() => {
    let alive = true;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const page = new Promise((r) =>
      document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true })
    );
    const hero = new Promise((r) => {
      if (window.location.pathname !== '/') return r();
      const i = new Image();
      i.onload = i.onerror = r;
      i.src = img.hero;
    });
    // At least 1.2s so it does not flash; at most 12s so a stuck request cannot trap the visitor.
    Promise.all([Promise.race([Promise.all([page, hero, document.fonts.ready]), wait(12000)]), wait(1200)])
      .then(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      <Loader show={loading} />
      <div key={pathname} className="route-bar" aria-hidden="true" />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      {company.whatsapp && (
        <a
          className="btn-gold fixed bottom-4 right-4 z-50 shadow-xl"
          target="_blank"
          rel="noreferrer"
          href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
            'Hello SAFFRON AGRO TRADING CO, I am interested in your rice products and would like to discuss business requirements.'
          )}`}
        >
          WhatsApp
        </a>
      )}
    </>
  );
}
