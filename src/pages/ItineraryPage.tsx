import { useState } from "react";
import { Sparkles, Calendar, MapPin, Clock, ChevronRight, Download, Share2, Loader2, Globe, Mountain, Castle, Waves, Utensils, Bike } from "lucide-react";
import { useApp } from "../lib/store";
import { t } from "../lib/i18n";
import { supabase } from "../lib/supabase";
import type { ItineraryDay } from "../lib/types";
import { InternalLinks } from "../components/InternalLinks";

const REGIONS = [
  { key: "transylvania", label: "Transylvania" },
  { key: "moldova", label: "Moldova & Bucovina" },
  { key: "muntenia", label: "Muntenia & Bucharest" },
  { key: "dobrogea", label: "Dobrogea & Black Sea" },
  { key: "oltenia", label: "Oltenia" },
  { key: "banat", label: "Banat" },
  { key: "crisana", label: "Crișana & Apuseni" },
  { key: "maramures", label: "Maramureș" },
];

const INTERESTS = [
  { key: "castles", label: "Castles & Fortresses", icon: Castle },
  { key: "nature", label: "Nature & Mountains", icon: Mountain },
  { key: "beaches", label: "Beaches & Coast", icon: Waves },
  { key: "food", label: "Food & Wine", icon: Utensils },
  { key: "cycling", label: "Cycling & Hiking", icon: Bike },
  { key: "culture", label: "Culture & UNESCO", icon: Globe },
];

const PEXELS_IMGS = [
  "/images/peles-castle.jpg",
  "/images/brasov.jpg",
  "/images/carpathians.jpg",
];

function generateItinerary(days: number, regions: string[], interests: string[]): ItineraryDay[] {
  const iLabel = interests.length ? interests.map(i => INTERESTS.find(x => x.key === i)?.label ?? i).join(", ") : "general sightseeing";

  const dayTemplates: ItineraryDay[] = [];
  for (let i = 1; i <= days; i++) {
    const region = regions[i % regions.length] ?? "transylvania";
    const regionLabel = REGIONS.find(r => r.key === region)?.label ?? "Transylvania";
    dayTemplates.push({
      day: i,
      title: `Day ${i} — ${regionLabel}`,
      description: `Explore the best of ${regionLabel} with focus on ${iLabel}.`,
      activities: [
        { time: "09:00", activity: i === 1 ? "Arrive and check-in to your accommodation" : "Breakfast at local café", location: regionLabel },
        { time: "10:30", activity: interests.includes("castles") ? "Visit the local castle or fortress" : interests.includes("nature") ? "Morning hike on a scenic trail" : "Guided city walking tour", location: regionLabel },
        { time: "13:00", activity: "Traditional Romanian lunch — try mămăligă with sarmale", location: "Local restaurant" },
        { time: "15:00", activity: interests.includes("culture") ? "Visit UNESCO heritage site or museum" : interests.includes("beaches") ? "Beach time and water sports" : "Explore the old town or village", location: regionLabel },
        { time: "18:00", activity: "Sunset viewpoint or wine tasting", location: regionLabel },
        { time: "20:00", activity: i === days ? "Farewell dinner with traditional folk music" : "Dinner at recommended restaurant", location: "Recommended restaurant" },
      ],
    });
  }
  return dayTemplates;
}

