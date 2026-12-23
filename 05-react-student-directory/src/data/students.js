const createAvatar = (initials, startColor, endColor) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${startColor}"/>
        <stop offset="100%" stop-color="${endColor}"/>
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="64" fill="url(#bg)"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
      fill="#ffffff" font-family="system-ui, -apple-system, sans-serif"
      font-size="44" font-weight="700" letter-spacing="1">${initials}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const INITIAL_STUDENTS = [
  {
    id: "BOOT-2026-001",
    name: "Hana Tesfaye",
    email: "hana.tesfaye@astu-bootcamp.dev",
    course: "Frontend Development (React)",
    avatar: createAvatar("HT", "#0284c7", "#38bdf8"),
  },
  {
    id: "BOOT-2026-002",
    name: "Dawit Bekele",
    email: "dawit.bekele@astu-bootcamp.dev",
    course: "Full-Stack Web Engineering",
    avatar: createAvatar("DB", "#4f46e5", "#818cf8"),
  },
  {
    id: "BOOT-2026-003",
    name: "Meron Girma",
    email: "meron.girma@astu-bootcamp.dev",
    course: "Backend & API Development",
    avatar: createAvatar("MG", "#0d9488", "#2dd4bf"),
  },
  {
    id: "BOOT-2026-004",
    name: "Samuel Alemu",
    email: "samuel.alemu@astu-bootcamp.dev",
    course: "UI/UX Design & CSS Systems",
    avatar: createAvatar("SA", "#d97706", "#fbbf24"),
  },
  {
    id: "BOOT-2026-005",
    name: "Sara Mekonnen",
    email: "sara.mekonnen@astu-bootcamp.dev",
    course: "Frontend Development (React)",
    avatar: createAvatar("SM", "#db2777", "#f472b6"),
  },
  {
    id: "BOOT-2026-006",
    name: "Yonas Tadesse",
    email: "yonas.tadesse@astu-bootcamp.dev",
    course: "Algorithms & Data Structures",
    avatar: createAvatar("YT", "#7c3aed", "#c084fc"),
  },
  {
    id: "BOOT-2026-007",
    name: "Betelhem Dereje",
    email: "betelhem.dereje@astu-bootcamp.dev",
    course: "Full-Stack Web Engineering",
    avatar: createAvatar("BD", "#059669", "#34d399"),
  },
  {
    id: "BOOT-2026-008",
    name: "Elias Hailu",
    email: "elias.hailu@astu-bootcamp.dev",
    course: "Backend & API Development",
    avatar: createAvatar("EH", "#e11d48", "#fb7185"),
  },
];
