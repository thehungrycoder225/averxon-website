export type SocialName = "Facebook" | "Instagram" | "TikTok" | "YouTube" | "LinkedIn";

export const CONTACT = {
  email: "averxonstudioassociation@gmail.com",
  phone: "0907-452-7117",
  tel: "+639074527117",
  map: "https://www.google.com/maps/search/?api=1&query=Barangay+Bantad%2C+Boac%2C+Marinduque",
  /** Shown only when filled in, for example "Monday to Friday, 9 AM to 5 PM". */
  hours: "",
};

/** Paste a full https link to show that icon. Empty links stay hidden. */
export const SOCIAL: { name: SocialName; url: string }[] = [
  { name: "Facebook", url: "" },
  { name: "Instagram", url: "" },
  { name: "TikTok", url: "" },
  { name: "YouTube", url: "" },
  { name: "LinkedIn", url: "" },
];
