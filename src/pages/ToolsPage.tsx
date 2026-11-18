import { useState } from "react";
import { RefreshCw, Phone, Bus, Plane, AlertCircle, ArrowRight } from "lucide-react";
import { InternalLinks } from "../components/InternalLinks";

type CurrencyCode = "RON" | "EUR" | "USD" | "GBP" | "CHF" | "HUF" | "UAH";

const RATES: Record<CurrencyCode, number> = {
  RON: 1,
  EUR: 0.2013,
  USD: 0.2189,
  GBP: 0.1730,
  CHF: 0.1962,
  HUF: 80.35,
  UAH: 9.08,
};

const CURRENCY_LABELS: Record<CurrencyCode, { name: string; flag: string }> = {
  RON: { name: "Romanian Leu", flag: "🇷🇴" },
  EUR: { name: "Euro", flag: "🇪🇺" },
  USD: { name: "US Dollar", flag: "🇺🇸" },
  GBP: { name: "British Pound", flag: "🇬🇧" },
  CHF: { name: "Swiss Franc", flag: "🇨🇭" },
  HUF: { name: "Hungarian Forint", flag: "🇭🇺" },
  UAH: { name: "Ukrainian Hryvnia", flag: "🇺🇦" },
};

const EMERGENCY = [
  { number: "112", label: "General Emergency", desc: "Police, ambulance, fire — universal emergency number", color: "bg-red-50 border-red-200 text-red-700", icon: "🆘" },
  { number: "021 9521", label: "Tourist Info", desc: "Tourist information line (verify hours before travelling)", color: "bg-blue-50 border-blue-200 text-blue-700", icon: "🏛️" },
  { number: "021 9551", label: "Roadside Assistance (ACR)", desc: "Romanian Automobile Club roadside help", color: "bg-amber-50 border-amber-200 text-amber-700", icon: "🚗" },
  { number: "021 318 3690", label: "National Poison Centre", desc: "Poison control and toxicology emergencies", color: "bg-purple-50 border-purple-200 text-purple-700", icon: "☎️" },
  { number: "021 9529", label: "Night Pharmacy Info", desc: "Find the nearest open pharmacy overnight", color: "bg-emerald-50 border-emerald-200 text-emerald-700", icon: "💊" },
];

const TRANSPORT = [
  {
    type: "Train",
    operator: "CFR Calatori",
    desc: "Romania's national rail network connects all major cities. Buy tickets online at cfrcalatori.ro or at station ticket offices.",
    tip: "The Inter City trains between Bucharest, Cluj and Brasov are modern and comfortable. Book in advance for weekend travel.",
    url: "https://www.cfrcalatori.ro",
    icon: "🚆",
  },
  {
    type: "Bus",
    operator: "FlixBus & Autogara",
    desc: "Extensive intercity bus network linking all cities and most towns. FlixBus covers major routes; Autogara.ro lists all operators.",
    tip: "Buses are often faster than trains for mountain routes like Sinaia–Brasov. Book on Autogara.ro for the best selection.",
    url: "https://www.autogara.ro",
    icon: "🚌",
  },
  {
    type: "Metro (Bucharest)",
    operator: "Metrorex",
    desc: "Bucharest's 4-line metro system covers the city efficiently. Single tickets and day passes available. Runs 05:00–23:00.",
    tip: "Buy a multi-trip card (Activ Card) from vending machines — it saves compared to single tickets.",
    url: "https://www.metrorex.ro",
    icon: "🚇",
  },
  {
    type: "Ride Share",
    operator: "BlaBlaCar",
    desc: "Hugely popular in Romania for intercity travel. Great for reaching destinations not well served by public transport.",
    tip: "Many locals use BlaBlaCar daily — it's affordable, reliable, and you'll meet interesting people. Book a day ahead.",
    url: "https://www.blablacar.ro",
    icon: "🚙",
  },
];

const AIRPORTS = [
  { city: "Bucharest", code: "OTP", name: "Henri Coanda International", transfers: ["Metro: Line 5 to city centre (30 min)", "Express Train: Gara de Nord (20 min)", "Taxi: ~60-80 RON to city centre", "Bolt / Uber available"] },
  { city: "Cluj-Napoca", code: "CLJ", name: "Avram Iancu International", transfers: ["Bus 5: City centre every 15 min (30 min)", "Taxi: ~30-40 RON to city centre", "Bolt / Uber available"] },
  { city: "Timișoara", code: "TSR", name: "Traian Vuia International", transfers: ["Tram 7: City centre (30 min)", "Taxi: ~30-40 RON to city centre"] },
  { city: "Sibiu", code: "SBZ", name: "Sibiu International Airport", transfers: ["Bus 11: City centre (20 min)", "Taxi: ~20-25 RON to city centre"] },
];

