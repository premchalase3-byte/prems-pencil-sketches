import FadeIn from "./FadeIn";

const stats = [
  { value: "100+", label: "Portraits Created" },
  { value: "4.9★", label: "Customer Rating" },
  { value: "2", label: "International Orders" },
  { value: "6+", label: "Cities Served" },
  { value: "100%", label: "Handmade Artwork" },
];

export default function Stats() {
  return (
    <FadeIn>
      <section className="bg-cream-dark py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid grid-cols-2 gap-6 text-center sm:grid-cols-3 md:grid-cols-5 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <h3 className="text-2xl font-bold sm:text-4xl">{stat.value}</h3>
                <p className="mt-1.5 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
