import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin Login | PREM'S Pencil Sketches",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin/dashboard");

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 block text-center">
          <span className="font-display block text-3xl font-semibold tracking-tight">
            PREM&apos;S
          </span>
          <span className="mt-1 block text-[10px] tracking-[0.28em] text-subtle">
            PENCIL SKETCHES
          </span>
        </Link>

        <section className="rounded-3xl border border-border bg-white p-7 shadow-[0_18px_60px_rgba(50,40,25,0.07)] sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-muted">
            Private workspace
          </p>
          <h1 className="font-display mt-3 text-2xl font-semibold text-charcoal">
            Studio admin
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            Sign in to create orders and manage artwork progress.
          </p>
          <AdminLoginForm />
        </section>

        <p className="mt-6 text-center text-xs text-subtle">
          <Link href="/" className="transition hover:text-gold-text">
            Return to the public website
          </Link>
        </p>
      </div>
    </main>
  );
}
