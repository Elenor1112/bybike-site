import type { L10n } from "@/i18n/config";

// Source: "BIKI'S MENU" PDF on bybikeeats.com (Illustrator export, July 2025). Prices in EGP.
export type MenuItem = { name: L10n; desc?: L10n; price: number; note?: L10n };
export type MenuCategory = { id: string; title: L10n; sticker: "bun" | "corndog" | "sundae" | "shake" | "can"; items: MenuItem[] };

export const bikisMenu: MenuCategory[] = [
  {
    id: "chiki-bun",
    title: { en: "Chiki Bun", ar: "تشيكي بن" },
    sticker: "bun",
    items: [
      {
        name: { en: "Classic Fried Chiki bun", ar: "تشيكي بن كلاسيك" },
        desc: { en: "Fried chicken fillet, American cheese, coleslaw, honey mustard, pickles", ar: "فيليه فراخ مقرمش، جبنة أمريكي، كول سلو، هاني ماسترد، مخلل" },
        price: 210,
      },
      {
        name: { en: "Truffle Fried Chiki bun", ar: "تشيكي بن ترافل" },
        desc: { en: "Crispy fillet, American cheese, arugula, pickles, truffle mayo, tomato slice", ar: "فيليه مقرمش، جبنة أمريكي، جرجير، مخلل، مايونيز ترافل، شريحة طماطم" },
        price: 280,
      },
      {
        name: { en: "Buffalo Fried Chiki bun", ar: "تشيكي بن بافلو" },
        desc: { en: "Fried chicken tossed in buffalo sauce, pickles, blue cheese mayo, lettuce, American cheese", ar: "فراخ مقلية بصوص البافلو، مخلل، مايونيز بلو تشيز، خس، جبنة أمريكي" },
        price: 230,
      },
      {
        name: { en: "Ranch Honey Glazed Chiki bun", ar: "تشيكي بن رانش بالعسل" },
        desc: { en: "Crispy fillet glazed in honey ranch sauce, beef bacon, lettuce", ar: "فيليه مقرمش بصوص رانش بالعسل، بيكون بقري، خس" },
        price: 250,
      },
      {
        name: { en: "Creamy Cheese Fried Chiki bun", ar: "تشيكي بن كريمي تشيز" },
        desc: { en: "Golden fillet, sour cream, pickles, black pepper mayo, arugula", ar: "فيليه ذهبي، ساور كريم، مخلل، مايونيز فلفل أسود، جرجير" },
        price: 250,
      },
      {
        name: { en: "Mexican Fried Chiki bun", ar: "تشيكي بن مكسيكان" },
        desc: { en: "Fried fillet loaded with crispy nacho cheese, pico de gallo, jalapeños", ar: "فيليه مقلي محمّل بجبنة ناتشوز، بيكو دي جايو، هالابينو" },
        price: 240,
      },
    ],
  },
  {
    id: "snacks",
    title: { en: "Snacks & Corndogs", ar: "سناكس وكورن دوج" },
    sticker: "corndog",
    items: [
      { name: { en: "Classic fries", ar: "بطاطس كلاسيك" }, desc: { en: "Golden fries with special spices", ar: "بطاطس ذهبية بتتبيلة خاصة" }, price: 85 },
      {
        name: { en: "Chicken tenders", ar: "تشيكن تندرز" },
        desc: { en: "3 pcs crispy chicken tenders with your favourite sauce (buffalo & cheese)", ar: "٣ قطع تندرز مقرمشة مع الصوص المفضل (بافلو وتشيز)" },
        price: 165,
      },
      {
        name: { en: "Loaded fries with chicken poppers", ar: "بطاطس لودد مع تشيكن بوبرز" },
        desc: { en: "Golden fries loaded with chicken poppers, hot honey, cheese sauce and pickles", ar: "بطاطس محمّلة بتشيكن بوبرز، عسل حار، صوص جبنة ومخلل" },
        price: 185,
      },
      { name: { en: "Corndog Original", ar: "كورن دوج أوريجينال" }, desc: { en: "Classic hotdog dipped in crispy corn batter", ar: "هوت دوج كلاسيك في عجينة ذرة مقرمشة" }, price: 120 },
      { name: { en: "Corndog Doritos", ar: "كورن دوج دوريتوس" }, desc: { en: "A crunchy twist with a Doritos coating", ar: "لمسة مقرمشة بتغليفة دوريتوس" }, price: 135 },
      { name: { en: "Premium Corndog", ar: "كورن دوج بريميوم" }, desc: { en: "Classic hotdog loaded with cheese sauce and relish", ar: "هوت دوج كلاسيك بصوص الجبنة والريليش" }, price: 155 },
    ],
  },
  {
    id: "dessert",
    title: { en: "Dessert", ar: "حلويات" },
    sticker: "sundae",
    items: [
      { name: { en: "Waffle", ar: "وافل" }, desc: { en: "Double waffle sticks loaded with Nutella, topped with crunchy Oreos", ar: "عصايتين وافل بالنوتيلا وأوريو مقرمش" }, price: 90 },
      {
        name: { en: "Waffle ice cream", ar: "وافل آيس كريم" },
        desc: { en: "Waffle stick dipped in creamy soft ice cream, topped with crunchy Oreos", ar: "عصاية وافل في آيس كريم سوفت كريمي وأوريو مقرمش" },
        price: 120,
      },
      {
        name: { en: "Ice cream soft", ar: "آيس كريم سوفت" },
        desc: { en: "Creamy ice cream with your choice of topping (Nutella, caramel, Lotus)", ar: "آيس كريم كريمي بالتوبينج اللي تختاره (نوتيلا، كراميل، لوتس)" },
        price: 95,
      },
    ],
  },
  {
    id: "milkshakes",
    title: { en: "Milkshakes", ar: "ميلك شيك" },
    sticker: "shake",
    items: [
      { name: { en: "Vanilla milkshake", ar: "ميلك شيك فانيليا" }, price: 120 },
      { name: { en: "Blueberry milkshake", ar: "ميلك شيك بلوبيري" }, price: 130 },
      { name: { en: "Mint milkshake", ar: "ميلك شيك نعناع" }, price: 120 },
      { name: { en: "Peanut butter milkshake", ar: "ميلك شيك زبدة فول سوداني" }, price: 145 },
      { name: { en: "Salted caramel milkshake", ar: "ميلك شيك سولتد كراميل" }, price: 140 },
    ],
  },
  {
    id: "refreshments",
    title: { en: "Refreshments", ar: "مشروبات" },
    sticker: "can",
    items: [
      { name: { en: "Soft drink (V7)", ar: "مشروب غازي (V7)" }, price: 40 },
      { name: { en: "Red Bull", ar: "ريد بول" }, price: 75, note: { en: "Add a flavour for 50 EGP", ar: "أضف نكهة بـ ٥٠ جنيه" } },
      { name: { en: "Water", ar: "مياه" }, price: 25 },
    ],
  },
];
