// All content lives here — change the name, dishes, prices and photos in one place.
// Photos are from Unsplash. Replace them with the restaurant's own photos (put them in /public and use "/my-photo.jpg").

const u = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const BRAND = {
  name: "Vaasanai",
  tagline: "Taste of Tamil Nadu",
  city: "Chennai",
  since: 2014,
  phone: "+91 98765 43210",
  email: "hello@vaasanai.in",
  address: "12, Kamarajar Salai, Mylapore, Chennai 600004",
  hours: [
    ["Mon – Thu", "12:00 – 15:30 · 19:00 – 23:00"],
    ["Fri – Sun", "12:00 – 16:00 · 19:00 – 23:30"],
  ],
};

// Mobile hero design: "poster" | "stack" | "plate"
export const MOBILE_HERO = "poster";

export const IMAGES = {
  heroPlate: u("photo-1585937421612-70a008356fbe", 1000),
  about1: u("photo-1517248135467-4c7edcad34c4", 900),
  about2: u("photo-1565557623262-b51c2513a641", 700),
  banner: u("photo-1596797038530-2c107229654b", 1800),
  heroDishes: [
    u("photo-1589302168068-964664d93dc0", 160),
    u("photo-1630383249896-424e482df921", 160),
    u("photo-1509042239860-f550ce710b93", 160),
  ],
};

export const INSTA = [
  { img: u("photo-1589302168068-964664d93dc0", 500), hue: 34 },
  { img: u("photo-1630383249896-424e482df921", 500), hue: 40 },
  { img: u("photo-1414235077428-338989a2e8c0", 500), hue: 30 },
  { img: u("photo-1509042239860-f550ce710b93", 500), hue: 26 },
  { img: u("photo-1585937421612-70a008356fbe", 500), hue: 16 },
  { img: u("photo-1488477181946-6428a0291777", 500), hue: 48 },
  { img: u("photo-1555396273-367ea4eb4db5", 500), hue: 45 },
  { img: u("photo-1544145945-f90425340c7e", 500), hue: 0 },
];

export const CATEGORIES = ["Starters", "Mains", "Biryani", "Desserts", "Drinks"];

export const MENU = [
  { cat: "Starters", name: "Chettinad Pepper Chicken", desc: "Black pepper, curry leaves, slow-roasted kalpasi masala.", price: 320, veg: false, tag: "Spicy", hue: 18, img: u("photo-1610057099443-fde8c4d50f91", 400) },
  { cat: "Starters", name: "Gobi 65", desc: "Crisp cauliflower, Kashmiri chilli, fried curry leaves.", price: 220, veg: true, hue: 12, img: u("photo-1601050690597-df0568f70950", 400) },
  { cat: "Starters", name: "Kola Urundai", desc: "Minced mutton balls with fennel, coconut & green chilli.", price: 280, veg: false, hue: 25, img: u("photo-1567188040759-fb8a883dc6d8", 400) },
  { cat: "Starters", name: "Paneer Tikka Kizhi", desc: "Tandoor paneer steamed in banana-leaf parcels.", price: 260, veg: true, tag: "New", hue: 40, img: u("photo-1599487488170-d11ec9c172f0", 400) },

  { cat: "Mains", name: "Karaikudi Mutton Curry", desc: "Tender mutton in a roasted coconut & 18-spice gravy.", price: 420, veg: false, tag: "Chef's pick", hue: 14, img: u("photo-1585937421612-70a008356fbe", 400) },
  { cat: "Mains", name: "Meen Kuzhambu", desc: "Seer fish simmered in tangy tamarind & gingelly oil.", price: 380, veg: false, hue: 8, img: u("photo-1565557623262-b51c2513a641", 400) },
  { cat: "Mains", name: "Ghee Roast Dosa", desc: "Paper-thin, golden, with three chutneys & sambar.", price: 180, veg: true, hue: 38, img: u("photo-1630383249896-424e482df921", 400) },
  { cat: "Mains", name: "Parotta & Veg Salna", desc: "Flaky layered parotta with a peppery vegetable salna.", price: 240, veg: true, hue: 30, img: u("photo-1606491956689-2ea866880c84", 400) },

  { cat: "Biryani", name: "Dindigul Mutton Biryani", desc: "Seeraga samba rice, pepper-forward, dum cooked.", price: 450, veg: false, tag: "Bestseller", hue: 32, img: u("photo-1589302168068-964664d93dc0", 400) },
  { cat: "Biryani", name: "Ambur Chicken Biryani", desc: "Chilli-paste marinade, short-grain rice, onion raita.", price: 360, veg: false, hue: 22, img: u("photo-1563379091339-03b21ab4a4f8", 400) },
  { cat: "Biryani", name: "Mushroom Biryani", desc: "Button mushrooms, mint, fried shallots, brinjal curry.", price: 280, veg: true, hue: 44, img: u("photo-1642821373181-696a54913e93", 400) },

  { cat: "Desserts", name: "Elaneer Payasam", desc: "Chilled tender coconut, coconut milk & cardamom.", price: 180, veg: true, hue: 48, img: u("photo-1488477181946-6428a0291777", 400) },
  { cat: "Desserts", name: "Filter Coffee Tiramisu", desc: "Kumbakonam decoction-soaked layers, mascarpone.", price: 240, veg: true, tag: "New", hue: 26, img: u("photo-1571877227200-a0d98ea607e9", 400) },
  { cat: "Desserts", name: "Madurai Jigarthanda", desc: "Almond gum, nannari syrup, slow-reduced milk & ice cream.", price: 160, veg: true, hue: 340, img: u("photo-1551024601-bec78aea704b", 400) },

  { cat: "Drinks", name: "Nannari Sherbet", desc: "Sarsaparilla root syrup, lime, crushed ice.", price: 120, veg: true, hue: 0, img: u("photo-1544145945-f90425340c7e", 400) },
  { cat: "Drinks", name: "Kumbakonam Filter Coffee", desc: "Brass dabara, frothed by hand, 80:20 chicory.", price: 90, veg: true, hue: 28, img: u("photo-1509042239860-f550ce710b93", 400) },
  { cat: "Drinks", name: "Panakam Mojito", desc: "Jaggery, dry ginger, cardamom, mint & soda.", price: 150, veg: true, hue: 90, img: u("photo-1514362545857-3bc16c4c7d1b", 400) },
];

