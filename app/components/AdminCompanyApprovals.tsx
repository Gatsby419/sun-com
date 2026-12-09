"use client";

import { useCallback, useEffect, useState } from "react";
import { ApiError, apiRequest } from "../lib/api";

type PendingCompany = {
  id: string;
  companyName: string;
  registrationNumber: string | null;
  createdAt: string;
};

export default function AdminCompanyApprovals() {
  const [companies, setCompanies] = useState<PendingCompany[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadCompanies = useCallback(async () => {
    setError("");
    try {
      const result = await apiRequest<PendingCompany[]>("/admin/companies/pending");
      setCompanies(result);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "Could not load company applications.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => void loadCompanies(), 0);
    return () => window.clearTimeout(timer);
  }, [loadCompanies]);

  async function reviewCompany(id: string, status: "APPROVED" | "REJECTED") {
    setError("");
    setUpdatingId(id);
    try {
      await apiRequest(`/admin/companies/${id}/approval`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setCompanies((current) => current.filter((company) => company.id !== id));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update the application.");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <section className="dashboard-panel">
      <div className="panel-heading"><h2>Company approvals</h2><button className="subtle-button" onClick={() => void loadCompanies()}>Refresh</button></div>
      {error && <p className="inline-error" role="alert">{error}</p>}
      {loading ? <p className="empty-state">Loading applications...</p> : companies.length === 0 ? (
        <p className="empty-state">No companies are waiting for review.</p>
      ) : companies.map((company) => (
        <div className="approval-row" key={company.id}>
          <div><strong>{company.companyName}</strong><span>{company.registrationNumber || "Registration number not supplied"}</span></div>
          <div className="approval-actions">
            <button disabled={updatingId === company.id} onClick={() => void reviewCompany(company.id, "REJECTED")}>Reject</button>
            <button className="approve-button" disabled={updatingId === company.id} onClick={() => void reviewCompany(company.id, "APPROVED")}>Approve</button>
          </div>
        </div>
      ))}
    </section>
  );
}
