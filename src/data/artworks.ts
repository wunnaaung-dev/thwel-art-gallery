// Single source of truth for the gallery. Edit this list, then run `npm run images`.
// `file` is the photo filename inside /raw. Keep this file free of imports so
// scripts/process-images.mjs can load it directly with Node (type stripping).

export type Artwork = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. "2026-11-28" */
  date: string;
  category: string;
  tags: string[];
  /** Filename inside /raw */
  file: string;
  /** Optional pixel box (of the EXIF-rotated original) to cut out before processing */
  crop?: { left: number; top: number; width: number; height: number };
};

export const artworks: Artwork[] = [
  {
    slug: "heart-for-ko",
    title: "Heart for Ko",
    description: "A pink clay heart standing on a round base, lettered KO with tiny white hearts.",
    date: "2026-12-08",
    category: "Clay",
    tags: ["clay", "heart", "sculpture"],
    file: "photo_2026-12-08_21-44-32.jpg",
    crop: { left: 290, top: 650, width: 1280, height: 1500 },
  },
  {
    slug: "clay-blossom",
    title: "Clay Blossom",
    description: "A five-petal pale pink flower with a bright magenta centre, shaped by hand.",
    date: "2026-12-08",
    category: "Clay",
    tags: ["clay", "flower", "sculpture"],
    file: "photo_2026-12-08_21-44-35.jpg",
    crop: { left: 255, top: 25, width: 1310, height: 1890 },
  },
  {
    slug: "pink-heart",
    title: "Pink Heart",
    description: "A soft, open heart rolled from bright pink clay.",
    date: "2026-12-08",
    category: "Clay",
    tags: ["clay", "heart", "miniature"],
    file: "photo_2026-12-08_21-44-38.jpg",
    crop: { left: 0, top: 560, width: 1245, height: 1590 },
  },
  {
    slug: "lily-in-bloom",
    title: "Lily in Bloom",
    description: "A single open lily in soft graphite, petals curling outward.",
    date: "2026-11-28",
    category: "Flora",
    tags: ["lily", "graphite", "flower"],
    file: "photo_2026-12-06_15-21-39.jpg",
  },
  {
    slug: "two-lilies",
    title: "Two Lilies",
    description: "A pair of lilies, one open and one shaded dark, drawn in pencil.",
    date: "2026-11-12",
    category: "Flora",
    tags: ["lily", "pencil", "study"],
    file: "photo_2026-12-06_15-21-36.jpg",
  },
  {
    slug: "little-buckle",
    title: "Little Buckle",
    description: "A small child concentrating on fastening a sandal strap.",
    date: "2026-10-25",
    category: "Portraits",
    tags: ["child", "pencil", "figure"],
    file: "photo_2026-12-06_15-21-32.jpg",
  },
  {
    slug: "best-friends",
    title: "Best Friends",
    description: "A boy hugging his fluffy puppy close, sketched in soft pencil.",
    date: "2026-10-08",
    category: "Portraits",
    tags: ["child", "dog", "pencil"],
    file: "photo_2026-12-06_15-21-29.jpg",
  },
  {
    slug: "the-officer",
    title: "The Officer",
    description: "Portrait study of a man in a peaked uniform cap.",
    date: "2026-09-20",
    category: "Portraits",
    tags: ["portrait", "pencil", "uniform"],
    file: "photo_2026-12-06_15-21-26.jpg",
  },
  {
    slug: "arabesque",
    title: "Arabesque",
    description: "A ballerina holding an arabesque on pointe, on rose-tinted paper.",
    date: "2026-09-02",
    category: "Portraits",
    tags: ["ballet", "figure", "pencil"],
    file: "photo_2026-12-06_15-21-23.jpg",
  },
  {
    slug: "first-day",
    title: "First Day",
    description: "A girl with a backpack seen from the side, quietly waiting.",
    date: "2026-08-15",
    category: "Portraits",
    tags: ["figure", "pencil", "school"],
    file: "photo_2026-12-06_15-21-20.jpg",
  },
  {
    slug: "curls",
    title: "Curls",
    description: "Profile of a young woman framed by long, flowing curly hair.",
    date: "2026-07-28",
    category: "Portraits",
    tags: ["portrait", "hair", "graphite"],
    file: "photo_2026-12-06_15-21-16.jpg",
  },
  {
    slug: "spiral-windows",
    title: "Spiral Windows",
    description: "Four panels of nested spirals in ink, washed with pastel colour pencil.",
    date: "2026-07-10",
    category: "Geometric",
    tags: ["ink", "spiral", "colour pencil"],
    file: "photo_2026-12-06_15-21-13.jpg",
  },
  {
    slug: "shattered-light",
    title: "Shattered Light",
    description: "Interlocking ink triangles filled with violet, rose and olive watercolour.",
    date: "2026-06-22",
    category: "Geometric",
    tags: ["ink", "watercolour", "triangles"],
    file: "photo_2026-12-06_15-21-09.jpg",
  },
  {
    slug: "desert-bloom",
    title: "Desert Bloom",
    description: "A red flowering plant against a burning yellow sky and dark hills.",
    date: "2026-06-04",
    category: "Flora",
    tags: ["watercolour", "landscape", "flower"],
    file: "photo_2026-12-06_15-21-06.jpg",
  },
  {
    slug: "doorway",
    title: "Doorway",
    description: "A loose, textured doorway of colour built up in sponged layers.",
    date: "2026-05-17",
    category: "Abstract",
    tags: ["texture", "colour", "experimental"],
    file: "photo_2026-12-06_15-21-04.jpg",
  },
  {
    slug: "diamond-mandala",
    title: "Diamond Mandala",
    description: "A tilted square packed with fine ink triangles radiating from the centre.",
    date: "2026-04-29",
    category: "Geometric",
    tags: ["ink", "mandala", "pattern"],
    file: "photo_2026-12-06_15-21-01.jpg",
  },
  {
    slug: "confetti",
    title: "Confetti",
    description: "Bursts of dabbed colour scattered across the page.",
    date: "2026-04-11",
    category: "Abstract",
    tags: ["texture", "colour", "experimental"],
    file: "photo_2026-12-06_15-20-58.jpg",
  },
  {
    slug: "pink-blossoms",
    title: "Pink Blossoms",
    description: "A green branch heavy with pink blossoms, painted on a small black board.",
    date: "2026-03-24",
    category: "Flora",
    tags: ["blossom", "acrylic", "miniature"],
    file: "photo_2026-12-06_15-20-45.jpg",
  },
];
