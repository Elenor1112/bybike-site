import type { L10n } from "@/i18n/config";

// Every option below mirrors the live "byBike Catering Form" (Google Forms), extracted from
// its FB_PUBLIC_LOAD_DATA_. `form` holds the EXACT option text Google expects on submit
// (typos included); `label` is the cleaned-up text we show people.

export type EventIcon = "wave" | "cake" | "rings" | "briefcase" | "diamond" | "rattle" | "people" | "henna";
export const eventTypes: { id: string; form: string; label: L10n; icon: EventIcon }[] = [
  { id: "corporate", form: "corporate", label: { en: "Corporate", ar: "فعالية شركة" }, icon: "briefcase" },
  { id: "wedding", form: "wedding", label: { en: "Wedding", ar: "فرح" }, icon: "rings" },
  { id: "engagement", form: "engagement", label: { en: "Engagement", ar: "خطوبة" }, icon: "diamond" },
  { id: "gathering", form: "Gathering", label: { en: "Gathering", ar: "لمّة" }, icon: "people" },
  { id: "birthday", form: "Birthday", label: { en: "Birthday", ar: "عيد ميلاد" }, icon: "cake" },
  { id: "henna", form: "Henna", label: { en: "Henna night", ar: "ليلة حنة" }, icon: "henna" },
  { id: "baby-shower", form: "baby shower", label: { en: "Baby shower", ar: "بيبي شاور" }, icon: "rattle" },
  { id: "beach", form: "Beach Event", label: { en: "Beach event", ar: "حفلة على البحر" }, icon: "wave" },
];

export const areas: { id: string; form: string; label: L10n; x: number; y: number }[] = [
  // x/y are positions on the stylised map (viewBox 0 0 1000 620).
  { id: "october", form: "6th of October", label: { en: "6th of October", ar: "٦ أكتوبر" }, x: 150, y: 250 },
  { id: "giza", form: "Giza", label: { en: "Giza", ar: "الجيزة" }, x: 250, y: 285 },
  { id: "maadi", form: "Maadi", label: { en: "Maadi", ar: "المعادي" }, x: 330, y: 320 },
  { id: "fifth", form: "5th Settlement", label: { en: "5th Settlement", ar: "التجمع الخامس" }, x: 430, y: 270 },
  { id: "shorouk", form: "ElShourok", label: { en: "El Shorouk", ar: "الشروق" }, x: 475, y: 195 },
  { id: "sokhna", form: "ElSokhna", label: { en: "El Sokhna", ar: "العين السخنة" }, x: 640, y: 390 },
  { id: "sinai", form: "Sinai", label: { en: "Sinai", ar: "سيناء" }, x: 860, y: 470 },
  { id: "other", form: "Other", label: { en: "Other", ar: "مكان آخر" }, x: -1, y: -1 },
];

export type StationItem = { id: string; form: string; label: L10n; hint?: L10n };
export type Station = {
  id: string;
  entry: string; // Google Form entry id for this checkbox group
  title: L10n;
  image: string; // byBike's own station banner from the form
  tone: "sun" | "pink";
  items: StationItem[];
};

const i = (id: string, form: string, en: string, ar: string, hint?: [string, string]): StationItem => ({
  id,
  form,
  label: { en, ar },
  hint: hint ? { en: hint[0], ar: hint[1] } : undefined,
});

