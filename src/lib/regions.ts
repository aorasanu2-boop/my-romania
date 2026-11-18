import type { RegionKey, Region } from "./types";

export type { RegionKey };

export const REGIONS: Region[] = [
  {
    key: "transylvania",
    name: { ro: "Transilvania", en: "Transylvania", de: "Siebenbürgen", fr: "Transylvanie" },
    counties: ["Brașov", "Sibiu", "Cluj", "Hunedoara", "Mureș", "Alba", "Covasna", "Harghita", "Bistrița-Năsăud", "Sălaj"],
    capital: { ro: "Cluj-Napoca", en: "Cluj-Napoca", de: "Cluj-Napoca", fr: "Cluj-Napoca" },
    color: "#dc2626", colorDark: "#7f1d1d",
    blurb: {
      ro: "Inima istorică a României, cu castele gotice, orașe medievale și munți.",
      en: "The historic heart of Romania, with Gothic castles, medieval towns and mountains.",
      de: "Das historische Herz Rumäniens, mit gotischen Burgen, mittelalterlichen Städten und Bergen.",
      fr: "Le cœur historique de la Roumanie, châteaux gothiques, villes médiévales et montagnes.",
    },
    centroid: { lat: 46.3, lng: 24.5 },
    path: "M380,150 L470,135 L540,150 L600,140 L660,160 L700,200 L680,250 L640,290 L580,300 L520,295 L460,280 L420,250 L390,210 Z",
  },
  {
    key: "moldova",
    name: { ro: "Moldova", en: "Moldavia", de: "Moldau", fr: "Moldavie" },
    counties: ["Suceava", "Iași", "Botoșani", "Neamț", "Bacău", "Vaslui", "Galați", "Vrancea"],
    capital: { ro: "Iași", en: "Iași", de: "Iași", fr: "Iași" },
    color: "#2563eb", colorDark: "#1e3a8a",
    blurb: {
      ro: "Regiunea mănăstirilor pictate și a domniilor voievodale.",
      en: "The region of painted monasteries and voivodal principalities.",
      de: "Die Region der bemalten Klöster und Fürstentümer.",
      fr: "La région des monastères peints et des principautés.",
    },
    centroid: { lat: 46.9, lng: 27.2 },
    path: "M660,100 L760,95 L840,110 L900,140 L920,200 L890,250 L830,270 L760,260 L700,230 L670,180 Z",
  },
  {
    key: "muntenia",
    name: { ro: "Muntenia", en: "Wallachia", de: "Walachei", fr: "Valachie" },
    counties: ["București", "Prahova", "Argeș", "Dâmbovița", "Teleorman", "Giurgiu", "Călărași", "Ialomița", "Ilfov", "Brăila", "Buzău"],
    capital: { ro: "București", en: "Bucharest", de: "Bukarest", fr: "Bucarest" },
    color: "#f59e0b", colorDark: "#92400e",
    blurb: {
      ro: "Regiunea capitalei, cu palatele regale și Câmpia Română.",
      en: "The capital region, with royal palaces and the Romanian Plain.",
      de: "Die Hauptstadtregion, mit Königspalästen und der Walachischen Tiefebene.",
      fr: "La région de la capitale, palais royaux et plaine roumaine.",
    },
    centroid: { lat: 44.8, lng: 26.0 },
    path: "M500,290 L600,295 L680,310 L720,360 L700,420 L640,440 L560,435 L480,415 L440,370 L450,320 Z",
  },
  {
    key: "dobrogea",
    name: { ro: "Dobrogea", en: "Dobruja", de: "Dobrudscha", fr: "Dobroudja" },
    counties: ["Constanța", "Tulcea"],
    capital: { ro: "Constanța", en: "Constanța", de: "Constanța", fr: "Constanța" },
    color: "#14b8a6", colorDark: "#134e4a",
    blurb: {
      ro: "Litoralul Mării Negre și Delta Dunării, rezervație UNESCO.",
      en: "The Black Sea coast and the Danube Delta, a UNESCO reserve.",
      de: "Schwarzmeerküste und Donaudelta, UNESCO-Reservat.",
      fr: "Côte de la mer Noire et delta du Danube, réserve UNESCO.",
    },
    centroid: { lat: 44.8, lng: 28.6 },
    path: "M830,280 L910,285 L950,330 L940,380 L880,400 L820,380 L800,330 Z",
  },
  {
    key: "oltenia",
    name: { ro: "Oltenia", en: "Oltenia", de: "Oltenien", fr: "Olténie" },
    counties: ["Dolj", "Gorj", "Vâlcea", "Olt", "Mehedinți"],
    capital: { ro: "Craiova", en: "Craiova", de: "Craiova", fr: "Craiova" },
    color: "#7c3aed", colorDark: "#4c1d95",
    blurb: {
      ro: "Regiunea dintre Carpați și Dunăre, cu tradiții populare vii.",
      en: "The region between the Carpathians and the Danube, with living folk traditions.",
      de: "Die Region zwischen Karpaten und Donau, mit lebendigen Volkstraditionen.",
      fr: "La région entre les Carpates et le Danube, traditions populaires vivantes.",
    },
    centroid: { lat: 44.6, lng: 23.8 },
    path: "M380,320 L460,325 L500,360 L490,420 L430,440 L370,420 L340,380 L350,340 Z",
  },
  {
    key: "banat",
    name: { ro: "Banat", en: "Banat", de: "Banat", fr: "Banat" },
    counties: ["Timiș", "Caraș-Severin"],
    capital: { ro: "Timișoara", en: "Timișoara", de: "Timișoara", fr: "Timișoara" },
    color: "#059669", colorDark: "#064e3b",
    blurb: {
      ro: "Regiunea de vest, eclectică și multiculturală.",
      en: "The western region, eclectic and multicultural.",
      de: "Die westliche Region, eklektisch und multikulturell.",
      fr: "La région ouest, éclectique et multiculturelle.",
    },
    centroid: { lat: 45.7, lng: 21.9 },
    path: "M230,180 L320,175 L360,210 L350,270 L300,290 L240,275 L210,230 Z",
  },
  {
    key: "crisana",
    name: { ro: "Crișana", en: "Crișana", de: "Kreischgebiet", fr: "Crișana" },
    counties: ["Bihor", "Arad"],
    capital: { ro: "Oradea", en: "Oradea", de: "Oradea", fr: "Oradea" },
    color: "#ea580c", colorDark: "#7c2d12",
    blurb: {
      ro: "Poarta de nord-vest, cu arhitectură Art Nouveau.",
      en: "The northwestern gateway, with Art Nouveau architecture.",
      de: "Das nordwestliche Tor, mit Jugendstil-Architektur.",
      fr: "La porte du nord-ouest, architecture Art Nouveau.",
    },
    centroid: { lat: 46.9, lng: 22.0 },
    path: "M280,100 L380,95 L400,135 L380,175 L320,180 L270,165 L255,125 Z",
  },
  {
    key: "maramures",
    name: { ro: "Maramureș", en: "Maramureș", de: "Maramureș", fr: "Maramureș" },
    counties: ["Maramureș", "Satu Mare"],
    capital: { ro: "Baia Mare", en: "Baia Mare", de: "Baia Mare", fr: "Baia Mare" },
    color: "#92400e", colorDark: "#451a03",
    blurb: {
      ro: "Ținutul lemnului, cu biserici UNESCO și tradiții nealterate.",
      en: "The land of wood, with UNESCO churches and unaltered traditions.",
      de: "Das Land des Holzes, mit UNESCO-Kirchen und unverfälschten Traditionen.",
      fr: "Le pays du bois, églises UNESCO et traditions intactes.",
    },
    centroid: { lat: 47.7, lng: 23.6 },
    path: "M380,55 L470,50 L500,85 L480,130 L420,140 L370,120 L360,80 Z",
  },
];

export const REGION_MAP: Record<RegionKey, Region> = Object.fromEntries(
  REGIONS.map((r) => [r.key, r])
) as Record<RegionKey, Region>;

/** Map a county name (as stored in DB `region` column) to a historical region key. */
export function countyToRegion(county: string): RegionKey | null {
  const c = county.trim();
  for (const r of REGIONS) {
    if (r.counties.some((cnt) => cnt.toLowerCase() === c.toLowerCase())) return r.key;
  }
  return null;
}
