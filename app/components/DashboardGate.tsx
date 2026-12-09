"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { ApiError, AuthUser, dashboardPath, getCurrentUser } from "../lib/api";

type Props = {
  expectedAccountType: AuthUser["accountType"];
  children: ReactNode;
};

export default function DashboardGate({ expectedAccountType, children }: Props) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let active = true;
    getCurrentUser()
      .then((user) => {
        if (!active) return;
        if (user.accountType !== expectedAccountType) {
          router.replace(dashboardPath(user));
          return;
        }
        if (
          expectedAccountType === "INSTALLATION_COMPANY" &&
          user.companyApprovalStatus !== "APPROVED"
        ) {
          router.replace("/pending-approval");
          return;
        }
        setReady(true);
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof ApiError && error.status === 401) {
          router.replace("/login");
          return;
        }
        setUnavailable(true);
      });

    return () => {
      active = false;
    };
  }, [expectedAccountType, router]);

  if (!ready) {
    return (
      <main className="auth-page">
        <section className="auth-card">
          <h1>{unavailable ? "Account service unavailable" : "Checking your account..."}</h1>
          {unavailable && <p>Start the SunCom API and try again.</p>}
          {unavailable && <Link href="/login">Return to login</Link>}
        </section>
      </main>
    );
  }

  return children;
}
