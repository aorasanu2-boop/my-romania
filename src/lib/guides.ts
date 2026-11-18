import type { Lang, LocalizedText, RegionKey } from "./types";

export interface TravelGuide {
  id: string;
  regionKey: RegionKey;
  title: LocalizedText;
  summary: LocalizedText;
  durationDays: number;
  bestSeason: LocalizedText;
  difficulty: "easy" | "moderate" | "challenging";
  highlights: LocalizedText[];
}

export interface TravelRoute {
  id: string;
  regionKey: RegionKey;
  name: LocalizedText;
  description: LocalizedText;
  distanceKm: number;
  durationDays: number;
  transport: "car" | "train" | "hike" | "bike";
  stops: { name: LocalizedText; lat: number; lng: number }[];
}

export const TRAVEL_GUIDES: TravelGuide[] = [
  {
    id: "guide-transylvania-castles",
    regionKey: "transylvania",
    title: { ro: "Castele Transilvaniei", en: "Castles of Transylvania", de: "Burgen Siebenbürgens", fr: "Châteaux de Transylvanie" },
    summary: {
      ro: "Circuit de 5 zile prin castelele gotice și orașele medievale.",
      en: "A 5-day circuit through Gothic castles and medieval towns.",
      de: "Eine 5-tägige Tour durch gotische Burgen und mittelalterliche Städte.",
      fr: "Un circuit de 5 jours à travers châteaux gothiques et villes médiévales.",
    },
    durationDays: 5,
    bestSeason: { ro: "Mai–Octombrie", en: "May–October", de: "Mai–Oktober", fr: "Mai–Octobre" },
    difficulty: "moderate",
    highlights: [
      { ro: "Castelul Peleș, Sinaia", en: "Peleș Castle, Sinaia", de: "Schloss Peleș, Sinaia", fr: "Château de Peleș, Sinaia" },
      { ro: "Castelul Bran", en: "Bran Castle", de: "Bran Castle", fr: "Château de Bran" },
      { ro: "Centrul istoric Brașov", en: "Brașov old town", de: "Brașov Altstadt", fr: "Vieux Brașov" },
      { ro: "Castelul Corvinilor, Hunedoara", en: "Corvin Castle, Hunedoara", de: "Burg Corvin, Hunedoara", fr: "Château de Corvin, Hunedoara" },
      { ro: "Sibiu — Piața Mare", en: "Sibiu — Large Square", de: "Sibiu — Großer Ring", fr: "Sibiu — Grande Place" },
    ],
  },
  {
    id: "guide-moldova-monasteries",
    regionKey: "moldova",
    title: { ro: "Mănăstirile pictate din Bucovina", en: "Painted monasteries of Bucovina", de: "Bemalte Klöster der Bukowina", fr: "Monastères peints de Bucovine" },
    summary: {
      ro: "Călătorie de 4 zile prin mănăstirile UNESCO din nordul Moldovei.",
      en: "A 4-day journey through the UNESCO monasteries of northern Moldavia.",
      de: "Eine 4-tägige Reise zu den UNESCO-Klöstern der Nordmoldau.",
      fr: "Un voyage de 4 jours aux monastères UNESCO du nord de la Moldavie.",
    },
    durationDays: 4,
    bestSeason: { ro: "Aprilie–Octombrie", en: "April–October", de: "April–Oktober", fr: "Avril–Octobre" },
    difficulty: "easy",
    highlights: [
      { ro: "Mănăstirea Voroneț", en: "Voroneț Monastery", de: "Kloster Voroneț", fr: "Monastère de Voroneț" },
      { ro: "Mănăstirea Humor", en: "Humor Monastery", de: "Kloster Humor", fr: "Monastère de Humor" },
      { ro: "Mănăstirea Sucevița", en: "Sucevița Monastery", de: "Kloster Sucevița", fr: "Monastère de Sucevița" },
      { ro: "Mănăstirea Moldovița", en: "Moldovița Monastery", de: "Kloster Moldovița", fr: "Monastère de Moldovița" },
    ],
  },
  {
    id: "guide-dobrogea-delta",
    regionKey: "dobrogea",
    title: { ro: "Delta Dunării sălbatică", en: "Wild Danube Delta", de: "Wildes Donaudelta", fr: "Delta sauvage du Danube" },
    summary: {
      ro: "3 zile cu barca prin canalele și satele pescărești deltei.",
      en: "3 days by boat through the delta's channels and fishing villages.",
      de: "3 Tage mit dem Boot durch Kanäle und Fischerdörfer des Deltas.",
      fr: "3 jours en bateau à travers canaux et villages de pêcheurs du delta.",
    },
    durationDays: 3,
    bestSeason: { ro: "Mai–Septembrie", en: "May–September", de: "Mai–September", fr: "Mai–Septembre" },
    difficulty: "easy",
    highlights: [
      { ro: "Tulcea — poarta deltei", en: "Tulcea — gateway to the delta", de: "Tulcea — Tor zum Delta", fr: "Tulcea — porte du delta" },
      { ro: "Murighiol și lacul Rosu", en: "Murighiol and the Red Lake", de: "Murighiol und der Rote See", fr: "Murighiol et le lac Rouge" },
      { ro: "Sfântu Gheorghe — Marea Neagră", en: "Sfântu Gheorghe — Black Sea", de: "Sfântu Gheorghe — Schwarzes Meer", fr: "Sfântu Gheorghe — mer Noire" },
      { ro: "Observare păsări (pelicanii)", en: "Birdwatching (pelicans)", de: "Vogelbeobachtung (Pelikane)", fr: "Observation des oiseaux (pélicans)" },
    ],
  },
  {
    id: "guide-maramures-wood",
    regionKey: "maramures",
    title: { ro: "Țara lemnului din Maramureș", en: "Land of wood in Maramureș", de: "Land des Holzes im Maramureș", fr: "Pays du bois du Maramureș" },
    summary: {
      ro: "4 zile prin satele cu biserici UNESCO și porți sculptate.",
      en: "4 days through villages with UNESCO churches and carved gates.",
      de: "4 Tage durch Dörfer mit UNESCO-Kirchen und geschnitzten Toren.",
      fr: "4 jours à travers villages aux églises UNESCO et portails sculptés.",
    },
    durationDays: 4,
    bestSeason: { ro: "Iunie–Septembrie", en: "June–September", de: "Juni–September", fr: "Juin–Septembre" },
    difficulty: "moderate",
    highlights: [
      { ro: "Sighetul Marmației", en: "Sighetu Marmației", de: "Sighetu Marmației", fr: "Sighetu Marmației" },
      { ro: "Biserici de lemn Ieud și Bârsana", en: "Wooden churches Ieud and Bârsana", de: "Holzkirchen Ieud und Bârsana", fr: "Églises en bois Ieud et Bârsana" },
      { ro: "Cimitirul Vesel Săpânța", en: "Merry Cemetery of Săpânța", de: "Fröhlicher Friedhof Săpânța", fr: "Cimetière joyeux de Săpânța" },
      { ro: "Mocănița — trenul cu aburi", en: "Mocănița — steam train", de: "Mocănița — Dampfzug", fr: "Mocănița — train à vapeur" },
    ],
  },
  {
    id: "guide-muntenia-bucharest",
    regionKey: "muntenia",
    title: { ro: "București și Valea Prahovei", en: "Bucharest and Prahova Valley", de: "Bukarest und Prahova-Tal", fr: "Bucarest et vallée de la Prahova" },
    summary: {
      ro: "3 zile: capitala Belle Époque și munții Bucegi.",
      en: "3 days: the Belle Époque capital and the Bucegi mountains.",
      de: "3 Tage: Belle-Époque-Hauptstadt und das Bucegi-Gebirge.",
      fr: "3 jours : capitale Belle Époque et monts Bucegi.",
    },
    durationDays: 3,
    bestSeason: { ro: "Tot anul", en: "Year-round", de: "Ganzjährig", fr: "Toute l'année" },
    difficulty: "easy",
    highlights: [
      { ro: "Centrul istoric Lipscani", en: "Lipscani old town", de: "Lipscani Altstadt", fr: "Vieux quartier Lipscani" },
      { ro: "Casa Poporului", en: "Palace of Parliament", de: "Parlamentspalast", fr: "Palais du Parlement" },
      { ro: "Sinaia — Castelul Peleș", en: "Sinaia — Peleș Castle", de: "Sinaia — Schloss Peleș", fr: "Sinaia — Château de Peleș" },
      { ro: "Bușteni — Crucea Caraiman", en: "Bușteni — Caraiman Cross", de: "Bușteni — Caraiman-Kreuz", fr: "Bușteni — Croix de Caraiman" },
    ],
  },
  {
    id: "guide-banat-timisoara",
    regionKey: "banat",
    title: { ro: "Timișoara multiculturală", en: "Multicultural Timișoara", de: "Multikulturelles Timișoara", fr: "Timișoara multiculturelle" },
    summary: {
      ro: "2 zile prin cea mai cosmopolită cetate a României.",
      en: "2 days through Romania's most cosmopolitan fortress city.",
      de: "2 Tage durch die kosmopolitischste Festung Rumäniens.",
      fr: "2 jours dans la forteresse la plus cosmopolite de Roumanie.",
    },
    durationDays: 2,
    bestSeason: { ro: "Aprilie–Octombrie", en: "April–October", de: "April–Oktober", fr: "Avril–Octobre" },
    difficulty: "easy",
    highlights: [
      { ro: "Piața Unirii", en: "Union Square", de: "Union-Platz", fr: "Place de l'Union" },
      { ro: "Piața Victoriei", en: "Victory Square", de: "Siegesplatz", fr: "Place de la Victoire" },
      { ro: "Catedrala Mitropolitană", en: "Metropolitan Cathedral", de: "Metropolitankathedrale", fr: "Cathédrale métropolitaine" },
      { ro: "Cartierul Fabric", en: "Fabric district", de: "Fabric-Viertel", fr: "Quartier Fabric" },
    ],
  },
  {
    id: "guide-oltenia-tradition",
    regionKey: "oltenia",
    title: { ro: "Oltenia — tradiție și podgorii", en: "Oltenia — tradition and vineyards", de: "Oltenien — Tradition und Weinberge", fr: "Olténie — tradition et vignobles" },
    summary: {
      ro: "3 zile prin satele oltenesti, mănăstiri și podgorii.",
      en: "3 days through Oltenian villages, monasteries and vineyards.",
      de: "3 Tage durch oltenische Dörfer, Klöster und Weinberge.",
      fr: "3 jours à travers villages oltènes, monastères et vignobles.",
    },
    durationDays: 3,
    bestSeason: { ro: "Mai–Octombrie", en: "May–October", de: "Mai–Oktober", fr: "Mai–Octobre" },
    difficulty: "easy",
    highlights: [
      { ro: "Craiova — Grădina Botanică", en: "Craiova — Botanical Garden", de: "Craiova — Botanischer Garten", fr: "Craiova — Jardin botanique" },
      { ro: "Mănăstirea Horezu (UNESCO)", en: "Horezu Monastery (UNESCO)", de: "Kloster Horezu (UNESCO)", fr: "Monastère de Horezu (UNESCO)" },
      { ro: "Podgoria Drăgășani", en: "Drăgășani vineyard", de: "Weinberg Drăgășani", fr: "Vignoble de Drăgășani" },
      { ro: "Tismana — cea mai veche mănăstire", en: "Tismana — oldest monastery", de: "Tismana — ältestes Kloster", fr: "Tismana — plus ancien monastère" },
    ],
  },
  {
    id: "guide-crisana-oradea",
    regionKey: "crisana",
    title: { ro: "Oradea Art Nouveau și baile termale", en: "Art Nouveau Oradea and thermal baths", de: "Jugendstil Oradea und Thermalbäder", fr: "Oradea Art Nouveau et thermes" },
    summary: {
      ro: "2 zile prin arhitectura secesionistă și stațiuni termale.",
      en: "2 days through Secessionist architecture and thermal resorts.",
      de: "2 Tage durch Sezessions-Architektur und Thermalbäder.",
      fr: "2 jours à travers architecture sécessionniste et thermes.",
    },
    durationDays: 2,
    bestSeason: { ro: "Tot anul", en: "Year-round", de: "Ganzjährig", fr: "Toute l'année" },
    difficulty: "easy",
    highlights: [
      { ro: "Piața Unirii, Oradea", en: "Union Square, Oradea", de: "Union-Platz, Oradea", fr: "Place de l'Union, Oradea" },
      { ro: "Palatul Black Eagle", en: "Black Eagle Palace", de: "Schwarzer-Adler-Palast", fr: "Palais de l'Aigle Noir" },
      { ro: "Băile Felix — ape termale", en: "Băile Felix — thermal waters", de: "Băile Felix — Thermalwasser", fr: "Băile Felix — eaux thermales" },
    ],
  },
];

