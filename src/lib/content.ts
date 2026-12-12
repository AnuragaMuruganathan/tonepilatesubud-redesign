// All copy is taken from tonepilatesubud.com and shortened.

export const BOOK_URL = "https://tone-pilates.rezerv.co/timetable";
export const WHATSAPP_URL = "https://api.whatsapp.com/send/?phone=6281325127406&text&type=phone_number&app_absent=0";
export const EMAIL = "tonespilates@gmail.com";
export const PHONE = "081-325-127-406";
export const INSTAGRAM_URL = "https://www.instagram.com/tone_ubud";
export const TIKTOK_URL = "https://www.tiktok.com/@tone_ubud";
export const MAP_QUERY = "A Working Space Peliatan, Kabupaten Gianyar, Bali";
export const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&t=m&z=17&output=embed&iwloc=near`;
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

export const NAV = [
  { id: "experience", label: "Experience" },
  { id: "classes", label: "Classes" },
  { id: "instructors", label: "Instructors" },
  { id: "packages", label: "Packages" },
  { id: "rules", label: "House rules" },
  { id: "location", label: "Location" },
] as const;


export const FORMATS = [
  {
    key: "private",
    title: "Private",
    image: "ring-reformer",
    figure: "fig-private",
  },
  {
    key: "duet",
    title: "Duet",
    image: "duo-kneel",
    figure: "fig-duet",
  },
  {
    key: "group",
    title: "Group",
    image: "arms-wide",
    figure: "fig-group",
  },
] as const;

export const LEVELS = [
  {
    name: "Beginner",
    image: "pink-stretch",
    note: "Start here for your first 3–5 sessions.",
  },
  {
    name: "All levels",
    image: "bw-hands",
    note: "After 5 Beginner classes.",
  },
  {
    name: "Intermediate",
    image: "pink-ring",
    note: "After 5 Beginner and 5 All levels classes.",
  },
  {
    name: "Booty",
    image: "bw-bridge",
    note: "After 5 Beginner classes.",
  },
  {
    name: "Sweat",
    image: "pink-silhouette",
    note: "After 5 Beginner classes.",
  },
] as const;

export const INSTRUCTORS = [
  {
    name: "Dita Devinta",
    image: "dita",
    credentials: ["Functional Anatomy by STOTT", "STOTT Intensive Reformer Trained"],
  },
  {
    name: "Natasya",
    image: "natasya",
    credentials: ["STOTT Intensive Reformer Trained"],
  },
  {
    name: "Dea Elysia",
    image: "dea",
    credentials: ["BASI Mat Teacher Training, 2024", "BASI Comprehensive Global Program, 2025"],
  },
] as const;

export type PriceRow = { qty: string; price: string; was?: string; valid: string };
export type Board = { title: string; level?: string; tags: string[]; rows: PriceRow[] };

export const FIRST_FLOW: PriceRow[] = [
  { qty: "1 class", price: "200K", was: "250K", valid: "1 month" },
  { qty: "3 classes", price: "550K", was: "650K", valid: "1 month" },
  { qty: "6 classes", price: "1100K", was: "1300K", valid: "1 month" },
];

export const BOARDS: Board[][] = [
  [
    {
      title: "Group Reformer",
      tags: ["Non-shareable", "All Reformer classes"],
      rows: [
        { qty: "1 class", price: "250K", valid: "1 month" },
        // As on the original site. It conflicts with First Flow's "normal 650K": flagged to the client.
        { qty: "3 classes", price: "350K", valid: "1 month" },
        { qty: "6 classes", price: "1300K", valid: "2 months" },
        { qty: "10 classes", price: "2000K", valid: "2 months" },
        { qty: "20 classes", price: "4000K", valid: "3 months" },
      ],
    },
  ],
  [
    {
      title: "Duet Reformer",
      tags: ["Shareable", "Junior instructor"],
      rows: [
        { qty: "1 class", price: "800K", valid: "1 month" },
        { qty: "5 classes", price: "3500K", valid: "2 months" },
      ],
    },
    {
      title: "Private Reformer",
      tags: ["Non-shareable", "Junior instructor"],
      rows: [
        { qty: "1 class", price: "600K", valid: "1 month" },
        { qty: "3 classes", price: "2700K", valid: "2 months" },
      ],
    },
  ],
  [
    {
      title: "Private Cadillac",
      level: "Senior instructor",
      tags: ["Non-shareable", "All Cadillac classes"],
      rows: [
        { qty: "1 class", price: "750K", valid: "1 month" },
        { qty: "3 classes", price: "3500K", valid: "2 months" },
      ],
    },
    {
      title: "Private Cadillac",
      level: "Junior instructor",
      tags: ["Non-shareable", "All Cadillac classes"],
      rows: [
        { qty: "1 class", price: "600K", valid: "1 month" },
        { qty: "3 classes", price: "2700K", valid: "2 months" },
      ],
    },
  ],
];

export const RULES = [
  { title: "Grip socks", text: "Required on the Reformer." },
  { title: "5-minute rule", text: "Doors close 5 minutes in." },
  { title: "Cancellation", text: "12 hours’ notice, please." },
  { title: "No-show", text: "Still counts as a class." },
  { title: "Respect", text: "A welcoming space for all." },
];

