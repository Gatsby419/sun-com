export type Product = {
  id: number;
  name: string;
  category: "Panels" | "Battery" | "Inverters" | "Accessories";
  description: string;
  price: number;
  capacity: string;
  tone: "panel-card" | "battery-card" | "inverter-card";
};

export const products: Product[] = [
  { id: 1, name: "550W Monocrystalline Panel", category: "Panels", description: "High-efficiency Tier 1 panel", price: 185000, capacity: "550W", tone: "panel-card" },
  { id: 2, name: "5kWh Lithium Battery", category: "Battery", description: "10-year performance warranty", price: 1250000, capacity: "5kWh", tone: "battery-card" },
  { id: 3, name: "5kVA Hybrid Inverter", category: "Inverters", description: "Pure sine wave · 48V system", price: 890000, capacity: "5kVA", tone: "inverter-card" },
  { id: 4, name: "450W Monocrystalline Panel", category: "Panels", description: "Compact high-output module", price: 145000, capacity: "450W", tone: "panel-card" },
  { id: 5, name: "10kWh Lithium Battery", category: "Battery", description: "Stackable energy storage", price: 2380000, capacity: "10kWh", tone: "battery-card" },
  { id: 6, name: "8kVA Hybrid Inverter", category: "Inverters", description: "Three-phase-ready solar inverter", price: 1450000, capacity: "8kVA", tone: "inverter-card" },
];

export const naira = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);
