export const celebrationStarts = "2027-01-26T13:00:00+05:30";

export const palace = {
  name: "Kesar Bagh Palace",
  city: "Chittorgarh, Rajasthan",
  address: "Village Barada, near Kendriya Vidyalaya",
  postcode: "312001",
  map: "https://www.google.com/maps/search/?api=1&query=Kesar+Bagh+Palace+Chittorgarh+Rajasthan",
  phone: "+918690142444",
};

export const reception = {
  date: "2027-01-31",
  time: "2027-01-31T19:30:00+05:30",
  venue: "Adenium (SUVIK)",
  city: "Bharuch, Gujarat",
  map: "https://www.google.com/maps/search/?api=1&query=Adenium+SUVIK+Bharuch+Gujarat",
};

const celebrations = {
  carnival: {
    event: "Day 1 · Carnival",
    start: celebrationStarts,
    time: "1:00 pm",
    title: "A Carnival of Colours",
    dressCode: "Pastel Paradise",
    description: "Blush, powder blue, lilac, mint, butter yellow and peach. Think dreamy pastels, playful silhouettes and effortless festive glamour.",
    palette: [
      ["Blush", "#dfaeb5"], ["Powder blue", "#aabfd8"], ["Lilac", "#c2aed5"],
      ["Mint", "#a4c6b3"], ["Butter yellow", "#ead28c"], ["Peach", "#e8af94"],
    ],
    outfits: [
      { tag: "Women", name: "Lilac floral lehenga", image: "lilac-lehenga.webp",
        description: "A sheer lilac dupatta picks up the colour of the skirt. Flat juttis keep the look comfortable for the carnival." },
      { tag: "Men", name: "Pistachio kurta & floral waistcoat", image: "pistachio-kurta.webp",
        description: "Wear the floral waistcoat over the pistachio kurta. Ivory trousers keep the palette soft." },
    ],
    theme: "pastel",
  },
  sangeet: {
    event: "Day 1 · Sangeet",
    start: "2027-01-26T19:30:00+05:30",
    time: "7:30 pm onwards",
    title: "Midnight Masquerade",
    dressCode: "Glitz & Glam",
    description: "Black, wine, emerald, midnight blue, metallics and sequins. Bring on the shimmer, sparkle and statement looks.",
    palette: [
      ["Black", "#26232a"], ["Wine", "#732e4e"], ["Emerald", "#215b4d"],
      ["Midnight blue", "#273351"], ["Gold metallic", "#b59259"], ["Silver metallic", "#b7b3bd"],
    ],
    outfits: [
      { tag: "Women", name: "Sapphire sequin saree", image: "sapphire-saree.webp",
        description: "Blue sequins catch the light as you move. Pin the pallu at the shoulder to keep your hands free for dancing." },
      { tag: "Men", name: "Black sequin bandhgala", image: "black-sequin-bandhgala.webp",
        description: "Tonal sequins add shimmer to the jacket. Pair it with slim black trousers for the sangeet." },
    ],
    theme: "midnight",
  },
  wedding: {
    event: "Day 2 · Wedding",
    start: "2027-01-27T11:00:00+05:30",
    time: "11:00 am",
    title: "The Royal Vows",
    dressCode: "Traditional Indian Wear",
    description: "For the Barat and Phere, wear sarees, lehengas, sherwanis or other traditional Indian ensembles.",
    palette: [],
    outfits: [
      { id: "marigold-lehenga", tag: "Women", name: "Marigold gota patti lehenga", image: "marigold-lehenga.webp",
        description: "Gold floral motifs run from the short-sleeved choli to the flared silk skirt. Drape the sheer dupatta over one shoulder to show its embroidered edge." },
      { tag: "Women", name: "Ruby Banarasi saree", image: "ruby-banarasi.webp",
        description: "Drape the gold pallu over one shoulder to show off the weave. Gold jhumkas echo the border." },
      { tag: "Men", name: "Peacock-teal brocade sherwani", image: "teal-sherwani.webp",
        description: "Cream churidar trousers set off the deep teal brocade. A gold pocket square picks up the buttons." },
    ],
    theme: "royal",
  },
  gala: {
    event: "Day 2 · Gala Dinner",
    start: "2027-01-27T20:00:00+05:30",
    time: "8:00 pm onwards",
    title: "The Grand Finale",
    dressCode: "Black Tie Affair",
    description: "Elegant gowns, tuxedos, sophisticated suits and elevated evening wear. Think understated luxury.",
    palette: [],
    outfits: [
      { tag: "Women", name: "Emerald satin column gown", image: "emerald-gown.webp",
        description: "The asymmetric neckline leaves room for a pair of earrings. Carry a small clutch for dinner." },
      { tag: "Men", name: "Plum velvet dinner jacket", image: "plum-dinner-jacket.webp",
        description: "Wear the plum jacket with a white dress shirt, black bow tie and black trousers." },
    ],
    theme: "gala",
  },
};

export const wardrobe = Object.values(celebrations);

type WeddingEvent = {
  time: string;
  start: string;
  title: string;
  ceremony?: string;
  note?: string;
};

function scheduledCelebration(
  celebration: (typeof wardrobe)[number],
  ceremony: string,
  note?: string,
  title = celebration.title,
): WeddingEvent {
  const { start, time } = celebration;
  return { start, time, title, ceremony, note };
}

export const weddingDays: { date: string; day: string; events: WeddingEvent[] }[] = [
  {
    date: "2027-01-26",
    day: "Tuesday, 26 January",
    events: [
      scheduledCelebration(celebrations.carnival, "Haldi", "Followed by lunch"),
      scheduledCelebration(celebrations.sangeet, "Sangeet", "Followed by dinner"),
    ],
  },
  {
    date: "2027-01-27",
    day: "Wednesday, 27 January",
    events: [
      { start: "2027-01-27T09:00:00+05:30", time: "9:00 am", title: "Barat & Toran" },
      scheduledCelebration(celebrations.wedding, "Phere", "Followed by lunch"),
      { start: "2027-01-27T14:30:00+05:30", time: "2:30 pm", title: "Grah Shanti" },
      scheduledCelebration(celebrations.gala, "The Grand Finale", "An evening to raise a toast to new beginnings.", "Gala Dinner"),
    ],
  },
];
