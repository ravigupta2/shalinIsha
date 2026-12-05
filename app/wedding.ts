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
      { tag: "Women", name: "Banarasi saree", image: "royal-women.webp",
        description: "Pair a Banarasi saree with gold earrings for the morning ceremony." },
      { tag: "Men", name: "Kurta with a Nehru jacket", image: "pastel-men.webp",
        description: "Wear a kurta with a floral Nehru jacket and juttis." },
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
      { tag: "Women", name: "Blush floral lehenga",
        description: "Wear a blush floral lehenga with a light dupatta and delicate earrings. Flat juttis make it easy to move between carnival stalls." },
      { tag: "Men", name: "Mint kurta & floral Nehru jacket",
        description: "Layer a powder-blue floral Nehru jacket over a mint kurta. Finish with pale trousers and soft leather juttis." },
    ],
    theme: "pastel",
  },
  sangeet: {
    event: "Day 1 · Sangeet",
    start: "2027-01-26T19:30:00+05:30",
    time: "7:30 pm onwards",
    title: "DJ Night",
    dressCode: "All That Glitters",
    description: "Bring your shimmer and your best dance moves.",
    palette: [
      ["Black", "#26232a"], ["Wine", "#732e4e"], ["Emerald", "#215b4d"],
      ["Midnight blue", "#273351"], ["Gold metallic", "#b59259"], ["Silver metallic", "#b7b3bd"],
    ],
    outfits: [
      { tag: "Women", name: "Emerald sequin saree",
        description: "An emerald sequin saree catches the light on the dance floor. Pin the pallu at the shoulder and pair it with statement earrings." },
      { tag: "Men", name: "Midnight velvet bandhgala",
        description: "Wear a midnight-blue velvet bandhgala with dark tailored trousers. A metallic brooch adds a glint under the stage lights." },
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
      { tag: "Women", name: "Garnet Banarasi saree",
        description: "Let the gold motifs of a garnet Banarasi silk saree take centre stage. Gold jhumkas and a stack of bangles complement the weave." },
      { tag: "Men", name: "Brocade sherwani",
        description: "Pair an ivory brocade sherwani with a maroon stole draped over one shoulder. Embroidered mojaris pick up the detailing at the collar." },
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
      { tag: "Women", name: "Champagne satin gown",
        description: "A floor-length champagne satin gown needs little embellishment. Carry a small evening clutch and add a pair of drop earrings." },
      { tag: "Men", name: "Black dinner tuxedo",
        description: "A black tuxedo, crisp white dress shirt and black bow tie make a classic dinner look. Finish with polished black shoes." },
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
      scheduledCelebration(celebrations.carnival, "Haldi Carnival", "Followed by lunch"),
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
      scheduledCelebration(celebrations.gala, "Gala Dinner", "An evening to raise a toast to new beginnings.", "An Evening to Remember"),
    ],
  },
];
