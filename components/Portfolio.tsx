"use client";

import FadeIn from "./FadeIn";
import { useState } from "react";
import { X } from "lucide-react";

const sketches = [
  { image: "/portfolio/sketch1.jpg.jpeg" },
  { image: "/portfolio/sketch9.png" },
  { image: "/portfolio/sketch2.jpg.jpeg" },
  { image: "/portfolio/sketch10.png" },
  { image: "/portfolio/sketch3.jpg.png" },
  { image: "/portfolio/sketch4.jpg.png" },
  { image: "/portfolio/sketch5.jpg.png" },
  { image: "/portfolio/sketch6.jpg.png" },
  { image: "/portfolio/sketch7.jpg.png" },
  { image: "/portfolio/sketch8.jpg.jpeg" },
];

export default function Portfolio() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <FadeIn>
      <section id="portfolio" className="mx-auto max-w-7xl px-5 py-16 sm:py-28">
        <div className="mb-10 text-center sm:mb-16">
          <p className="text-xs uppercase tracking-[0.3em] text-gold sm:text-sm">
            Portfolio
          </p>

          <h2 className="font-display mt-3 text-2xl sm:mt-4 sm:text-4xl md:text-6xl">
            Featured Sketches
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted sm:mt-6 sm:text-base">
            Every portrait is hand-drawn with attention to detail,
            emotion, and realism.
          </p>
        </div>

        <div className="columns-1 gap-5 sm:columns-2 sm:gap-6 lg:columns-3">
          {sketches.map((item, index) => (
            <div
              key={item.image}
              onClick={() => setSelectedImage(item.image)}
              className="mb-5 cursor-pointer break-inside-avoid overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-500 hover:shadow-xl sm:mb-6 sm:rounded-3xl"
            >
              <img
                src={item.image}
                alt={`Custom handmade pencil sketch portrait by Prem ${index + 1}`}
                loading="lazy"
                className="h-auto w-full transition-transform duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center sm:mt-16">
          <a
            href="https://wa.me/917760973219"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-white transition hover:bg-gold-hover sm:px-8 sm:py-4"
          >
            Get Your Portrait
          </a>
        </div>

        {selectedImage && (
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              aria-label="Close image preview"
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 sm:right-8 sm:top-6"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X className="h-6 w-6" />
            </button>

            <img
              src={selectedImage}
              alt="Full-size pencil sketch preview"
              className="max-h-[85vh] max-w-[92vw] rounded-xl object-contain shadow-2xl sm:max-h-[90vh] sm:max-w-[95vw]"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </section>
    </FadeIn>
  );
}
