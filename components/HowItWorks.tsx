import FadeIn from "./FadeIn";

const steps = [
  {
    number: "01",
    title: "Send Your Photo",
    description: "Share your favorite photo through WhatsApp.",
  },
  {
    number: "02",
    title: "Sketch Creation",
    description:
      "Your portrait is carefully hand-drawn with premium detailing.",
  },
  {
    number: "03",
    title: "Delivered Across India",
    description: "Receive your finished artwork safely at your doorstep.",
  },
];

export default function HowItWorks() {
  return (
    <FadeIn>
      <section id="process" className="bg-cream px-5 py-16 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center sm:mb-20">
            <p className="text-xs uppercase tracking-[0.3em] text-gold sm:text-sm">
              Process
            </p>

            <h2 className="font-display mt-3 text-2xl sm:mt-4 sm:text-4xl md:text-6xl">
              How It Works
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm text-muted sm:mt-6 sm:text-base">
              Getting your custom pencil portrait is simple and hassle-free.
            </p>
          </div>

          <div className="grid gap-5 sm:gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-lg sm:p-10 sm:rounded-3xl"
              >
                <div className="text-3xl font-bold text-gold sm:text-5xl sm:mb-6 mb-4">
                  {step.number}
                </div>

                <h3 className="mb-3 text-xl font-semibold sm:text-2xl sm:mb-4">
                  {step.title}
                </h3>

                <p className="text-sm text-muted sm:text-base">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
