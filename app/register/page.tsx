"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import SiteHeader from "../components/SiteHeader";
import { apiRequest, AuthUser, dashboardPath } from "../lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [accountType, setAccountType] = useState<"HOMEOWNER" | "INSTALLATION_COMPANY">("HOMEOWNER");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const phone = String(form.get("phone") ?? "").trim();
    const companyName = String(form.get("companyName") ?? "").trim();
    const registrationNumber = String(form.get("registrationNumber") ?? "").trim();
    const password = String(form.get("password") ?? "");

    try {
      const { user } = await apiRequest<{ user: AuthUser }>("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name,
          email,
          phone,
          accountType,
          password,
          ...(accountType === "INSTALLATION_COMPANY"
            ? { companyName, registrationNumber: registrationNumber || undefined }
            : {}),
        }),
      });
      router.push(dashboardPath(user));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to create your account. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="auth-page account-entry">
        <form className="auth-card register-card" onSubmit={handleSubmit}>
          <span className="section-kicker">JOIN SUNCOM</span>
          <h1>Create an account</h1>
          <div className="auth-grid">
            <label>Full name<input name="name" type="text" required placeholder="James Onuoha" /></label>
            <label>Phone number<input name="phone" type="tel" required placeholder="+234" /></label>
          </div>
          <label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label>
          <label>Account type
            <select value={accountType} onChange={(event) => setAccountType(event.target.value as typeof accountType)}>
              <option value="HOMEOWNER">Homeowner</option>
              <option value="INSTALLATION_COMPANY">Installation company</option>
            </select>
          </label>
          {accountType === "INSTALLATION_COMPANY" && (
            <>
              <label>Company name<input name="companyName" type="text" required minLength={2} placeholder="Registered company name" /></label>
              <label>Company registration number <span className="optional-label">Optional</span><input name="registrationNumber" type="text" placeholder="CAC registration number" /></label>
            </>
          )}
          <label>Password<input name="password" type="password" required minLength={12} placeholder="At least 12 characters" /></label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="primary-button" type="submit" disabled={isSubmitting}>{isSubmitting ? "Creating account..." : "Create account"}</button>
          <p>Already have an account? <Link href="/login">Log in</Link></p>
        </form>
      </main>
    </div>
  );
}
