export default function CTA() {
  return (
    <section className="bg-charcoal px-5 py-20 text-white sm:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold sm:text-sm">
          Ready To Order?
        </p>

        <h2 className="font-display mt-5 text-2xl sm:mt-6 sm:text-4xl md:text-6xl">
          Turn Your Favorite
          <br />
          Photo Into Art
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm text-gray-300 sm:mt-6 sm:text-base">
          Handmade pencil portraits crafted with care and delivered
          across India.
        </p>

        <a
          href="https://wa.me/917760973219"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full bg-gold px-8 py-4 text-sm font-medium text-white transition hover:bg-gold-hover sm:mt-10 sm:px-10 sm:py-5 sm:text-lg"
        >
          Order On WhatsApp
        </a>

        <div className="mt-8 flex flex-col justify-center gap-4 text-sm text-gray-400 sm:mt-12 sm:flex-row sm:gap-8">
          <span>✓ Handmade Artwork</span>
          <span>✓ Delivered Across India</span>
          <span>✓ Premium Quality</span>
        </div>
      </div>
    </section>
  );
}
