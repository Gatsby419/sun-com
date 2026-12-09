"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";

export default function CalculatorPage() {
  const [monthlySpend, setMonthlySpend] = useState(45000);
  const [location, setLocation] = useState("Lagos");

  const result = useMemo(() => {
    const dailyKwh = Math.max(2, (monthlySpend * 12) / 365 / 180);
    const panelKw = Math.ceil((dailyKwh * 1.25) / 4.5 * 10) / 10;
    const batteryKwh = Math.ceil(dailyKwh * 1.5 / 2) * 2;
    const inverterKva = Math.max(1.5, Math.ceil(panelKw * 1.35 * 2) / 2);
    return { dailyKwh, panelKw, batteryKwh, inverterKva };
  }, [monthlySpend]);

  return (
    <div className="site-shell">
      <SiteHeader />
      <main className="calculator-page">
        <div className="calculator-form-card">
          <span className="section-kicker">SUNCOM ENERGY CALCULATOR</span>
          <h1>Size your solar system</h1>
          <p>Use your estimated monthly electricity spend to get a preliminary system recommendation.</p>

          <label>
            Location
            <select value={location} onChange={(event) => setLocation(event.target.value)}>
              <option>Lagos</option>
              <option>Abuja</option>
              <option>Port Harcourt</option>
              <option>Kano</option>
              <option>Ibadan</option>
            </select>
          </label>

          <label>
            Monthly electricity spend
            <strong className="calculator-amount">₦{monthlySpend.toLocaleString("en-NG")}</strong>
            <input type="range" min="10000" max="150000" step="5000" value={monthlySpend} onChange={(event) => setMonthlySpend(Number(event.target.value))} />
          </label>

          <Link className="primary-button" href="/installation-request">Request an installation</Link>
        </div>

        <aside className="recommendation-card">
          <span className="section-kicker">ESTIMATED RESULT</span>
          <h2>{location} solar estimate</h2>
          <div className="recommendation-total">
            <small>Recommended system</small>
            <strong>{result.panelKw.toFixed(1)} kWp</strong>
          </div>
          <dl>
            <div><dt>Daily energy need</dt><dd>{result.dailyKwh.toFixed(1)} kWh</dd></div>
            <div><dt>Solar panels</dt><dd>{result.panelKw.toFixed(1)} kWp</dd></div>
            <div><dt>Battery storage</dt><dd>{result.batteryKwh} kWh</dd></div>
            <div><dt>Inverter</dt><dd>{result.inverterKva.toFixed(1)} kVA</dd></div>
          </dl>
          <p className="estimate-note">Estimate only. A qualified installer should confirm roof, load, surge, and wiring requirements.</p>
        </aside>
      </main>
    </div>
  );
}
