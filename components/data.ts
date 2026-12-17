// À remplacer par les infos du client
export const BRAND = { a: "Clim", b: "Co", full: "Clim & Co" };
export const PHONE = "06 00 00 00 00";
export const PHONE_TEL = "+33600000000";
export const PHONE_SMS = "0600000000";

export const services = [
  { tag: "Été au frais", title: "Clim dans une pièce", text: "Pose d'un climatiseur réversible : il rafraîchit l'été et chauffe l'hiver.", from: 1490, icon: "split" },
  { tag: "Toute la maison", title: "Clim multi-pièces", text: "Un seul groupe dehors, une unité par pièce. Chaque pièce à sa température.", from: 3490, icon: "multi" },
  { tag: "Économies", title: "Pompe à chaleur", text: "Remplacement de chaudière fioul ou gaz par une pompe à chaleur air/eau.", from: 8900, icon: "pump" },
  { tag: "Discret", title: "Clim gainable", text: "Invisible : tout passe dans les combles, seules les grilles se voient.", from: 6900, icon: "wind" },
  { tag: "Chaque année", title: "Entretien", text: "Nettoyage des filtres, contrôle du gaz et des performances.", from: 120, icon: "filter" },
  { tag: "Panne", title: "Dépannage", text: "Clim qui ne refroidit plus, qui fuit ou qui fait du bruit : on trouve et on répare.", from: 150, icon: "wrench" },
] as const;

export type Job = {
  id: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  base: number;
  step: number;
  fmt?: (n: number) => string;
};

export const jobs: Job[] = [
  { id: "mono", label: "Clim 1 pièce", unit: "Surface de la pièce (m²)", min: 10, max: 50, base: 1490, step: 20 },
  { id: "multi", label: "Multi-pièces", unit: "Nombre de pièces", min: 2, max: 5, base: 3490, step: 1100 },
  { id: "pac", label: "Pompe à chaleur", unit: "Surface chauffée (m²)", min: 60, max: 200, base: 8900, step: 35 },
  { id: "gainable", label: "Gainable", unit: "Surface (m²)", min: 50, max: 150, base: 6900, step: 45 },
  { id: "entretien", label: "Entretien", unit: "Unités intérieures", min: 1, max: 6, base: 120, step: 40 },
  { id: "depannage", label: "Dépannage", unit: "Appareils en panne", min: 1, max: 3, base: 150, step: 90 },
];


export const zones: Record<string, string> = {
  "13080": "Luynes",
  "13090": "Aix-en-Provence",
  "13100": "Aix-en-Provence",
  "13120": "Gardanne",
  "13122": "Ventabren",
  "13290": "Les Milles",
  "13320": "Bouc-Bel-Air",
  "13390": "Auriol",
  "13410": "Lambesc",
  "13510": "Éguilles",
  "13530": "Trets",
  "13540": "Puyricard",
  "13560": "Sénas",
  "13590": "Meyreuil",
  "13610": "Le Puy-Sainte-Réparade",
  "13710": "Fuveau",
  "13770": "Venelles",
  "13840": "Rognes",
  "13880": "Velaux",
};

export const towns = [
  "Aix-en-Provence", "Les Milles", "Luynes", "Puyricard", "Venelles", "Éguilles", "Meyreuil",
  "Gardanne", "Bouc-Bel-Air", "Fuveau", "Trets", "Rognes", "Lambesc", "Ventabren", "Velaux",
  "Le Puy-Sainte-Réparade", "Marseille",
];