export const TRAVEL_ROUTES: TravelRoute[] = [
  {
    id: "route-transalpina",
    regionKey: "oltenia",
    name: { ro: "Transalpina — șoseaua regilor", en: "Transalpina — King's Road", de: "Transalpina — Königsstraße", fr: "Transalpina — route des rois" },
    description: {
      ro: "Cea mai înaltă șosea din România (2.145 m), prin Parâng.",
      en: "Romania's highest road (2,145 m), through the Parâng mountains.",
      de: "Rumäniens höchste Straße (2.145 m), durch das Parâng-Gebirge.",
      fr: "La plus haute route de Roumanie (2 145 m), dans les monts Parâng.",
    },
    distanceKm: 148,
    durationDays: 2,
    transport: "car",
    stops: [
      { name: { ro: "Sebeș", en: "Sebeș", de: "Sebeș", fr: "Sebeș" }, lat: 45.96, lng: 23.57 },
      { name: { ro: "Obârșia Lotrului", en: "Obârșia Lotrului", de: "Obârșia Lotrului", fr: "Obârșia Lotrului" }, lat: 45.43, lng: 23.71 },
      { name: { ro: "Vârful Urdele", en: "Urdele Pass", de: "Urdele-Pass", fr: "Col d'Urdele" }, lat: 45.37, lng: 23.75 },
      { name: { ro: "Rânca", en: "Rânca", de: "Rânca", fr: "Rânca" }, lat: 45.29, lng: 23.74 },
      { name: { ro: "Novaci", en: "Novaci", de: "Novaci", fr: "Novaci" }, lat: 45.17, lng: 23.62 },
    ],
  },
  {
    id: "route-transfagarasan",
    regionKey: "muntenia",
    name: { ro: "Transfăgărășan — drumul spre cer", en: "Transfăgărășan — road to the sky", de: "Transfăgărășan — Straße zum Himmel", fr: "Transfăgărășan — route vers le ciel" },
    description: {
      ro: "Una dintre cele mai spectaculoase șosele alpine din lume.",
      en: "One of the most spectacular alpine roads in the world.",
      de: "Eine der spektakulärsten Alpenstraßen der Welt.",
      fr: "L'une des routes alpines les plus spectaculaires du monde.",
    },
    distanceKm: 90,
    durationDays: 1,
    transport: "car",
    stops: [
      { name: { ro: "Curtea de Argeș", en: "Curtea de Argeș", de: "Curtea de Argeș", fr: "Curtea de Argeș" }, lat: 45.15, lng: 24.67 },
      { name: { ro: "Lacul Vidraru", en: "Vidraru Lake", de: "Vidraru-See", fr: "Lac Vidraru" }, lat: 45.36, lng: 24.62 },
      { name: { ro: "Tunelul Capra", en: "Capra Tunnel", de: "Capra-Tunnel", fr: "Tunnel Capra" }, lat: 45.60, lng: 24.63 },
      { name: { ro: "Lacul Bâlea", en: "Bâlea Lake", de: "Bâlea-See", fr: "Lac Bâlea" }, lat: 45.63, lng: 24.63 },
      { name: { ro: "Cascada Bâlea", en: "Bâlea Waterfall", de: "Bâlea-Wasserfall", fr: "Cascade de Bâlea" }, lat: 45.60, lng: 24.62 },
    ],
  },
  {
    id: "route-maramures-steam",
    regionKey: "maramures",
    name: { ro: "Valea Vaserului — mocănița", en: "Vaser Valley — steam train", de: "Vaser-Tal — Dampfzug", fr: "Vallée du Vaser — train à vapeur" },
    description: {
      ro: "Călătorie cu trenul cu aburi prin valea sălbatică Vaser.",
      en: "A steam train journey through the wild Vaser valley.",
      de: "Dampfzugfahrt durch das wilde Vaser-Tal.",
      fr: "Voyage en train à vapeur dans la vallée sauvage du Vaser.",
    },
    distanceKm: 42,
    durationDays: 1,
    transport: "train",
    stops: [
      { name: { ro: "Vișeu de Sus", en: "Vișeu de Sus", de: "Vișeu de Sus", fr: "Vișeu de Sus" }, lat: 47.70, lng: 24.43 },
      { name: { ro: "Novat", en: "Novat", de: "Novat", fr: "Novat" }, lat: 47.66, lng: 24.38 },
      { name: { ro: "Paltin", en: "Paltin", de: "Paltin", fr: "Paltin" }, lat: 47.62, lng: 24.30 },
      { name: { ro: "Făina", en: "Făina", de: "Făina", fr: "Făina" }, lat: 47.60, lng: 24.25 },
    ],
  },
  {
    id: "route-danube-delta",
    regionKey: "dobrogea",
    name: { ro: "Canalele Deltei", en: "Delta channels", de: "Delta-Kanäle", fr: "Canaux du delta" },
    description: {
      ro: "Tur cu barca pe traseul clasic Tulcea — Crisan — Sfântu Gheorghe.",
      en: "Boat tour on the classic Tulcea — Crisan — Sfântu Gheorghe route.",
      de: "Bootsfahrt auf der klassischen Route Tulcea — Crisan — Sfântu Gheorghe.",
      fr: "Excursion en bateau sur la route classique Tulcea — Crisan — Sfântu Gheorghe.",
    },
    distanceKm: 100,
    durationDays: 2,
    transport: "car",
    stops: [
      { name: { ro: "Tulcea", en: "Tulcea", de: "Tulcea", fr: "Tulcea" }, lat: 45.17, lng: 28.82 },
      { name: { ro: "Crisan", en: "Crisan", de: "Crisan", fr: "Crisan" }, lat: 45.15, lng: 29.10 },
      { name: { ro: "Murighiol", en: "Murighiol", de: "Murighiol", fr: "Murighiol" }, lat: 45.10, lng: 29.20 },
      { name: { ro: "Sfântu Gheorghe", en: "Sfântu Gheorghe", de: "Sfântu Gheorghe", fr: "Sfântu Gheorghe" }, lat: 44.91, lng: 29.60 },
    ],
  },
  {
    id: "route-bucegi-hike",
    regionKey: "muntenia",
    name: { ro: "Traseul Sfinx — Babele", en: "Sphinx — Babele trail", de: "Sphinx — Babele Route", fr: "Sentier Sphinx — Babele" },
    description: {
      ro: "Drumetie pe platoul Bucegi la formațiunile stâncoase naturale.",
      en: "Hike on the Bucegi plateau to the natural rock formations.",
      de: "Wanderung auf das Bucegi-Plateau zu den natürlichen Felsformationen.",
      fr: "Randonnée sur le plateau de Bucegi aux formations rocheuses naturelles.",
    },
    distanceKm: 12,
    durationDays: 1,
    transport: "hike",
    stops: [
      { name: { ro: "Bușteni — telecabină", en: "Bușteni — cable car", de: "Bușteni — Seilbahn", fr: "Bușteni — téléphérique" }, lat: 45.42, lng: 25.54 },
      { name: { ro: "Crucea Caraiman", en: "Caraiman Cross", de: "Caraiman-Kreuz", fr: "Croix de Caraiman" }, lat: 45.40, lng: 25.46 },
      { name: { ro: "Sfinxul", en: "The Sphinx", de: "Der Sphinx", fr: "Le Sphinx" }, lat: 45.36, lng: 25.45 },
      { name: { ro: "Babele", en: "Babele", de: "Babele", fr: "Babele" }, lat: 45.35, lng: 25.45 },
    ],
  },
  {
    id: "route-transylvania-medieval",
    regionKey: "transylvania",
    name: { ro: "Circuitul cetăților săsești", en: "Saxon fortified churches circuit", de: "Sachsenkirchen-Rundweg", fr: "Circuit des églises fortifiées saxonnes" },
    description: {
      ro: "Bicicletă prin satele săsești cu biserici fortificate UNESCO.",
      en: "Cycling through Saxon villages with UNESCO fortified churches.",
      de: "Radfahren durch sächsische Dörfer mit UNESCO-Wehrkirchen.",
      fr: "Vélo à travers villages saxons aux églises fortifiées UNESCO.",
    },
    distanceKm: 80,
    durationDays: 3,
    transport: "bike",
    stops: [
      { name: { ro: "Sighișoara", en: "Sighișoara", de: "Sighișoara", fr: "Sighișoara" }, lat: 46.22, lng: 24.79 },
      { name: { ro: "Biertan", en: "Biertan", de: "Biertan", fr: "Biertan" }, lat: 46.14, lng: 24.57 },
      { name: { ro: "Viscri", en: "Viscri", de: "Viscri", fr: "Viscri" }, lat: 46.08, lng: 24.97 },
      { name: { ro: "Prejmer", en: "Prejmer", de: "Prejmer", fr: "Prejmer" }, lat: 45.73, lng: 25.79 },
    ],
  },
];

