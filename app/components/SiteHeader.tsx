"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError, apiRequest, AuthUser, dashboardPath, getCurrentUser } from "../lib/api";

export default function SiteHeader() {
  const router = useRouter();
  const [session, setSession] = useState<AuthUser | null>(null);
  const [apiUnavailable, setApiUnavailable] = useState(false);

  useEffect(() => {
    let active = true;
    window.localStorage.removeItem("suncom_accounts");
    getCurrentUser()
      .then((user) => {
        if (active) setSession(user);
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof ApiError && error.status === 401) return;
        setApiUnavailable(true);
      });

    return () => {
      active = false;
    };
  }, []);

  async function logout() {
    try {
      await apiRequest<void>("/auth/logout", { method: "POST" });
      setSession(null);
      router.push("/");
    } catch {
      setApiUnavailable(true);
    }
  }

  return (
    <header className="topbar">
      <Link className="brand" href="/">
        <span className="brand-mark">☀</span>
        <span>SunCom</span>
      </Link>
      <nav className="nav-links" aria-label="Main navigation">
        <Link href="/products">Products</Link>
        <Link href="/calculator">Solar Calculator</Link>
        <Link href="/services">Services</Link>
        <Link href="/company">For Companies</Link>
      </nav>
      <div className="nav-actions">
        {apiUnavailable && <span className="api-status" role="status">Account service unavailable</span>}
        {session ? (
          <>
            <Link className="login-link" href={dashboardPath(session)}>
              {session.name}
            </Link>
            <button className="logout-button" type="button" onClick={logout}>Log out</button>
          </>
        ) : (
          <Link className="login-link" href="/login">Log in</Link>
        )}
        <Link className="primary-button small" href="/calculator">Get a quote</Link>
      </div>
    </header>
  );
}
