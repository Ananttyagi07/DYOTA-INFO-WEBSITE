// Self-hosted stock photos (Unsplash License: free for commercial use, no attribution required; credited on /credits anyway).
// Files are in public/photos. Add a photo: drop a jpg there and add a row here.
export type PhotoKey =
  | "dc-racks" | "earth-night" | "city" | "phone" | "circuit" | "classroom" | "planning" | "network-cables" | "circuit-glass"
  | "analytics" | "iot-wiring" | "learner" | "hardware-repair" | "code-react" | "blockchain" | "cloud-cubes" | "ai";

export const PHOTOS: Record<PhotoKey, { w: number; h: number; alt: string; unsplash: string }> = {
  "dc-racks": { w: 1800, h: 1010, alt: "Rows of server racks with glowing cables in a data centre", unsplash: "1558494949-ef010cbdcc31" },
  "earth-night": { w: 1800, h: 1198, alt: "Earth at night with city lights seen from space", unsplash: "1451187580459-43490279c0fa" },
  city: { w: 1800, h: 1200, alt: "City skyline at sunset between tall buildings", unsplash: "1480714378408-67cf0d13bc1b" },
  phone: { w: 1800, h: 1200, alt: "Smartphone showing a screen of app icons", unsplash: "1512941937669-90a1b58e7e9c" },
  circuit: { w: 1800, h: 1200, alt: "Close-up of a circuit board with chips and components", unsplash: "1518770660439-4636190af475" },
  classroom: { w: 1800, h: 1200, alt: "Trainer presenting to a seated class in a training room", unsplash: "1524178232363-1fb2b075b655" },
  planning: { w: 1800, h: 1200, alt: "Hand pinning notes on a planning wall of diagrams", unsplash: "1531403009284-440f080d1e12" },
  "network-cables": { w: 1800, h: 1200, alt: "Blue and grey network cables plugged into a patch panel", unsplash: "1544197150-b99a580bb7a8" },
  "circuit-glass": { w: 1800, h: 1201, alt: "Glowing circuit diagram on a glass panel", unsplash: "1550751827-4bd374c3f58b" },
  analytics: { w: 1800, h: 1200, alt: "Laptop showing analytics charts", unsplash: "1551288049-bebda4e38f71" },
  "iot-wiring": { w: 1800, h: 1200, alt: "Electronics board with colourful wiring on a desk", unsplash: "1558346490-a72e53ae2d4f" },
  learner: { w: 1800, h: 1202, alt: "Person working on a blue laptop at a table", unsplash: "1573164713714-d95e436ab8d6" },
  "hardware-repair": { w: 1800, h: 1201, alt: "Hands repairing electronic hardware", unsplash: "1581092918056-0c4c3acd3789" },
  "code-react": { w: 1800, h: 1200, alt: "Code editor beside a React logo", unsplash: "1633356122544-f134324a6cee" },
  blockchain: { w: 1800, h: 1013, alt: "Network of linked glowing cubes", unsplash: "1639322537228-f710d846310a" },
  "cloud-cubes": { w: 1800, h: 1013, alt: "Cluster of connected cubes forming a cloud of data", unsplash: "1639762681485-074b7f938ba0" },
  ai: { w: 1800, h: 1013, alt: "Large blue letters AI over flowing lines", unsplash: "1677442136019-21780ecad995" },
};

export const photoSrc = (k: PhotoKey) => `/photos/${k}.jpg`;

const POOL: PhotoKey[] = ["dc-racks", "code-react", "cloud-cubes", "circuit-glass", "analytics", "network-cables", "ai", "planning"];
const BY_WORD: [RegExp, PhotoKey][] = [
  [/kube/i, "blockchain"], [/ansible/i, "iot-wiring"], [/devops|ci\/cd/i, "circuit"], [/python|program|code|software|web|dev/i, "code-react"],
  [/\bai\b|ml\b|automation/i, "ai"], [/secur|cyber/i, "circuit-glass"], [/network|noc/i, "network-cables"], [/linux|server|infra/i, "dc-racks"],
  [/cloud|aws|azure/i, "cloud-cubes"], [/data|analytic/i, "analytics"], [/career|learn|train|course/i, "learner"], [/consult|strategy|plan/i, "planning"],
];
/** Pick a fitting photo for anything without its own (admin-made courses and posts): by keyword, else stable by seed. */
export function photoFor(...hints: string[]): PhotoKey {
  const text = hints.join(" ");
  for (const [re, k] of BY_WORD) if (re.test(text)) return k;
  let h = 0; for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return POOL[h % POOL.length];
}
