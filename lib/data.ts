export type Contender = {
  name: string;
  city: string;
  img: string;
  tag: string;
  bio: string;
};

export type Team = {
  id: number;
  a: Contender;
  b: Contender;
};

export const TEAMS: Team[] = [
  {
    id: 1,
    a: {
      name: "Riya Jindal",
      city: "Ghaziabad",
      img: "/pp/Riya Jindal.png",
      tag: "Founder, Allure Cakecart",
      bio: "A trained pastry chef with an advanced diploma in Patisserie & Baking Arts from the Academy of Pastry Arts, Gurgaon. With a background in business and education, she blends creativity with structure — crafting cakes, chocolates, and artisanal desserts that reflect both finesse and flavor. Her goal at the Culinary League is to push boundaries using besan in elegant forms, and spotlight the art of pastry from a home chef's lens.",
    },
    b: {
      name: "Aishwarya Malhotra",
      city: "Faridabad",
      img: "/pp/Aishwarya Malhotra.png",
      tag: "World of Chocolates · Mom-Made Dabba",
      bio: "A culinary entrepreneur and founder of World of Chocolates and Mom-Made Dabba — two ventures that blend emotion with innovation. She crafts handcrafted chocolates, bakes celebration treats, and runs a successful North Indian cloud kitchen inspired by the Mumbai dabbawala system. 'Best Party Order Chef 2026' awardee, known for storytelling through food.",
    },
  },
  {
    id: 2,
    a: {
      name: "Manpreet Kaur",
      city: "New Delhi",
      img: "/pp/Manpreet Kaur.png",
      tag: "15+ yrs · Certified Culinary Artist",
      bio: "Over 15 years of home-kitchen expertise and a disciplined flair. A certified baking and culinary artist with courses in advanced cake decoration, chocolate artistry, fondant modeling, and professional-level baking techniques. With her technical command and traditional roots, she aims to turn besan into plated elegance — worthy of national recognition.",
    },
    b: {
      name: "Mamta Pandey",
      city: "Greater Noida",
      img: "/pp/Mamta Pandey.png",
      tag: "Swiggy/Zomato-listed Home Kitchen",
      bio: "A dynamic home chef and educator who transformed her love for cooking into a growing culinary brand. Winner at IBCA's Main Course Competition and founder of a thriving food community, she experiments with flavor combinations, plating techniques, and visual storytelling — bringing precision, personality, and passion to every plate.",
    },
  },
  {
    id: 3,
    a: {
      name: "Archana Dave",
      city: "Pune",
      img: "/pp/Archana Dave.png",
      tag: "Archies Veg Kitchen · 1100+ orders",
      bio: "Founder of Archies Veg Kitchen, a cloud kitchen that served over 1100 catering orders across six years with a stellar 4.9★ Google rating. Kitchen Champion Trophy (2× winner), BMK Digital Epicurean Excellence Award, and Women Icon Award 2026. She brings not just skill — but legacy, leadership, and a lifelong love for cooking.",
    },
    b: {
      name: "Simmi Babbar",
      city: "Gurugram",
      img: "/pp/Simmi Babbar.png",
      tag: "Simmiz Kitchen · 50K+ community",
      bio: "The force behind Simmiz Kitchen, a culinary mentor whose Facebook community has grown to over 50,000 followers. Badte Kadam Award for Best Home Chef, Ciba's Innovative Recipe Award, and the BMK Savoury Star title. A regular finalist in MasterChef Jaipur and Swaad Sutra, featured on News18.",
    },
  },
  {
    id: 4,
    a: {
      name: "Teena Sharma",
      city: "Ghaziabad",
      img: "/pp/Teena Sharma.png",
      tag: "BakehouseTeena's · ex-Britannia QC",
      bio: "From the labs of Britannia to the heart of home kitchens — two decades of precision and passion. A quality control chemist turned celebrated home chef, master of biryanis, drums of heaven, kaju paan and pina colada modaks. Finalist in Chef of Delhi and jury member in India Ka Homechef. Science, tradition, and joy in every dish.",
    },
    b: {
      name: "Radhika Goel",
      city: "Ghaziabad",
      img: "/pp/Radhika Goel.png",
      tag: "Cloud kitchen founder at 18",
      bio: "Young, bold, and endlessly creative — redefining Indian vegetarian cuisine. Started baking at 14, launched her own cloud kitchen by 18. 1st Place at Zaika Chef's Competition, Bhartiyan Master Kitchener Award 2026, finalist in India Ka Homechef 2.0. Her mission: prove plant-based food can be daring, delicious, and unforgettable.",
    },
  },
  {
    id: 5,
    a: {
      name: "Anamika Arya",
      city: "New Delhi",
      img: "/pp/Anamika Arya.png",
      tag: "Cloud kitchen born in COVID relief",
      bio: "From teacher to culinary trailblazer. In 2020, she launched her cloud kitchen by delivering meals to COVID patients — transforming passion into profession. Finalist in Kitchen of Flavours and Khana Khazana 2024, honored with Ananya Gaurav Shree and Womennovator WePitch Delhi. Her vision: a restaurant-cum-cooking school for aspiring talent.",
    },
    b: {
      name: "Tanu Mittal",
      city: "Meerut",
      img: "/pp/Tanu Mittall.png",
      tag: "Winner, Battle of Homechefs 2024",
      bio: "A decorated home chef inspired by her mother's kitchen. Winner of Battle of Homechefs 2024, India Ka Homechef (Delhi), and multiple contests by Catch, Maggi, and the Delhi Government. Published in the Chef's Secret Book and named Chef of the Month by Meerut's FNS Club. She brings grit, flavor, and the art of turning humble ingredients into champions.",
    },
  },
  {
    id: 6,
    a: {
      name: "Neha Gupta",
      city: "New Delhi",
      img: "/pp/Neha Gupta.png",
      tag: "NK Cakes · Egg-free specialist",
      bio: "From teacher to baker with NK Cakes, specializing in egg-free baking with an advanced IBCA certificate. Category winner at Bakersville India Live Contest, featured by USHA Webstories, live at the Amul booth during AAHAR 2026, and honored with the BMK Trailblazer of Homebaking Award 2026. Precision, creativity, and a teacher's discipline.",
    },
    b: {
      name: "Swati Babbar Dang",
      city: "New Delhi",
      img: "/pp/Swati Babbar.png",
      tag: "Baker · YouTube creator",
      bio: "A passionate baker and content creator running a thriving home bakery. Contestant in India Ka Homechef (both editions), regular on Amul Facebook Live, winner of Catch's Holi Special and Foodie Friends. Featured in Amar Ujala and Slurrp App's Cooking Story. She adds flavor, joy, and celebration to every plate.",
    },
  },
  {
    id: 7,
    a: {
      name: "Payal Gupta",
      city: "New Delhi",
      img: "/pp/Payal Gupta.png",
      tag: "CakeBites by Payal · 7+ yrs",
      bio: "Founder of CakeBites by Payal — B.Tech, MBA, and Delhi Bakery School trained. 1st positions at Dress the Cake, Bento Cake Contest, and Cake Decorating by Mala's Fruit. Featured at Aahar 2024 & 2026, ChocoCraft Excellence Award recipient, board member of Rising Cake Star of India. Innovation and elegance — one slice at a time.",
    },
    b: {
      name: "Monika Goel",
      city: "Delhi",
      img: "/pp/Monika Goel.png",
      tag: "Connection Over Food",
      bio: "Founder of Connection Over Food, crafting 100% vegetarian baked goods that turn everyday moments into heartfelt memories. Winner at the Aahar 2026 Catch Booth Contest, live sessions with Healux, Amul, Catch Masale, and Kitchen of Flavors, plus a collaboration with Shark Tank-funded Confect. Soul and skill on the League stage.",
    },
  },
  {
    id: 8,
    a: {
      name: "Priya Verma",
      city: "New Delhi",
      img: "/pp/Priya.png",
      tag: "Chocolate Master Artist · IBCA",
      bio: "A celebrated dessert innovator with over a decade of mastery. Winner of Pacific Mall Star Chef Season 1, honored as 'Chocolate Master Artist' by Chef Philippe Agnese at IBCA. Collaborations with Amul, Asahi Kasei, Catch Spices, and Galaxy Basmati Rice; praised by MasterChef icons and TV celebrities alike. A legacy of excellence.",
    },
    b: {
      name: "Ritika Garg Bansal",
      city: "Kurukshetra",
      img: "/pp/Ritika Garg.png",
      tag: "10+ titles · MasterChef India R3",
      bio: "A rising culinary star with 10+ major competition accolades — 1st Runner-Up at Kitchen Ka Dangal, Best Chocolate Artist by Chef Kavita Singh, SHEROES Award by Radio City. Reached the third audition round of MasterChef India, repeatedly praised by Chef Ranveer Brar. She's not just competing — she's building a legacy.",
    },
  },
];

