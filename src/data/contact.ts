// Source: bybikeeats.com (About Us / footer) and the byBike Catering Google Form.
export const contact = {
  email: "Majo@bybikeeats.com",
  phones: [
    { display: "0122 168 3686", tel: "+201221683686" },
    { display: "0110 166 7556", tel: "+201101667556" },
    { display: "0102 706 9564", tel: "+201027069564" },
  ],
  /** Number the form's thank-you message tells customers to call. */
  salesPhone: { display: "0122 168 3686", tel: "+201221683686" },
  // TODO(client): confirm which days these hours apply to — the current site only says "Open today 09:00 am – 05:00 pm".
  hours: { open: "09:00", close: "17:00" },
  socials: {
    instagram: { handle: "@bybike_", url: "https://www.instagram.com/bybike_" },
    tiktok: { handle: "@bybikeeats", url: "https://www.tiktok.com/@Bybikeeats" },
    facebook: { handle: "Bybikeegypt", url: "https://www.facebook.com/Bybikeegypt" },
  },
} as const;
