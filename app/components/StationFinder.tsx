"use client";

import { useEffect, useState } from "react";

type Station = {
  id: number;
  name: string;
  location: string;
  chargerType: string;
  power: string;
  status: string;
};

export default function StationFinder() {
  const [stations, setStations] = useState<Station[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchStations() {
      const response = await fetch("/api/stations");
      const data = await response.json();
      setStations(data);
    }

    fetchStations();
  }, []);

  const filteredStations = stations.filter(
    (station) =>
      station.name.toLowerCase().includes(search.toLowerCase()) ||
      station.location.toLowerCase().includes(search.toLowerCase()) ||
      station.chargerType.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* CSR Heading */}
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
          Client-Side Rendering
        </p>

        <h3 className="mt-1 text-2xl font-bold text-slate-900">
          Find a Charging Station
        </h3>

        <p className="mt-1 text-sm text-slate-600">
          Search and filter station data directly in the browser.
        </p>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by station, location or charger type..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-2xl border border-slate-300 bg-white px-5 py-4 text-sm text-slate-900 placeholder-slate-400 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
      />

      <p className="mt-4 text-sm text-slate-500">
        {filteredStations.length} station
        {filteredStations.length !== 1 ? "s" : ""} found
      </p>

      {/* Search Results */}
      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredStations.map((station) => (
          <article
            key={station.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-900">
                {station.name}
              </h4>

              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>

            <p className="mt-3 text-sm text-slate-600">
              📍 {station.location}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs text-slate-700">
                ⚡ {station.chargerType}
              </span>

              <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs text-slate-700">
                🔌 {station.power}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* No Results */}
      {filteredStations.length === 0 && (
        <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-slate-500">
            No charging stations found.
          </p>
        </div>
      )}
    </div>
  );
}