import FadeIn from "./FadeIn";

export default function About() {
  return (
    <FadeIn>
      <section id="about" className="bg-cream-dark px-5 py-16 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 sm:gap-16 md:grid-cols-2">
            <div>
              <img
                src="/prem.jpeg"
                alt="Prem"
                className="w-full rounded-2xl shadow-lg sm:rounded-3xl"
              />
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold sm:text-sm">
                Meet The Artist
              </p>

              <h2 className="font-display mt-3 text-2xl sm:mt-4 sm:text-4xl md:text-6xl">
                Hi, I&apos;m Prem
              </h2>

              <div className="mt-5 space-y-5 text-sm leading-relaxed text-muted sm:mt-8 sm:space-y-6 sm:text-base">
                <p>
                  I am a passionate pencil sketch artist who loves transforming
                  meaningful photographs into timeless handmade artwork.
                </p>

                <p>
                  Every portrait is carefully hand-drawn with attention to detail,
                  emotion, and realism. My goal is to create artwork that people
                  can cherish for years and proudly display in their homes.
                </p>

                <p>
                  Whether it&apos;s a gift for a loved one, a wedding memory,
                  a family portrait, or a pet sketch, every artwork is created
                  with dedication and care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