export function guidesForRegion(key: RegionKey): TravelGuide[] {
  return TRAVEL_GUIDES.filter((g) => g.regionKey === key);
}

export function routesForRegion(key: RegionKey): TravelRoute[] {
  return TRAVEL_ROUTES.filter((r) => r.regionKey === key);
}

export function difficultyLabel(d: TravelGuide["difficulty"], lang: Lang): string {
  const m: Record<string, Record<Lang, string>> = {
    easy: { ro: "Ușor", en: "Easy", de: "Einfach", fr: "Facile" },
    moderate: { ro: "Moderat", en: "Moderate", de: "Mittel", fr: "Modéré" },
    challenging: { ro: "Dificil", en: "Challenging", de: "Anspruchsvoll", fr: "Difficile" },
  };
  return m[d][lang];
}

export function transportLabel(t: TravelRoute["transport"], lang: Lang): string {
  const m: Record<string, Record<Lang, string>> = {
    car: { ro: "Mașină", en: "Car", de: "Auto", fr: "Voiture" },
    train: { ro: "Tren", en: "Train", de: "Zug", fr: "Train" },
    hike: { ro: "Drumetie", en: "Hike", de: "Wanderung", fr: "Randonnée" },
    bike: { ro: "Bicicletă", en: "Bike", de: "Fahrrad", fr: "Vélo" },
  };
  return m[t][lang];
}