export const ROUNDS = [
  {
    no: "01",
    title: "Street Food to Signature Dish",
    time: "90 MIN",
    judging: "Judging before 10:00 AM",
    desc: "Elevate a beloved street classic into a plated signature — besan at the heart of it.",
  },
  {
    no: "02",
    title: "Global Besan Fusion",
    time: "90 MIN",
    judging: "Judging before 11:30 AM",
    desc: "Take besan across borders. Any cuisine, any technique — make the world taste gram flour differently.",
  },
  {
    no: "03",
    title: "Mystery Box Showdown",
    time: "120 MIN",
    judging: "Judging before 1:30 PM",
    desc: "Sealed box. Secret ingredients. Two hours. The round that crowns the champion.",
  },
];

export const DAY_SCHEDULE = [
  { time: "08:00", label: "Registration + Orientation" },
  { time: "08:30", label: "Round 1 — Street Food to Signature Dish" },
  { time: "10:00", label: "Round 2 — Global Besan Fusion" },
  { time: "11:30", label: "Round 3 — Mystery Box Showdown" },
  { time: "14:00", label: "Prize Ceremony + Group Photo" },
];

export const ENTRY_RULES = [
  "Home cook, Indian citizen, aged 18+",
  "Teams of 2 home cooks / chefs",
  "Maximum of 8 team entries accepted",
  "Must be registered for the exhibition",
  "Only registered contestants in the contest area",
  "Registration / participation team fee applies",
];