function CurrencyConverter() {
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState<CurrencyCode>("EUR");
  const [to, setTo] = useState<CurrencyCode>("RON");

  const convert = () => {
    const val = parseFloat(amount) || 0;
    const inRON = val / RATES[from];
    return (inRON * RATES[to]).toFixed(2);
  };

  const swap = () => { const tmp = from; setFrom(to); setTo(tmp); };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2">
        <RefreshCw className="h-5 w-5 text-blue-600" />
        <h2 className="font-semibold text-slate-900">Currency Converter</h2>
        <span className="ml-auto text-xs text-slate-400">Indicative rates</span>
      </div>
      <div className="space-y-3">
        <div className="flex gap-3">
          <input type="number" value={amount} onChange={e => setAmount(e.target.value)} min="0"
            className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-lg font-semibold text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
          <select value={from} onChange={e => setFrom(e.target.value as CurrencyCode)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 focus:border-blue-500 focus:outline-none">
            {(Object.keys(RATES) as CurrencyCode[]).map(c => (
              <option key={c} value={c}>{CURRENCY_LABELS[c].flag} {c}</option>
            ))}
          </select>
        </div>

        <button onClick={swap} className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2 text-sm text-slate-500 hover:bg-slate-50 transition-colors">
          <ArrowRight className="h-4 w-4 rotate-90" /> Swap currencies
        </button>

        <div className="flex gap-3">
          <div className="flex-1 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5">
            <p className="text-2xl font-bold text-blue-700">{convert()}</p>
          </div>
          <select value={to} onChange={e => setTo(e.target.value as CurrencyCode)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 focus:border-blue-500 focus:outline-none">
            {(Object.keys(RATES) as CurrencyCode[]).map(c => (
              <option key={c} value={c}>{CURRENCY_LABELS[c].flag} {c}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {(["EUR", "USD", "GBP"] as CurrencyCode[]).map(c => (
          <div key={c} className="rounded-xl bg-slate-50 p-3 text-center">
            <p className="text-xs text-slate-400">{c}</p>
            <p className="text-sm font-semibold text-slate-800">{(1 / RATES[c]).toFixed(2)} RON</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ToolsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-blue-950 pt-16">
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="display text-3xl font-semibold text-white sm:text-4xl">Travel Tools</h1>
          <p className="mt-3 text-slate-300">Everything you need for a smooth Romania trip.</p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Currency Converter */}
          <CurrencyConverter />

          {/* Emergency Numbers */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center gap-2">
              <Phone className="h-5 w-5 text-red-600" />
              <h2 className="font-semibold text-slate-900">Emergency Numbers</h2>
            </div>
            <div className="space-y-3">
              {EMERGENCY.map(({ number, label, desc, color, icon }) => (
                <div key={number} className={`rounded-xl border p-3 ${color}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{icon}</span>
                      <div>
                        <p className="font-semibold text-sm">{label}</p>
                        <p className="text-xs opacity-75">{desc}</p>
                      </div>
                    </div>
                    <a href={`tel:${number.replace(/\s/g, "")}`}
                      className="shrink-0 rounded-xl bg-current/10 px-3 py-1.5 text-sm font-bold font-mono hover:bg-current/20 transition-colors">
                      {number}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Public Transport */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <Bus className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-slate-900">Public Transport</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {TRANSPORT.map(({ type, operator, desc, tip, url, icon }) => (
              <div key={type} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{icon}</span>
                  <div>
                    <h3 className="font-semibold text-slate-900">{type}</h3>
                    <p className="text-xs text-slate-500">{operator}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 mb-2">{desc}</p>
                <div className="rounded-lg bg-amber-50 border border-amber-100 p-2.5 mb-3">
                  <p className="text-xs text-amber-700"><span className="font-semibold">Tip:</span> {tip}</p>
                </div>
                <a href={url} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700">
                  Book online <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Airport Transfers */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2">
            <Plane className="h-5 w-5 text-sky-600" />
            <h2 className="text-lg font-semibold text-slate-900">Airport Transfers</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {AIRPORTS.map(({ city, code, name, transfers }) => (
              <div key={code} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-bold text-slate-900">{city}</span>
                  <span className="rounded bg-sky-100 px-1.5 py-0.5 text-xs font-bold text-sky-700">{code}</span>
                </div>
                <p className="text-xs text-slate-500 mb-3">{name}</p>
                <ul className="space-y-1.5">
                  {transfers.map(t => (
                    <li key={t} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500 shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Offline tip */}
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 flex gap-4">
          <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-900 text-sm">Travel Tip: Download for Offline Use</p>
            <p className="mt-1 text-xs text-amber-700">Before heading into remote areas like the Fagaras Mountains or Danube Delta, download offline maps (Google Maps, Maps.me) and save emergency numbers. Mobile signal can be unreliable in mountain areas above 1,500m.</p>
          </div>
        </div>

        <InternalLinks heading="Continue exploring Romania" />
      </div>
    </div>
  );
}