export const SPECIALS = [
  { name: "Chettinad Feast Platter", desc: "Six signature curries, appam, idiyappam and a bowl of kuzhi paniyaram for the table.", price: 1450, hue: 18, img: u("photo-1504674900247-0877df9cc836", 900) },
  { name: "Banana Leaf Saapadu", desc: "Twenty-one items served the traditional way — Sunday lunches only.", price: 650, hue: 95, img: u("photo-1540189549336-e6e99c3679fe", 900) },
  { name: "Dindigul Biryani Handi", desc: "A sealed clay handi for four, opened at your table.", price: 1600, hue: 34, img: u("photo-1589302168068-964664d93dc0", 900) },
  { name: "Nandu Masala", desc: "Pulicat lake crab, hand-pounded masala, shallots & pepper.", price: 890, hue: 6, img: u("photo-1565557623262-b51c2513a641", 900) },
];

export const TESTIMONIALS = [
  { quote: "The Karaikudi mutton curry tastes exactly like my paati's kitchen. I drive 40 minutes for it every month.", name: "Priya Raman", place: "Adyar" },
  { quote: "Beautiful space, warm service, and that Jigarthanda… we celebrated our anniversary here and it was perfect.", name: "Arun & Divya", place: "Anna Nagar" },
  { quote: "Best Dindigul biryani outside Dindigul. The handi opening at the table is pure theatre.", name: "Karthik S.", place: "Velachery" },
  { quote: "Brought colleagues from Bangalore — they still talk about the banana leaf lunch.", name: "Meera Iyer", place: "T. Nagar" },
];

export const GALLERY = [
  { img: u("photo-1414235077428-338989a2e8c0", 900), label: "The dining hall", span: "md:col-span-2 md:row-span-2", hue: 30 },
  { img: u("photo-1589302168068-964664d93dc0", 600), label: "Dum biryani", span: "", hue: 34 },
  { img: u("photo-1509042239860-f550ce710b93", 600), label: "Filter coffee", span: "", hue: 26 },
  { img: u("photo-1556910103-1c02745aae4d", 600), label: "In the kitchen", span: "md:row-span-2", hue: 12 },
  { img: u("photo-1555396273-367ea4eb4db5", 600), label: "Courtyard seating", span: "", hue: 45 },
  { img: u("photo-1585937421612-70a008356fbe", 600), label: "Chettinad curry", span: "", hue: 16 },
  { img: u("photo-1552566626-52f8b828add9", 900), label: "Private dining", span: "col-span-2", hue: 22 },
];

export const MARQUEE = [
  "Dindigul Biryani", "Chettinad Chicken", "Ghee Roast Dosa", "Meen Kuzhambu",
  "Jigarthanda", "Filter Coffee", "Kola Urundai", "Elaneer Payasam",
];
