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
  { href: "/learn/grid-calculator", label: "Grid Calculator", icon: Calculator },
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
    <nav className="sticky top-0 z-50 border-b border-[#e9e1d6] bg-[#F8F5F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <div className="flex items-center gap-4">
          <Link href="/learn" className="shrink-0">
            <span
              className="text-lg font-semibold"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Learning Studio
            </span>
            <span className="ml-2 text-[10px] tracking-[0.2em] text-[#8b8175]">
              PREM&apos;S PENCIL SKETCHES
            </span>
          </Link>
        </div>

        {isAuthenticated && (
          <div className="hidden items-center gap-1 lg:flex">
            {authenticatedLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition ${
                    isActive
                      ? "bg-[#f1e8d9] font-medium text-[#98713d]"
                      : "text-[#625b52] hover:bg-[#f1e8d9]/60 hover:text-[#98713d]"
                  }`}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="hidden text-sm text-[#77716a] sm:inline">
                {learnerName}
              </span>
              <LearnerLogoutButton />
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="rounded-lg p-2 text-[#625b52] transition hover:bg-[#f1e8d9] lg:hidden"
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
                className="rounded-full border border-[#C8A165] px-4 py-2 text-sm font-medium text-[#98713d] transition hover:bg-[#f1e8d9]"
              >
                Sign in
              </Link>
              <Link
                href="/learn/register"
                className="hidden rounded-full bg-[#C8A165] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#b8914f] sm:inline-flex"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>

      {isAuthenticated && mobileOpen && (
        <div className="border-t border-[#e9e1d6] bg-[#F8F5F0] px-4 pb-4 pt-2 lg:hidden">
          {authenticatedLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition ${
                  isActive
                    ? "bg-[#f1e8d9] font-medium text-[#98713d]"
                    : "text-[#625b52] hover:bg-[#f1e8d9]/60"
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