export const stations: Station[] = [
  {
    id: "american",
    entry: "1180820044",
    title: { en: "American", ar: "أمريكاني" },
    image: "/media/form/station-american.webp",
    tone: "sun",
    items: [
      i("fries", "Fries", "Fries", "بطاطس"),
      i("burger", "Burger happy buns", "Burger on happy buns", "برجر هابي بنز"),
      i("bbq-burger", "BBQ Burger happy buns", "BBQ burger on happy buns", "برجر باربكيو هابي بنز"),
      i("mushroom-burger", "Mushrmito Burger happy buns", "Mushroom burger on happy buns", "برجر مشروم هابي بنز"),
      i("tenders", "Chiki me tenders", "Chiki Me tenders", "تشيكي مي تندرز"),
      i("buffalo", "Buffalo Chicken Sandwich", "Buffalo chicken sandwich", "ساندوتش فراخ بافلو"),
      i("hotdogs", "Hotdogs", "Hot dogs", "هوت دوج"),
      i("shrimp-sandwich", "Fried Shrimps Sandwich", "Fried shrimp sandwich", "ساندوتش جمبري مقلي"),
      i("cheesy-fries", "Chessy Fries", "Cheesy fries", "بطاطس بالجبنة"),
      i("chili-fries", "Chili Chesse Fries", "Chili cheese fries", "بطاطس تشيلي تشيز"),
      i("batata-fries", "Batata Fries", "Sweet potato fries", "بطاطا فرايز"),
      i("fish-fries", "Fish &Fries", "Fish & fries", "فيش آند فرايز"),
      i("shrimp-fries", "Shrimps & fries", "Shrimp & fries", "جمبري وبطاطس"),
      i("mozzarella", "Fried Mozzarella Sticks", "Fried mozzarella sticks", "أصابع موتزاريلا"),
    ],
  },
  {
    id: "italian",
    entry: "1919385809",
    title: { en: "Italian", ar: "إيطالي" },
    image: "/media/form/station-italian.webp",
    tone: "sun",
    items: [
      i("pasta-red", "Pasta Red sauce", "Pasta, red sauce", "باستا صوص أحمر"),
      i("pasta-chicken", "Pasta (Chicken & Mushroom )", "Chicken & mushroom pasta", "باستا فراخ ومشروم"),
      i("pasta-pesto", "Pasta Pesto", "Pesto pasta", "باستا بيستو"),
      i("pasta-seafood", "Pasta Seafood", "Seafood pasta", "باستا سي فود"),
    ],
  },
  {
    id: "pizza",
    entry: "2067430912",
    title: { en: "Neapolitan pizza", ar: "بيتزا نابولي" },
    image: "/media/form/station-pizza.webp",
    tone: "sun",
    items: [
      i("margherita", "Margarita", "Margherita", "مارجريتا"),
      i("pizza-pesto", "Pesto", "Pesto", "بيستو"),
      i("salami", "Salami", "Salami", "سلامي"),
    ],
  },
  {
    id: "mexican",
    entry: "169117812",
    title: { en: "Mexican", ar: "مكسيكي" },
    image: "/media/form/station-mexican.webp",
    tone: "sun",
    items: [
      i("nachos", "Nachos Dip (Chesse / Salsa)", "Nachos & dip", "ناتشوز بالدِب", ["cheese or salsa", "جبنة أو صلصة"]),
      i("quesadillas", "Quesadillas Slices (Chicken / Beef)", "Quesadilla slices", "كاساديا", ["chicken or beef", "فراخ أو لحمة"]),
      i("tortilla", "Tortilla (Chicken / Beef / Shrimps)", "Tortilla wrap", "تورتيلا", ["chicken, beef or shrimp", "فراخ، لحمة أو جمبري"]),
      i("tacos", "Soft Or Hard Shell Tacos Fried Or Grilled (Chicken / Beef / Shrimps)", "Tacos", "تاكوز", [
        "soft or hard shell, fried or grilled",
        "سوفت أو هارد، مقلي أو مشوي",
      ]),
    ],
  },
  {
    id: "happy",
    entry: "1539113074",
    title: { en: "Happy items", ar: "هابي آيتمز" },
    image: "/media/form/station-happy.webp",
    tone: "sun",
    items: [
      i("corndog", "Original Corndog", "Original corndog", "كورن دوج أوريجينال"),
      i("doritos-corndog", "Doritos Corndog", "Doritos corndog", "كورن دوج دوريتوس"),
      i("mozzarella-corndog", "Mozzarella Corndogs", "Mozzarella corndog", "كورن دوج موتزاريلا"),
      i("shrimp-kunafa", "Shrimp Kunafa", "Shrimp kunafa", "كنافة جمبري"),
      i("curry-chicken", "Curry Chicken Coconut", "Coconut curry chicken", "فراخ كاري بجوز الهند"),
      i("kobeba", "Kubeba", "Kobeba", "كبيبة"),
      i("sambousek", "Sambusak", "Sambousek", "سمبوسك"),
      i("onion-rings", "Onion Rings", "Onion rings", "حلقات بصل"),
    ],
  },
  {
    id: "oriental",
    entry: "1044667437",
    title: { en: "Oriental", ar: "شرقي" },
    image: "/media/form/station-oriental.webp",
    tone: "sun",
    items: [
      i("kofta", "Kofta Wrap", "Kofta wrap", "راب كفتة"),
      i("hawawshi", "Mini Hawawshi", "Mini hawawshi", "ميني حواوشي"),
      i("shish", "Shish Tawok", "Shish tawook", "شيش طاووق"),
      i("kebda", "Kebda", "Kebda", "كبدة"),
      i("sogo2", "Sogouh", "Sogo'o", "سجق"),
      i("shawerma-chicken", "Shawerma Chicken", "Chicken shawerma", "شاورما فراخ"),
      i("shawerma-meat", "Shawerma Meat", "Meat shawerma", "شاورما لحمة"),
    ],
  },
  {
    id: "dessert",
    entry: "488450349",
    title: { en: "Dessert", ar: "حلويات" },
    image: "/media/form/station-dessert.webp",
    tone: "pink",
    items: [
      i("ice-cream", "Soft / Scoop Icecream", "Ice cream", "آيس كريم", ["soft or scoop", "سوفت أو بولة"]),
      i("waffle-horns", "Waffles Horns (Nutella/Lotus/Caramel)", "Waffle horns", "وافل هورنز", ["Nutella, Lotus or caramel", "نوتيلا، لوتس أو كراميل"]),
      i("pancakes", "Mini Pancakes (Nutella/Lotus/Caramel)", "Mini pancakes", "ميني بانكيك", ["Nutella, Lotus or caramel", "نوتيلا، لوتس أو كراميل"]),
      i("popcorn", "Popcorn", "Popcorn", "فشار"),
      i("cotton-candy", "Cotton candy", "Cotton candy", "غزل البنات"),
      i("sweet-corn", "Sweet corn", "Sweet corn", "ذرة"),
      i("crepe", "Crepe Nutella", "Nutella crêpe", "كريب نوتيلا"),
      i("donuts", "Mini Donuts (Chocolate /White Chocolate)", "Mini donuts", "ميني دونتس", ["chocolate or white chocolate", "شوكولاتة أو وايت شوكليت"]),
      i("churros", "Chorus (Nutella/Lotus/Caramel)", "Churros", "تشوروز", ["Nutella, Lotus or caramel", "نوتيلا، لوتس أو كراميل"]),
      i("cookies", "Cookies (White / Chocolate)", "Cookies", "كوكيز", ["white or chocolate", "وايت أو شوكولاتة"]),
      i("cookies-ice-cream", "Cookies With Icecream", "Cookies with ice cream", "كوكيز بالآيس كريم"),
      i("unicorn-shake", "Unicorn Milkshake “special”", "Unicorn milkshake", "ميلك شيك يونيكورن", ["the special", "الخاص"]),
      i("milkshake", "Milkshake (lotus,caramel,nutella,vanilla,chocolate,sweet potato)", "Milkshake", "ميلك شيك", [
        "Lotus, caramel, Nutella, vanilla, chocolate or sweet potato",
        "لوتس، كراميل، نوتيلا، فانيليا، شوكولاتة أو بطاطا",
      ]),
    ],
  },
  {
    id: "drinks",
    entry: "1536510079",
    title: { en: "Drinks", ar: "مشروبات" },
    image: "/media/form/station-drinks.webp",
    tone: "pink",
    items: [
      i("juice", "fresh juice ( season fruits )", "Fresh seasonal juice", "عصير فريش موسمي"),
      i("ultraviolet", "UltraViolet (blueberry - cherry - mint -kiwi - watermelon)", "UltraViolet", "ألترا فايوليت", [
        "blueberry, cherry, mint, kiwi or watermelon",
        "بلوبيري، كريز، نعناع، كيوي أو بطيخ",
      ]),
      i("slushy", "Pony Slushy (Strawberry - Mint - Cherry - Blueberry - Pomengranate - Blue Corrosion - Watermelon)", "Pony slushy", "بوني سلاشي", [
        "strawberry, mint, cherry, blueberry, pomegranate, blue curaçao or watermelon",
        "فراولة، نعناع، كريز، بلوبيري، رمان، بلو كوراساو أو بطيخ",
      ]),
      i("coffee-station", "Normal coffe sation (Tea / Coffee / Herbs", "Coffee & tea station", "ستيشن شاي وقهوة", ["tea, coffee, herbs", "شاي، قهوة، أعشاب"]),
      i("pro-coffee", "Pro Coffee station Machine (latte / cappuccino / hot chocolate)", "Pro coffee machine station", "ستيشن قهوة بالماكينة", [
        "latte, cappuccino, hot chocolate",
        "لاتيه، كابتشينو، هوت شوكليت",
      ]),
      i("soft-drinks", "Soft Drinks", "Soft drinks", "مشروبات غازية"),
      i("water", "Water", "Water", "مياه"),
      i("redbull", "Redbull", "Red Bull", "ريد بول"),
    ],
  },
  {
    id: "special",
    entry: "1623408838",
    title: { en: "Set menus", ar: "منيوهات كاملة" },
    image: "/media/form/station-special.webp",
    tone: "sun",
    items: [
      i("brunch", "Brunch menu", "Brunch menu", "منيو برانش"),
      i("breakfast", "Breakfast menu", "Breakfast menu", "منيو فطار"),
      i("salad", "Salad menu", "Salad menu", "منيو سلطات"),
      i("happy-meal", "Real Happy Meal menu", "The Real Happy Meal", "ذا ريل هابي ميل"),
    ],
  },
];

