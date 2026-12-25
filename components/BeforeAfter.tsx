"use client";

import FadeIn from "./FadeIn";
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from "react-compare-slider";

export default function BeforeAfter() {
  return (
    <FadeIn>
      <section id="before-after" className="bg-cream-dark px-5 py-16 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center sm:mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-gold sm:text-sm">
              Transformation
            </p>

            <h2 className="font-display mt-3 text-2xl sm:mt-4 sm:text-4xl md:text-6xl">
              Photo To Pencil Sketch
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm text-muted sm:mt-6 sm:text-base">
              Drag the slider to compare the original photograph
              with the final handmade pencil artwork.
            </p>
          </div>

          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl shadow-xl sm:rounded-3xl">
            <ReactCompareSlider
              itemOne={
                <ReactCompareSliderImage
                  src="/before-after/photo.jpg.jpeg"
                  alt="Original Photo"
                />
              }
              itemTwo={
                <ReactCompareSliderImage
                  src="/before-after/sketch.jpg.jpeg"
                  alt="Pencil Sketch"
                />
              }
            />
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
