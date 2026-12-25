import FadeIn from "./FadeIn";

const plans = [
  {
    size: "A4",
    price: "₹1099",
    features: [
      "Handmade Pencil Sketch",
      "Premium Quality Paper",
      "Perfect For Personal Portraits",
      "Delivered Across India",
      "With frame",
    ],
  },
  {
    size: "A3",
    price: "₹1899",
    featured: true,
    features: [
      "Most Popular Choice",
      "Larger Premium Artwork",
      "Highly Detailed Shading",
      "Perfect For Gifts & Framing",
      "Delivered Across India",
      "With frame",
    ],
  },
];

export default function Pricing() {
  return (
    <FadeIn>
      <section id="pricing" className="bg-cream-dark px-5 py-16 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 text-center sm:mb-20">
            <p className="text-xs uppercase tracking-[0.3em] text-gold sm:text-sm">
              Pricing
            </p>

            <h2 className="font-display mt-3 text-2xl sm:mt-4 sm:text-4xl md:text-6xl">
              Choose Your Portrait Size
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm text-muted sm:mt-6 sm:text-base">
              Premium handmade Charcoal pencil sketches crafted with care and
              delivered across India.
            </p>
          </div>

          <div className="grid gap-5 sm:gap-8 md:grid-cols-2">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-xl sm:rounded-3xl sm:p-10 ${
                  plan.featured
                    ? "border-2 border-gold md:scale-105"
                    : ""
                }`}
              >
                {plan.featured && (
                  <div className="mb-4 inline-block rounded-full bg-gold px-4 py-1.5 text-xs font-medium text-white sm:mb-6 sm:text-sm sm:py-2">
                    Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-semibold sm:text-3xl">
                  {plan.size}
                </h3>

                <div className="mb-6 mt-1 text-3xl font-bold sm:mb-8 sm:text-5xl">
                  {plan.price}
                </div>

                <ul className="mb-8 space-y-3 sm:mb-10 sm:space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="text-sm text-muted sm:text-base">
                      ✓ {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="https://wa.me/917760973219"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-full bg-gold py-3.5 text-center text-sm font-medium text-white transition hover:bg-gold-hover sm:py-4"
                >
                  Order Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