export const addons: { id: string; form: string; label: L10n; desc: L10n; image?: string; icon?: "camera" | "video" | "speaker" }[] = [
  {
    id: "bike-lower",
    form: "Customize Bike Downward",
    label: { en: "Lower-panel bike wrap", ar: "تغليف الجزء السفلي" },
    desc: { en: "Your name, theme or logo on the front of the cart.", ar: "اسمك أو الثيم أو اللوجو على واجهة العربية." },
    image: "/media/form/addon-bike-lower.webp",
  },
  {
    id: "bike-full",
    form: "Customize All Bike",
    label: { en: "Full bike wrap", ar: "تغليف العجلة بالكامل" },
    desc: { en: "The whole cart dressed in your theme, roof to wheels.", ar: "العربية كلها بثيم حفلتك، من السقف للعجل." },
    image: "/media/form/addon-bike-full.webp",
  },
  {
    id: "cups",
    form: "Customize Cups & Sticks",
    label: { en: "Branded cups & sticks", ar: "أكواب وأعواد بشعارك" },
    desc: { en: "Every cup and stick printed for your event.", ar: "كل كوب وعود مطبوع مخصوص لفعاليتك." },
    image: "/media/form/addon-cups.webp",
  },
  {
    id: "mr-corp",
    form: "Mr Corp",
    label: { en: "Mr Corp", ar: "مستر كورب" },
    desc: { en: "Our TV-headed mascot, live at your event.", ar: "الماسكوت أبو راس تليفزيون، لايف في فعاليتك." },
    image: "/media/form/addon-mr-corp.webp",
  },
  {
    id: "waiter",
    form: "Waiter Passaround",
    label: { en: "Waiter pass-around", ar: "ويتر بيلف على الضيوف" },
    desc: { en: "Bites carried to your guests, wherever they are.", ar: "الأكل بيوصل لضيوفك مكانهم." },
    image: "/media/form/addon-waiter.webp",
  },
  { id: "photographer", form: "Photographer", label: { en: "Photographer", ar: "مصور فوتوغرافي" }, desc: { en: "Stills of the night.", ar: "صور الليلة كلها." }, icon: "camera" },
  { id: "videographer", form: "Videographer", label: { en: "Videographer", ar: "مصور فيديو" }, desc: { en: "The reel, filmed for you.", ar: "الريل، متصوّر مخصوص ليك." }, icon: "video" },
  { id: "speaker", form: "JBL Speaker", label: { en: "JBL speaker", ar: "سماعة JBL" }, desc: { en: "Bring the playlist.", ar: "هات البلاي ليست." }, icon: "speaker" },
];

export const findItem = (itemId: string) => {
  for (const s of stations) {
    const item = s.items.find((x) => x.id === itemId);
    if (item) return { station: s, item };
  }
  return null;
};
