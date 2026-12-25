"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  GraduationCap,
  Grid3X3,
  Calculator,
  Palette,
  BarChart3,
  Menu,
  X,
} from "lucide-react";
import LearnerLogoutButton from "./LearnerLogoutButton";

const authenticatedLinks = [
  { href: "/learn/dashboard", label: "Dashboard", icon: GraduationCap },
  { href: "/learn/tutorials", label: "Tutorials", icon: BookOpen },
  { href: "/learn/grid-studio", label: "Grid Studio", icon: Grid3X3 },
  { href: "/learn/grid-calculator", label: "Calculator", icon: Calculator },
  { href: "/learn/techniques", label: "Techniques", icon: Palette },
  { href: "/learn/progress", label: "Progress", icon: BarChart3 },
];

export default function LearnerNavbar({
  learnerName,
}: {
  learnerName: string | null;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAuthenticated = !!learnerName;

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-cream/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 md:px-6 md:py-4">
        <Link href="/learn" className="shrink-0">
          <span className="font-display text-base font-semibold sm:text-lg">
            Learning Studio
          </span>
          <span className="ml-2 hidden text-[10px] tracking-[0.2em] text-subtle sm:inline">
            PREM&apos;S PENCIL SKETCHES
          </span>
        </Link>

        {isAuthenticated && (
          <div className="hidden items-center gap-0.5 md:flex">
            {authenticatedLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm transition lg:px-3 ${
                    isActive
                      ? "bg-gold-light font-medium text-gold-text"
                      : "text-muted hover:bg-gold-light/60 hover:text-gold-text"
                  }`}
                >
                  <link.icon className="h-4 w-4" />
                  <span className="hidden lg:inline">{link.label}</span>
                </Link>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-2 sm:gap-3">
          {isAuthenticated ? (
            <>
              <span className="hidden text-sm text-muted lg:inline">
                {learnerName}
              </span>
              <LearnerLogoutButton />
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="rounded-lg p-2 text-muted transition hover:bg-gold-light md:hidden"
                aria-label="Toggle navigation"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/learn/login"
                className="rounded-full border border-gold px-3 py-1.5 text-sm font-medium text-gold-text transition hover:bg-gold-light sm:px-4 sm:py-2"
              >
                Sign in
              </Link>
              <Link
                href="/learn/register"
                className="hidden rounded-full bg-gold px-4 py-2 text-sm font-medium text-white transition hover:bg-gold-hover sm:inline-flex"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>

      {isAuthenticated && mobileOpen && (
        <div className="border-t border-border bg-cream px-4 pb-4 pt-2 md:hidden">
          {authenticatedLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition ${
                  isActive
                    ? "bg-gold-light font-medium text-gold-text"
                    : "text-muted hover:bg-gold-light/60"
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
