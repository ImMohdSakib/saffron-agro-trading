import { img } from '../../data/images';

export default function Hero({ title, text, children, src }) {
  return (
    <section
      className="relative border-b border-gold/30 bg-deep bg-cover bg-center text-ivory"
      style={{
        backgroundImage: `linear-gradient(rgb(7 26 20 / 0.72), rgb(7 26 20 / 0.55)), url("${src || img.farm}")`,
      }}
    >
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-28">
        <h1 className="max-w-3xl text-4xl md:text-6xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-white/70">{text}</p>}
        {children}
      </div>
    </section>
  );
}
