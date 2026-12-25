"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const sectionLinks = [
  { href: "#portfolio", label: "Portfolio" },
  { href: "#process", label: "Process" },
  { href: "#pricing", label: "Pricing" },
  { href: "#reviews", label: "Reviews" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 bg-cream/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:py-5 md:px-6">
        <Link href="/" className="shrink-0">
          <h2 className="font-display text-xl font-semibold">
            PREM&apos;S
          </h2>
          <p className="text-[10px] tracking-wider text-subtle">
            PENCIL SKETCHES
          </p>
        </Link>

        <div className="hidden items-center gap-6 text-sm md:flex">
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/learn"
            className="inline-flex rounded-full border border-gold px-2.5 py-1.5 text-[11px] font-medium text-gold-text transition hover:bg-gold-light sm:px-4 sm:py-2 sm:text-sm"
          >
            <span className="sm:hidden">Learn</span>
            <span className="hidden sm:inline">Learning Studio</span>
          </Link>

          <Link
            href="/track"
            className="inline-flex rounded-full border border-gold px-2.5 py-1.5 text-[11px] font-medium text-gold-text transition hover:bg-gold-light sm:px-4 sm:py-2 sm:text-sm"
          >
            <span className="sm:hidden">Track</span>
            <span className="hidden sm:inline">Track Order</span>
          </Link>

          <a
            href="https://wa.me/917760973219"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-gold px-4 py-2.5 text-sm text-white transition hover:bg-gold-hover sm:inline-flex"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-charcoal transition hover:bg-gold-light sm:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-cream px-4 pb-5 pt-3 sm:hidden">
          <div className="space-y-1">
            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm text-charcoal transition hover:bg-gold-light hover:text-gold-text"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-3 border-t border-border pt-3 space-y-2">
            <Link
              href="/learn"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gold-text transition hover:bg-gold-light"
            >
              Learning Studio
            </Link>
            <Link
              href="/track"
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gold-text transition hover:bg-gold-light"
            >
              Track Order
            </Link>
            <a
              href="https://wa.me/917760973219"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="block rounded-full bg-gold px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-gold-hover"
            >
              Contact Us on WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
