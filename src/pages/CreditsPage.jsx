import { credits } from '../data/images';

export default function CreditsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="mb-5 text-4xl">Photo credits</h1>
      <p className="mb-4 text-white/65">Wikimedia Commons. Each link shows the author and licence.</p>
      {credits.map(([n, u]) => (
        <a key={u} className="block text-gold-soft underline" href={u}>{n}</a>
      ))}
    </div>
  );
}
