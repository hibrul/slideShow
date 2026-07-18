// All slide content + theming in one place. Add a new object here and a
// matching case in icons/SlideIcon.jsx to add a new slide to the show.
export const SLIDES = [
  {
    id: "sundarbans",
    icon: "sundarbans",
    label: "SUNDARBANS · KHULNA",
    title: "পৃথিবীর বৃহত্তম ম্যানগ্রোভ বন",
    desc: "রয়েল বেঙ্গল টাইগারের একমাত্র প্রাকৃতিক আবাসস্থল, যেখানে নোনা জল আর ঘন বনের মধ্যে লুকিয়ে আছে বাংলার সবচেয়ে রহস্যময় বাস্তুতন্ত্র।",
    stats: [
      { label: "আয়তন", value: "৬,০১৭ বর্গকিমি" },
      { label: "স্বীকৃতি", value: "UNESCO World Heritage" },
    ],
    colors: { from: "#0B3D2E", to: "#1F5C45", accent: "#D9B54A" },
  },
  {
    id: "coxsbazar",
    icon: "coxsbazar",
    label: "COX'S BAZAR · CHATTOGRAM",
    title: "বিশ্বের দীর্ঘতম প্রাকৃতিক সমুদ্র সৈকত",
    desc: "১২০ কিলোমিটার ধরে বিস্তৃত সোনালি বালির সৈকত, যেখানে বঙ্গোপসাগরের ঢেউ আছড়ে পড়ে প্রতিটা সূর্যাস্তে।",
    stats: [
      { label: "দৈর্ঘ্য", value: "১২০ কিমি" },
      { label: "সেরা সময়", value: "নভেম্বর – মার্চ" },
    ],
    colors: { from: "#0D3B54", to: "#1C6E8C", accent: "#FF8A5B" },
  },
  {
    id: "sylhet",
    icon: "sylhet",
    label: "SYLHET TEA GARDENS",
    title: "সবুজ পাহাড়ের ঢেউয়ে ঢাকা চা-বাগান",
    desc: "শত বছরের পুরনো চা-বাগানগুলো সিলেটের পাহাড়ি ভূমিকে সবুজ কার্পেটে মুড়ে রেখেছে, কুয়াশা আর সকালের আলোয় যা তৈরি করে অন্যরকম এক দৃশ্য।",
    stats: [
      { label: "বাগান সংখ্যা", value: "১৫০+" },
      { label: "প্রতিষ্ঠা", value: "১৮৫৭ সাল" },
    ],
    colors: { from: "#1B4332", to: "#40794F", accent: "#C08A34" },
  },
  {
    id: "saintmartin",
    icon: "saintmartin",
    label: "SAINT MARTIN'S ISLAND",
    title: "বাংলাদেশের একমাত্র প্রবাল দ্বীপ",
    desc: "স্বচ্ছ নীল জল আর প্রবাল প্রাচীরে ঘেরা ছোট্ট এই দ্বীপ, স্থানীয়ভাবে পরিচিত \u201cনারকেল জিঞ্জিরা\u201d নামে।",
    stats: [
      { label: "আয়তন", value: "৮ বর্গকিমি" },
      { label: "স্থানীয় নাম", value: "নারকেল জিঞ্জিরা" },
    ],
    colors: { from: "#073B4C", to: "#1B98A0", accent: "#F4D58D" },
  },
  {
    id: "bandarban",
    icon: "bandarban",
    label: "BANDARBAN HILL TRACTS",
    title: "মেঘের সাথে পাহাড়ের লুকোচুরি",
    desc: "নীলগিরি আর নীলাচলের উচ্চতা থেকে দেখা যায় মেঘ কীভাবে পাহাড়ের গায়ে ভেসে বেড়ায় — বাংলাদেশের সর্বোচ্চ পার্বত্য এলাকা।",
    stats: [
      { label: "সর্বোচ্চ চূড়া", value: "সাকা হাফং, ১০৫২মি" },
      { label: "জাতিসত্তা", value: "১১টি ভিন্ন সম্প্রদায়" },
    ],
    colors: { from: "#0E3B43", to: "#2C6E7F", accent: "#CDE7D0" },
  },
  {
    id: "olddhaka",
    icon: "olddhaka",
    label: "OLD DHAKA",
    title: "চারশো বছরের ইতিহাসের গলিপথ",
    desc: "মুঘল আমলের স্থাপত্য, সংকীর্ণ গলি, আর পুরান ঢাকার বিখ্যাত বিরিয়ানির গন্ধে মিশে থাকা এক জীবন্ত ইতিহাস।",
    stats: [
      { label: "প্রতিষ্ঠা", value: "১৬০৮ সাল" },
      { label: "বিখ্যাত", value: "লালবাগ কেল্লা" },
    ],
    colors: { from: "#3B1F1F", to: "#7A3B2E", accent: "#E0A458" },
  },
  {
    id: "paharpur",
    icon: "paharpur",
    label: "PAHARPUR · NAOGAON",
    title: "দক্ষিণ এশিয়ার বৃহত্তম বৌদ্ধ বিহার",
    desc: "অষ্টম শতাব্দীর সোমপুর মহাবিহার — পোড়ামাটির অলংকরণে সমৃদ্ধ, প্রাচীন স্থাপত্যের এক অনন্য নিদর্শন।",
    stats: [
      { label: "নির্মাণ", value: "৮ম শতাব্দী" },
      { label: "স্বীকৃতি", value: "UNESCO World Heritage" },
    ],
    colors: { from: "#3A2E1F", to: "#6B5233", accent: "#C97C4A" },
  },
];
