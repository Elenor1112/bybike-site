import type { L10n } from "@/i18n/config";

// Photos from @bybike_ on Instagram (captured Nov 2026 for this pitch).
// TODO(client): confirm usage rights for guest-identifiable photos before launch.
export type Photo = { src: string; w: number; h: number; alt: L10n };

const p = (id: string, w: number, h: number, en: string, ar: string): Photo => ({
  src: `/media/ig/${id}.webp`,
  w,
  h,
  alt: { en, ar },
});

export const photos = {
  poolCarts: p("ig-14", 1080, 1427, "Three byBike carts lined up beside a pool, each topped with a yellow unicycle sign", "تلات عربيات باي بايك جنب حمام سباحة فوق كل واحدة علامة العجلة الصفرا"),
  popcorn: p("ig-07", 720, 1280, "A byBike crew member in a yellow tee behind rows of striped popcorn boxes", "واحد من فريق باي بايك بتيشيرت أصفر ورا صفوف علب فشار"),
  pizza: p("ig-08", 720, 1280, "Cheese grated over a fresh wood-fired pizza", "جبنة بتتبشر على بيتزا طازة من الفرن"),
  farouk: p("ig-09", 1080, 1920, "A custom birthday cart reading Farouk is 2, at night", "عربية عيد ميلاد مخصوصة مكتوب عليها فاروق تم سنتين بالليل"),
  happinessCup: p("ig-10", 720, 1280, "Guests holding byBike cups printed with Spreading Happiness", "ضيوف ماسكين أكواب باي بايك مكتوب عليها سبريدنج هابينس"),
  sliders: p("ig-15", 1080, 1430, "Trays of mini burgers on yellow paper", "صواني ميني برجر على ورق أصفر"),
  guestsAtCart: p("ig-06", 720, 1280, "A guest picking up food at a byBike cart", "ضيفة بتاخد أكلها من عربية باي بايك"),
  hoodies: p("ig-05", 1080, 1920, "Two crew members in Spreading Happiness robes walking toward the carts", "اتنين من الفريق لابسين جلاليب سبريدنج هابينس ماشيين ناحية العربيات"),
  circus: p("ig-20", 1080, 1920, "A circus-themed birthday setup with a Ferris wheel and animals", "ديكور عيد ميلاد بثيم السيرك فيه عجلة وحيوانات"),
  crowdSign: p("ig-21", 720, 1280, "Guests gathered under the byBike sign with its yellow unicycle", "ضيوف متجمعين تحت لافتة باي بايك والعجلة الصفرا"),
  sunsetCarts: p("ig-22", 720, 1280, "byBike carts at sunset at a Tatweer Misr event", "عربيات باي بايك وقت الغروب في فعالية تطوير مصر"),
  ladiesCart: p("ig-24", 576, 1024, "Friends posing with food in front of the byBike cart", "صحاب بيتصوروا بالأكل قدام عربية باي بايك"),
  visaCart: p("ig-26", 640, 1136, "A white byBike cart wrapped with the Visa logo inside an office", "عربية باي بايك بيضا عليها لوجو فيزا جوه مكتب"),
  rfco: p("ig-27", 640, 1136, "Carts glowing under purple lights at a corporate night", "عربيات منورة تحت إضاءة بنفسجي في سهرة شركة"),
  graduation: p("ig-28", 640, 1136, "byBike carts on the lawn at a school graduation", "عربيات باي بايك على النجيلة في حفلة تخرج مدرسة"),
  gardenCrowd: p("ig-29", 640, 1136, "A crowd of guests in front of a row of carts", "ضيوف كتير قدام صف عربيات"),
  omAli: p("ig-31", 640, 1136, "Clay pots of dessert in a byBike branded box", "قدور فخار حلويات في علبة باي بايك"),
  hut: p("ig-35", 640, 1136, "A byBike cart hut in a garden with guests", "كشك باي بايك في جنينة والضيوف حواليه"),
  poolParty: p("ig-36", 576, 1024, "Custom Taymour turns 12 carts beside a pool", "عربيات تيمور تم ١٢ سنة جنب حمام السباحة"),
  iceCreamAtm: p("ig-38", 640, 1136, "Kids at a pink Ice Cream ATM cart", "أطفال عند عربية آيس كريم ATM البينك"),
  taymour: p("ig-39", 720, 1280, "A guest in front of the Taymour turns 12 cart", "ضيفة قدام عربية تيمور تم ١٢ سنة"),
  oscars: p("ig-41", 640, 1136, "A red-carpet Oscars entrance built for a party", "مدخل سجادة حمرا بثيم الأوسكار لحفلة"),
  oven: p("ig-42", 640, 1136, "A pizza going into the byBike oven", "بيتزا داخلة فرن باي بايك"),
  unicornCart: p("ig-45", 640, 1136, "The Unicorn & Co. cart with its shadowed sign", "عربية ذا يونيكورن آند كو بلافتتها"),
  kidsCart: p("ig-46", 640, 1136, "Children ordering at a cart with a unicycle sign on top", "أطفال بيطلبوا من عربية فوقها علامة العجلة"),
  pinkCarts: p("ig-47", 640, 1136, "Pink and white carts at an outdoor birthday", "عربيات بينك وأبيض في عيد ميلاد في الجنينة"),
  nightCart: p("ig-48", 640, 1136, "The byBike sign lit up at an evening event", "لافتة باي بايك منورة في سهرة"),
  nightUnicorn: p("ig-49", 640, 1136, "The Unicorn & Co. cart at night for Women's Month", "عربية ذا يونيكورن بالليل في شهر المرأة"),
  nightCrew: p("ig-50", 720, 1280, "Crew serving under the glowing byBike sign", "الفريق بيقدّم تحت لافتة باي بايك المنورة"),
  layaliSign: p("ig-54", 1080, 1920, "A Ramadan cart with the Layali byBike sign in Arabic", "عربية رمضان عليها لافتة ليالي باي بايك"),
  layaliGarden: p("ig-55", 640, 1136, "Guests at a Ramadan Suhour night with string lights", "ضيوف في سحور رمضان تحت الأنوار"),
  neon: p("ig-57", 540, 960, "The byBike neon sign glowing yellow among flowers", "لافتة باي بايك النيون الصفرا وسط الورد"),
  eating: p("ig-58", 640, 1136, "Two guests laughing while eating", "ضيفتين بيضحكوا وهما بياكلوا"),
  ramadanCart: p("ig-59", 640, 1136, "A red khayamiya Ramadan cart with lanterns", "عربية رمضان بالخيامية الحمرا والفوانيس"),
  ramadanCrew: p("ig-61", 640, 1136, "A crew member in a fez behind the Ramadan cart", "واحد من الفريق لابس طربوش ورا عربية رمضان"),
  cartPhoto: { src: "/media/brand/cart-unicorn-bybike.webp", w: 1200, h: 2133, alt: { en: "The Unicorn & Co. and byBike carts side by side, crew in yellow", ar: "عربية ذا يونيكورن وعربية باي بايك جنب بعض والفريق بالأصفر" } },
} satisfies Record<string, Photo>;

export const galleryOrder: Photo[] = [
  photos.poolCarts,
  photos.pizza,
  photos.happinessCup,
  photos.farouk,
  photos.popcorn,
  photos.oscars,
  photos.sliders,
  photos.iceCreamAtm,
  photos.graduation,
  photos.unicornCart,
  photos.eating,
  photos.circus,
  photos.neon,
  photos.visaCart,
  photos.pinkCarts,
  photos.oven,
];

/** Names from byBike's own event captions on Instagram. TODO(client): confirm each can be listed publicly. */
export const clients: string[] = [
  "Visa",
  "Tatweer Misr",
  "Marakez",
  "SAIB",
  "AAIB",
  "Imperial College Egypt",
  "AIS",
  "The Law Magazine",
  "Cairo Runners",
  "IL Mondo",
];
