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
  "24000": "Périgueux",
  "24100": "Bergerac",
  "24112": "Bergerac",
  "24130": "Prigonrieux",
  "24150": "Lalinde",
  "24200": "Sarlat",
  "24240": "Sigoulès",
  "24300": "Nontron",
  "24380": "Vergt",
  "24400": "Mussidan",
  "24500": "Eymet",
  "24520": "Mouleydier",
  "24600": "Ribérac",
  "24680": "Gardonne",
  "24750": "Trélissac",
};

export const towns = [
  "Bergerac", "Creysse", "Prigonrieux", "Mouleydier", "Lembras", "Gardonne", "La Force",
  "Lamonzie-Saint-Martin", "Lalinde", "Sigoulès", "Eymet", "Mussidan", "Périgueux",
  "Sarlat", "Ribérac", "Vergt",
];
