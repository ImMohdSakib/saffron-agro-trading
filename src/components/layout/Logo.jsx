import { Link } from 'react-router-dom';

export default function Logo({ large }) {
  return (
    <Link to="/" className="inline-block shrink-0">
      <img src="/logo.png" alt="Saffron Agro Trading Co" className={`logo-img w-auto ${large ? 'h-20' : 'h-12 md:h-14'}`} />
    </Link>
  );
}
