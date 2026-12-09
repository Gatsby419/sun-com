import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

export default function PendingApprovalPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="auth-page">
        <section className="auth-card approval-card">
          <span className="section-kicker">COMPANY VERIFICATION</span>
          <h1>Application received</h1>
          <p>Your installation company account is waiting for SunCom review. We’ll enable company purchasing after your business is approved.</p>
          <div className="approval-status"><span /> Pending review</div>
          <Link className="primary-button" href="/">Back to SunCom</Link>
        </section>
      </main>
    </div>
  );
}
