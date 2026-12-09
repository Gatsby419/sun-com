"use client";

import { useMemo, useState } from "react";

export default function SolarCalculator() {
  const [monthlySpend, setMonthlySpend] = useState(45000);

  const estimate = useMemo(() => {
    const dailyLoadKwh = Math.max(2, (monthlySpend * 12) / 365 / 180);
    const sunHours = 4.5;
    const panelKw = Math.ceil((dailyLoadKwh * 1.25) / sunHours * 10) / 10;
    const batteryKwh = Math.ceil((dailyLoadKwh * 1.5) / 0.5) / 2;
    const inverterKva = Math.max(1.5, Math.ceil(panelKw * 1.35 * 2) / 2);

    return {
      dailyLoadKwh: dailyLoadKwh.toFixed(1),
      panelKw: panelKw.toFixed(1),
      batteryKwh: batteryKwh.toFixed(1),
      inverterKva: inverterKva.toFixed(1),
    };
  }, [monthlySpend]);

  return (
    <section className="calculator-strip" id="calculator">
      <div>
        <span className="section-kicker">QUICK ESTIMATE</span>
        <h2>What&apos;s your monthly electricity spend?</h2>
        <p className="calculator-result">
          Approx. <strong>{estimate.dailyLoadKwh} kWh/day</strong> ·
          <strong> {estimate.panelKw} kWp</strong> suggested solar
        </p>
      </div>
      <div className="estimate-control">
        <div className="range-value">₦ <strong>{monthlySpend.toLocaleString("en-NG")}</strong></div>
        <input
          aria-label="Monthly electricity spend"
          type="range"
          min="10000"
          max="150000"
          step="5000"
          value={monthlySpend}
          onChange={(event) => setMonthlySpend(Number(event.target.value))}
        />
        <div className="range-labels"><span>₦10k</span><span>₦150k+</span></div>
      </div>
      <a className="dark-button" href="#products">
        Get a {estimate.inverterKva} kVA system
      </a>
    </section>
  );
}
