"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserPlus, LoaderCircle, ArrowRight } from "lucide-react";

export default function LearnerRegisterForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/learner/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password, confirmPassword }),
      });
      const result = await response.json();

      if (!response.ok) {
        setError(result.error ?? "Unable to create your account.");
        return;
      }

      router.replace("/learn/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <div>
        <label
          htmlFor="register-name"
          className="mb-2 block text-sm font-medium text-[#444]"
        >
          Full name
        </label>
        <input
          id="register-name"
          name="fullName"
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          minLength={2}
          maxLength={100}
          className="w-full rounded-xl border border-[#e5ded3] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C8A165] focus:ring-2 focus:ring-[#C8A165]/15"
          placeholder="Your full name"
        />
      </div>

      <div>
        <label
          htmlFor="register-email"
          className="mb-2 block text-sm font-medium text-[#444]"
        >
          Email address
        </label>
        <input
          id="register-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          maxLength={254}
          className="w-full rounded-xl border border-[#e5ded3] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C8A165] focus:ring-2 focus:ring-[#C8A165]/15"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label
          htmlFor="register-password"
          className="mb-2 block text-sm font-medium text-[#444]"
        >
          Password
        </label>
        <input
          id="register-password"
          name="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          maxLength={72}
          className="w-full rounded-xl border border-[#e5ded3] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C8A165] focus:ring-2 focus:ring-[#C8A165]/15"
          placeholder="At least 8 characters"
        />
      </div>

      <div>
        <label
          htmlFor="register-confirm"
          className="mb-2 block text-sm font-medium text-[#444]"
        >
          Confirm password
        </label>
        <input
          id="register-confirm"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          minLength={8}
          maxLength={72}
          className="w-full rounded-xl border border-[#e5ded3] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#C8A165] focus:ring-2 focus:ring-[#C8A165]/15"
          placeholder="Re-enter your password"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#222222] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#3a332b] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? (
          <LoaderCircle className="h-4 w-4 animate-spin" />
        ) : (
          <UserPlus className="h-4 w-4" />
        )}
        {loading ? "Creating account..." : "Create account"}
        {!loading && <ArrowRight className="h-4 w-4" />}
      </button>

      <p className="text-center text-sm text-[#77716a]">
        Already have an account?{" "}
        <Link
          href="/learn/login"
          className="font-medium text-[#98713d] transition hover:underline"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