export const SPONSORS = [
  { name: "Monin", img: "/sponsors/monin.png" },
  { name: "Sigma", img: "/sponsors/sigma.png" },
  { name: "DKG", img: "/sponsors/dkg.png" },
  { name: "Euro Foods", img: "/sponsors/eurofoods.jpg" },
  { name: "Cranberry", img: "/sponsors/cranberry.png" },
  { name: "Butler", img: "/sponsors/butler.png" },
  { name: "Anupam", img: "/sponsors/anupam.jpg" },
  { name: "Venus", img: "/sponsors/venus.png" },
  { name: "Euro", img: "/sponsors/euro.png" },
  { name: "Lots Wholesale", img: "/sponsors/lots.png" },
  { name: "Ashwini Publicity", img: "/sponsors/ashwinipublicity.png" },
  { name: "WC", img: "/sponsors/wc.png" },
  { name: "ED", img: "/sponsors/ED.png" },
];

export type Judge = {
  name: string;
  role: string;
  cred: string;
  img: string;
  chief?: boolean;
};

export const JUDGES: Judge[] = [
  {
    name: "Chef Virender S. Datta",
    role: "Founder & Chairman, IICA",
    cred: "50+ years · ex-VP ITC Hotels · Lifetime Achievement awardee",
    img: "/judges/2.png",
    chief: true,
  },
  {
    name: "Chef Shailendra Singh",
    role: "Corporate Chef, Pride Hotels",
    cred: "Judge at ICF, THSC & IFCA · 'Corporate Chef – Hotels' 2026",
    img: "/judges/1.png",
  },
  {
    name: "Chef Anuraag Narsingani",
    role: "Director of Culinary, JW Marriott New Delhi Aerocity",
    cred: "'Chef of the Year' — BW Hotelier 2020 · Hotelier India 2019",
    img: "/judges/3.png",
  },
  {
    name: "Dr. Balendra Singh",
    role: "Director, Institute of Bakery & Culinary Arts",
    cred: "20+ yrs — Grand Hyatt, Westin, JW Marriott, Taj & world cruises",
    img: "/judges/judge1.png",
  },
];

export const LINKS = {
  register:
    "https://drive.google.com/drive/folders/1sZMgkFVJoKAls7hwnxPW7e4E6P8jKV1N?usp=sharing",
  ihe: "https://www.ihexpo.com",
};

// Season One photo coverage (public/moments)
const m = (n: number) => `/moments/m${String(n).padStart(2, "0")}.jpg`;
const t = (n: number) => `/moments/thumb/m${String(n).padStart(2, "0")}.jpg`;

export const FILMSTRIP = [2, 3, 4, 6, 7, 9, 10, 11, 12, 14, 16, 17, 23, 29, 31, 32].map(t);

export type Moment = { src: string; caption: string; span?: "wide" | "tall" };

export const COLLAGE: Moment[] = [
  { src: m(5), caption: "Plate check, Round 1", span: "tall" },
  { src: m(1), caption: "The full roster, minute one", span: "wide" },
  { src: m(8), caption: "The jury leans in" },
  { src: m(15), caption: "Making the case to the chief jury" },
  { src: m(22), caption: "Stations mid-battle", span: "wide" },
  { src: m(27), caption: "Team Neha & Swati — plated", span: "tall" },
  { src: m(13), caption: "Down to the wire" },
  { src: m(18), caption: "Tasting, twice" },
  { src: m(19), caption: "Besan, reinvented" },
  { src: m(20), caption: "Focus at the pass" },
  { src: m(21), caption: "The garnish that mattered" },
  { src: m(24), caption: "Clock ticking" },
  { src: m(25), caption: "Judges' rounds" },
  { src: m(26), caption: "Every plate photographed" },
  { src: m(28), caption: "Scores going down" },
  { src: m(30), caption: "Almost time" },
];

export const HONOUR = [
  { src: m(33), caption: "Certificates & the crown" },
  { src: m(36), caption: "Champions, Season One" },
];

export const EVENT_DATE = "2026-08-08T08:00:00+05:30";
