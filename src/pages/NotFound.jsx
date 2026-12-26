import { Link } from 'react-router-dom';
import Hero from '../components/ui/Hero';

export default function NotFound() {
  return (
    <Hero title="Page not found" text="Check the address or return home.">
      <Link className="btn-gold mt-6 inline-flex" to="/">Go to home</Link>
    </Hero>
  );
}
