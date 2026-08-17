import { NextResponse } from "next/server";

const stations = [
  {
    id: 1,
    name: "GreenCharge Central",
    location: "Bengaluru",
    chargerType: "DC Fast",
    power: "50 kW",
    status: "Available",
  },
  {
    id: 2,
    name: "VoltHub Electronic City",
    location: "Bengaluru",
    chargerType: "Fast Charger",
    power: "22 kW",
    status: "Available",
  },
  {
    id: 3,
    name: "EcoCharge Whitefield",
    location: "Bengaluru",
    chargerType: "AC Charger",
    power: "7 kW",
    status: "Busy",
  },
];

export async function GET() {
  return NextResponse.json(stations);
}