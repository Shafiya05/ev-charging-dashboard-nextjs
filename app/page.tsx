import StationFinder from "./components/StationFinder";

type Station = {
  id: number;
  name: string;
  location: string;
  chargerType: string;
  power: string;
  status: string;
};

async function getStations(): Promise<Station[]> {
  const response = await fetch("http://localhost:3000/api/stations", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch stations");
  }

  return response.json();
}

export default async function Home() {
  const stations = await getStations();

  const availableStations = stations.filter(
    (station) => station.status === "Available"
  ).length;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-xl">
              ⚡
            </div>

            <div>
              <h1 className="text-lg font-bold sm:text-xl">
                EV ChargeHub
              </h1>
              <p className="text-xs text-slate-500">
                Smart Charging Network
              </p>
            </div>
          </div>

          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
            ● Live Network
          </span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-600">
            EV Charging Dashboard
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Find your next
            <span className="text-emerald-500"> charge.</span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Explore available charging stations, charger types and power
            capacity across the network.
          </p>
        </div>

        {/* Statistics */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Stations</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">
              {stations.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Available</p>
            <p className="mt-2 text-3xl font-bold text-emerald-600">
              {availableStations}
            </p>
          </div>

          <div className="col-span-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-1">
            <p className="text-sm text-slate-500">Network Status</p>
            <p className="mt-2 text-xl font-bold text-emerald-600">
              ● Operational
            </p>
          </div>
        </div>
      </section>

      {/* SSR Section */}
      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600">
            Server-Side Rendering
          </p>

          <h3 className="mt-1 text-2xl font-bold text-slate-900">
            Available Stations
          </h3>

          <p className="mt-1 text-sm text-slate-600">
            Station data fetched and rendered on the server.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stations.map((station) => (
            <article
              key={station.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="text-lg font-bold text-slate-900">
                    {station.name}
                  </h4>

                  <p className="mt-1 text-sm text-slate-500">
                    📍 {station.location}
                  </p>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                  {station.status}
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-100 p-3">
                  <p className="text-xs text-slate-500">
                    Charger
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {station.chargerType}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-100 p-3">
                  <p className="text-xs text-slate-500">
                    Power
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {station.power}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CSR Section */}
      <section className="border-t border-slate-200 bg-slate-100">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
          <StationFinder />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-5 py-6 text-center text-sm text-slate-500">
        EV ChargeHub • Next.js SSR + CSR + API + Tailwind CSS
      </footer>
    </main>
  );
}