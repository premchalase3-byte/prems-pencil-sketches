export default function Hero() {
  return (
    <section className="flex min-h-[85vh] flex-col items-center justify-center px-5 pt-24 text-center sm:min-h-screen sm:pt-32">
      <p className="text-xs tracking-[0.3em] uppercase text-gold sm:text-sm">
        PREM&apos;S PENCIL SKETCHES
      </p>

      <h1 className="font-display mt-5 text-3xl leading-tight sm:mt-6 sm:text-5xl md:text-7xl">
        Turning Photos
        <br />
        Into Timeless Art
      </h1>

      <p className="mt-5 max-w-2xl text-base text-muted sm:mt-6 sm:text-lg">
        Custom hand-drawn pencil portraits crafted with precision and
        delivered across India.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
        <a
          href="https://wa.me/917760973219"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-white transition hover:bg-gold-hover sm:px-8 sm:py-4"
        >
          Order Your Sketch
        </a>

        <a
          href="#portfolio"
          className="rounded-full border border-charcoal px-7 py-3.5 text-sm font-medium transition hover:bg-charcoal hover:text-white sm:px-8 sm:py-4"
        >
          View Gallery
        </a>
      </div>
    </section>
  );
}
