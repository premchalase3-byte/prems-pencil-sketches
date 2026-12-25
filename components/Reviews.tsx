import FadeIn from "./FadeIn";

const reviews = [
  {
    name: "Vikas.J",
    city: "Pune",
    review:
      "The sketch was absolutely amazing. Every detail was captured perfectly and it made a wonderful gift.",
  },
  {
    name: "Rani & Sai",
    city: "Amsterdam",
    review:
      "I was genuinely impressed by the quality. The artwork looked even better than the photograph.",
  },
  {
    name: "Shreyas.K",
    city: "California",
    review:
      "Smooth communication, fast delivery, and an incredible final sketch. Highly recommended.",
  },
  {
    name: "Shrinivas.S",
    city: "Jamakhandi, Karnataka",
    review:
      "The sketch exceeded my expectations. It was beautifully detailed and became one of the most memorable gifts I have ever given.",
  },
  {
    name: "Shrushti",
    city: "Hubli, Karnataka",
    review:
      "Excellent craftsmanship and attention to detail. The portrait looked incredibly realistic and was delivered safely on time.",
  },
  {
    name: "Brahmi.K",
    city: "Jamakhandi, Karnataka",
    review:
      "I gifted the portrait to my teacher and the reaction was priceless. Amazing work and excellent attention to detail.",
  },
];

export default function Reviews() {
  return (
    <FadeIn>
      <section id="reviews" className="bg-cream px-5 py-16 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center sm:mb-20">
            <p className="text-xs uppercase tracking-[0.3em] text-gold sm:text-sm">
              Testimonials
            </p>

            <h2 className="font-display mt-3 text-2xl sm:mt-4 sm:text-4xl md:text-6xl">
              What Clients Say
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm text-muted sm:mt-6 sm:text-base">
              Every sketch carries a story. Here is what some of our clients had to say.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 md:gap-8">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-lg sm:rounded-3xl sm:p-8"
              >
                <div className="mb-3 text-lg text-gold sm:mb-4 sm:text-xl">
                  ★★★★★
                </div>

                <p className="mb-5 text-sm leading-relaxed text-muted sm:mb-6 sm:text-base">
                  &ldquo;{review.review}&rdquo;
                </p>

                <div>
                  <h4 className="text-sm font-semibold sm:text-base">
                    {review.name}
                  </h4>
                  <p className="text-xs text-subtle sm:text-sm">
                    {review.city}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
