"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import SiteHeader from "../components/SiteHeader";
import { apiRequest, AuthUser, dashboardPath } from "../lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    const form = new FormData(event.currentTarget);
    try {
      const { user } = await apiRequest<{ user: AuthUser }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: String(form.get("email") ?? "").trim(),
          password: String(form.get("password") ?? ""),
        }),
      });
      router.push(dashboardPath(user));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to log in. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="auth-page account-entry">
        <form className="auth-card" onSubmit={handleSubmit}>
          <span className="section-kicker">WELCOME BACK</span>
          <h1>Log in to SunCom</h1>
          <label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label>
          <label>Password<input name="password" type="password" required minLength={12} placeholder="Enter your password" /></label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <div className="auth-options"><label><input type="checkbox" /> Remember me</label><Link href="#">Forgot password?</Link></div>
          <button className="primary-button" type="submit" disabled={isSubmitting}>{isSubmitting ? "Logging in..." : "Log in"}</button>
          <p>New to SunCom? <Link href="/register">Create an account</Link></p>
        </form>
      </main>
    </div>
  );
}
