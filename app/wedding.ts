export const celebrationStarts = "2027-01-26T10:00:00+05:30";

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
  mandap: {
    event: "Day 1 · Mandap Muhurat",
    start: celebrationStarts,
    time: "10:00 am",
    title: "Traditional Indian",
    dressCode: "",
    description: "",
    palette: [],
    outfits: [
      { tag: "Women", name: "Saffron Chanderi saree", image: "saffron-chanderi.webp",
        description: "A fine gold border frames the saffron pleats. Small gold earrings suit the morning ceremony." },
      { tag: "Men", name: "Ivory kurta & ochre stole", image: "ivory-kurta.webp",
        description: "An ochre stole adds colour to an ivory kurta and cream churidar. Wear it loosely over one shoulder." },
    ],
    theme: "mandap",
  },
  carnival: {
    event: "Day 1 · Carnival",
    start: "2027-01-26T12:30:00+05:30",
    time: "12:30 pm",
    title: "Pastel Paradise",
    dressCode: "Pastel Palette",
    description: "Soft and dreamy.",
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
    time: "7:30 pm",
    title: "DJ Night",
    dressCode: "All That Glitters",
    description: "Bring your shimmer and your best dance moves.",
    palette: [
      ["Black", "#26232a"], ["Wine", "#732e4e"], ["Emerald", "#215b4d"],
      ["Midnight blue", "#273351"], ["Gold metallic", "#b59259"], ["Silver metallic", "#b7b3bd"],
    ],
    outfits: [
      { tag: "Women", name: "Sapphire sequin saree", image: "sapphire-saree.webp",
        description: "Blue sequins catch the light as you move. Pin the pallu at the shoulder to keep your hands free for dancing." },
      { tag: "Men", name: "Black sequin bandhgala", image: "black-sequin-bandhgala.webp",
        description: "Tonal sequins add shimmer to the jacket. Pair it with slim black trousers for DJ Night." },
    ],
    theme: "midnight",
  },
  wedding: {
    event: "Day 2 · Wedding",
    start: "2027-01-27T11:30:00+05:30",
    time: "11:30 am",
    title: "The Royal Vows",
    dressCode: "Royal Traditional",
    description: "Think rich colours and timeless grandeur.",
    palette: [],
    outfits: [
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
    time: "8:00 pm",
    title: "Modern Elegance",
    dressCode: "",
    description: "Join us in your best contemporary evening attire.",
    palette: [],
    outfits: [
      { tag: "Women", name: "Emerald satin column gown", image: "emerald-gown.webp",
        description: "The asymmetric neckline leaves room for a pair of earrings. Carry a small clutch for dinner." },
      { tag: "Men", name: "Plum velvet dinner jacket", image: "plum-dinner-jacket.webp",
        description: "Wear the plum jacket with an open-collar white shirt and black trousers for a contemporary evening look." },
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
      { start: celebrationStarts, time: "10:00 am", title: "Ganesh Sthapna / Mandap Muhrat" },
      scheduledCelebration(celebrations.carnival, "Haldi", "Followed by lunch", "A Carnival of Colours"),
      scheduledCelebration(celebrations.sangeet, "Sangeet", "Followed by dinner", "DJ & Dance"),
    ],
  },
  {
    date: "2027-01-27",
    day: "Wednesday, 27 January",
    events: [
      { start: "2027-01-27T09:00:00+05:30", time: "9:00 am", title: "Baraat" },
      scheduledCelebration(celebrations.wedding, "Hastmelap", "Followed by lunch"),
      { start: "2027-01-27T14:30:00+05:30", time: "2:30 pm", title: "Grahshanti" },
      scheduledCelebration(celebrations.gala, "The Grand Finale", "An evening to raise a toast to new beginnings.", "Gala Dinner"),
    ],
  },
];