export function ItineraryPage() {
  const { lang, session } = useApp();
  const [days, setDays] = useState(5);
  const [selectedRegions, setSelectedRegions] = useState<string[]>(["transylvania"]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(["castles", "nature"]);
  const [itinerary, setItinerary] = useState<ItineraryDay[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeDay, setActiveDay] = useState(1);

  const toggleRegion = (key: string) => {
    setSelectedRegions(prev => prev.includes(key) ? prev.filter(r => r !== key) : [...prev, key]);
  };

  const toggleInterest = (key: string) => {
    setSelectedInterests(prev => prev.includes(key) ? prev.filter(i => i !== key) : [...prev, key]);
  };

  const generate = async () => {
    if (selectedRegions.length === 0) return;
    setLoading(true);
    setSaved(false);
    await new Promise(r => setTimeout(r, 1200));
    const result = generateItinerary(days, selectedRegions, selectedInterests);
    setItinerary(result);
    setActiveDay(1);
    setLoading(false);
  };

  const saveItinerary = async () => {
    if (!itinerary || !session) return;
    const regionLabel = selectedRegions.map(r => REGIONS.find(x => x.key === r)?.label ?? r).join(", ");
    await supabase.from("itineraries").insert({
      title: `${days}-Day Romania Trip — ${regionLabel}`,
      days,
      regions: selectedRegions,
      interests: selectedInterests,
      content: itinerary,
      is_public: false,
    });
    setSaved(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 pt-16">
        <div className="pointer-events-none absolute inset-0">
          {PEXELS_IMGS.map((src, i) => (
            <div key={i} className="absolute inset-0" style={{ backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.08 + i * 0.03 }} />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-blue-950/60 to-slate-900/90" />
        </div>
        <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-200 mb-6">
            <Sparkles className="h-4 w-4 text-blue-300" />
            AI-Powered Trip Planning
          </div>
          <h1 className="display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t("itinerary_title", lang)}
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-300">
            Tell us your preferences and get a personalized day-by-day itinerary crafted for your Romania adventure.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
          {/* Planner Panel */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-semibold text-slate-900 mb-4">Trip Duration</h2>
              <div className="flex items-center gap-3">
                {[3, 5, 7, 10, 14].map(d => (
                  <button key={d} onClick={() => setDays(d)}
                    className={`flex-1 rounded-xl border py-2 text-sm font-medium transition-all ${days === d ? "border-blue-500 bg-blue-50 text-blue-700" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}>
                    {d}d
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-semibold text-slate-900 mb-4">Regions to Visit</h2>
              <div className="flex flex-wrap gap-2">
                {REGIONS.map(r => (
                  <button key={r.key} onClick={() => toggleRegion(r.key)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${selectedRegions.includes(r.key) ? "border-blue-500 bg-blue-500 text-white" : "border-slate-200 text-slate-600 hover:border-blue-300"}`}>
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-semibold text-slate-900 mb-4">Your Interests</h2>
              <div className="grid grid-cols-2 gap-2">
                {INTERESTS.map(({ key, label, icon: Icon }) => (
                  <button key={key} onClick={() => toggleInterest(key)}
                    className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs font-medium transition-all ${selectedInterests.includes(key) ? "border-blue-500 bg-blue-50 text-blue-700" : "border-slate-200 text-slate-600 hover:border-slate-300"}`}>
                    <Icon className="h-4 w-4 shrink-0" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={generate} disabled={loading || selectedRegions.length === 0}
              className="w-full flex items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 text-sm font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl disabled:opacity-50">
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Generating...</> : <><Sparkles className="h-4 w-4" /> {t("generate_itinerary", lang)}</>}
            </button>
          </div>

          {/* Itinerary Output */}
          <div>
            {!itinerary && !loading && (
              <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-white p-16 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
                  <Sparkles className="h-8 w-8 text-blue-500" />
                </div>
                <h3 className="font-semibold text-slate-900">Your itinerary will appear here</h3>
                <p className="mt-2 text-sm text-slate-500">Select your preferences and click Generate to create your personalized Romania trip plan.</p>
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-16 text-center">
                <Loader2 className="h-12 w-12 animate-spin text-blue-500 mb-4" />
                <h3 className="font-semibold text-slate-900">Crafting your perfect itinerary...</h3>
                <p className="mt-2 text-sm text-slate-500">Analyzing your preferences and selecting the best experiences.</p>
              </div>
            )}

            {itinerary && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">{days}-Day Romania Adventure</h2>
                    <p className="text-sm text-slate-500">{selectedRegions.map(r => REGIONS.find(x => x.key === r)?.label).join(" · ")}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                      <Download className="h-3.5 w-3.5" /> Export
                    </button>
                    <button className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                      <Share2 className="h-3.5 w-3.5" /> Share
                    </button>
                    {session && (
                      <button onClick={saveItinerary}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition-all ${saved ? "bg-green-500 text-white" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
                        {saved ? "Saved!" : "Save Trip"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Day tabs */}
                <div className="flex gap-1 overflow-x-auto no-scrollbar pb-1">
                  {itinerary.map(day => (
                    <button key={day.day} onClick={() => setActiveDay(day.day)}
                      className={`shrink-0 rounded-xl px-4 py-2 text-sm font-medium transition-all ${activeDay === day.day ? "bg-blue-600 text-white" : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300"}`}>
                      Day {day.day}
                    </button>
                  ))}
                </div>

                {itinerary.filter(d => d.day === activeDay).map(day => (
                  <div key={day.day} className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                    <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50 to-slate-50 px-6 py-4">
                      <h3 className="font-semibold text-slate-900">{day.title}</h3>
                      <p className="mt-1 text-sm text-slate-500">{day.description}</p>
                    </div>
                    <div className="divide-y divide-slate-50 p-4">
                      {day.activities.map((act, i) => (
                        <div key={i} className="flex gap-4 py-3">
                          <div className="shrink-0 w-14 text-right">
                            <span className="text-xs font-semibold text-blue-600">{act.time}</span>
                          </div>
                          <div className="relative pl-4 before:absolute before:left-0 before:top-1.5 before:h-2 before:w-2 before:rounded-full before:bg-blue-400">
                            <p className="text-sm font-medium text-slate-800">{act.activity}</p>
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-400">
                              <MapPin className="h-3 w-3" /> {act.location}
                            </p>
                          </div>
                          <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-slate-300 self-center" />
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-slate-100 px-6 py-4 bg-slate-50 flex gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {day.activities.length} activities</span>
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> ~12 hours</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {selectedRegions.length} regions</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <InternalLinks heading="Continue exploring Romania" />
      </div>
    </div>
  );
}
