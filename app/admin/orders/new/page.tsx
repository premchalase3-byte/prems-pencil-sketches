
import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth";
import CreateOrderForm from "@/components/admin/CreateOrderForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Create Order | PREM'S Pencil Sketches",
  robots: { index: false, follow: false },
};

export default async function NewOrderPage() {
  const session = await getAdminSession();

  if (!session) redirect("/admin/login");

  return (
    <main className="min-h-screen bg-cream px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <header className="flex items-center justify-between border-b border-border-dark pb-6">
          <Link href="/admin/dashboard">
            <span className="block text-2xl font-semibold">
              PREM&apos;S
            </span>
            <span className="text-[10px] tracking-[0.25em] text-subtle">
              STUDIO ADMIN
            </span>
          </Link>

          <Link
            href="/admin/dashboard"
            className="text-sm text-gold-text hover:underline"
          >
            ← Dashboard
          </Link>
        </header>

        <section className="py-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-muted">
            Order management
          </p>

          <h1
            className="font-display mt-2 text-3xl font-semibold text-charcoal-soft"
          >
            Create a new order
          </h1>

          <p className="mt-2 text-sm text-muted">
            Add customer and artwork details to register a new sketch order.
          </p>
        </section>

        <CreateOrderForm />
      </div>
    </main>
  );
}
