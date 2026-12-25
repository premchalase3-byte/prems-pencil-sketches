"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import FadeIn from "./FadeIn";

const faqs = [
  {
    question: "How long does it take to complete a sketch?",
    answer:
      "Most sketches are completed within 3\u20137 days depending on the size and level of detail.",
  },
  {
    question: "Do you deliver across India?",
    answer:
      "Yes, we deliver custom pencil sketches safely across India.",
  },
  {
    question: "Can I request changes?",
    answer:
      "Yes. A preview can be shared before final delivery, and minor revisions can be requested.",
  },
  {
    question: "Do you draw pets?",
    answer:
      "Absolutely. Pet portraits are one of our most popular requests.",
  },
  {
    question: "Do you offer framing?",
    answer:
      "Framing options can be discussed while placing your order.",
  },
  {
    question: "How do I place an order?",
    answer:
      "Simply click the WhatsApp button and send your photo along with your requirements.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <FadeIn>
      <section id="faq" className="bg-cream px-5 py-16 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center sm:mb-20">
            <p className="text-xs uppercase tracking-[0.3em] text-gold sm:text-sm">
              FAQ
            </p>

            <h2 className="font-display mt-3 text-2xl sm:mt-4 sm:text-4xl md:text-5xl">
              Frequently Asked Questions
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm text-muted sm:mt-6 sm:text-base">
              Everything you need to know before ordering your portrait.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl bg-white shadow-sm sm:rounded-3xl"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-7"
                    aria-expanded={isOpen}
                  >
                    <h3 className="text-sm font-semibold sm:text-base">
                      {faq.question}
                    </h3>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-subtle transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-7 sm:pb-7">
                      <p className="text-sm leading-relaxed text-muted sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
