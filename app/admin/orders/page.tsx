
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth";
import OrdersList from "@/components/admin/OrdersList";

export const metadata: Metadata = {
  title: "Order Management | PREM'S Pencil Sketches",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const session = await getAdminSession();

  if (!session) redirect("/admin/login");

  return (
    <main className="min-h-screen bg-cream px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border-dark pb-6">
          <Link href="/admin/dashboard">
            <span className="block text-2xl font-semibold">PREM&apos;S</span>
            <span className="text-[10px] tracking-[0.25em] text-subtle">
              STUDIO ADMIN
            </span>
          </Link>

          <Link
            href="/admin/orders/new"
            className="rounded-xl bg-charcoal-soft px-5 py-3 text-sm font-semibold text-white hover:bg-charcoal-hover"
          >
            + Create New Order
          </Link>
        </header>

        <div className="py-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-muted">
            Studio workspace
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-charcoal-soft">
            Order Management
          </h1>
          <p className="mt-2 text-sm text-muted">
            View customer orders and manage artwork production progress.
          </p>
        </div>

        <OrdersList />
      </div>
    </main>
  );
}
