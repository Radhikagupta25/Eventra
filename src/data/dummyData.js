import localTrainImg from "../assets/local-train.jpg";
import techSummitImg from "../assets/tech-summit.jpg";
import comedyNightImg from "../assets/comedy-night.webp";
import artAfterDarkImg from "../assets/art-after-dark.jpg";
import foodFestImg from "../assets/food-fest.jpg";
import cricketMatchImg from "../assets/cricket-match.webp";
import designWorkshopImg from "../assets/design-workshop.webp";
import jazzEveningImg from "../assets/jazz-evening.jpg";

export const CATEGORIES = [
  { id: "music", label: "Music", icon: "Music2" },
  { id: "sports", label: "Sports", icon: "Trophy" },
  { id: "comedy", label: "Comedy", icon: "Mic2" },
  { id: "technology", label: "Tech", icon: "Cpu" },
  { id: "art", label: "Art", icon: "Palette" },
  { id: "food", label: "Food", icon: "UtensilsCrossed" },
  { id: "workshops", label: "Workshops", icon: "PencilRuler" },
];

export const FRIENDS = [
  { id: "u-radhika", name: "Radhika", avatar: "R", color: "#D98FA8" },
  { id: "u-aditi", name: "Aditi", avatar: "A", color: "#A78BCE" },
  { id: "u-priya", name: "Priya", avatar: "P", color: "#718F71" },
  { id: "u-ananya", name: "Ananya", avatar: "An", color: "#6F3D5A" },
  { id: "u-arjun", name: "Arjun", avatar: "Ar", color: "#8C5875" },
  { id: "u-mehak", name: "Mehak", avatar: "M", color: "#CDBBE6" },
];

export const CURRENT_USER = {
  id: "u-you",
  name: "You",
  avatar: "Y",
  color: "#33242D",
};

export const EVENTS = [
  {
    id: "evt-local-train",
    title: "The Local Train — Live",
    category: "music",
    date: "2026-08-28",
    displayDate: "28 Aug",
    time: "7:00 PM",
    venue: "Jawaharlal Nehru Stadium",
    city: "New Delhi",
    price: 1200,
    rating: 4.8,
    image: localTrainImg,
    friendsInterested: ["u-priya", "u-arjun", "u-mehak"],
    description:
      "The Local Train brings their signature blend of indie rock and soulful lyricism to Delhi for one night only. Expect a three-hour set spanning their entire discography, with a live band, layered visuals, and the kind of crowd energy this city is known for.",
    highlights: [
      "Live performance",
      "3-hour experience",
      "Food & beverages",
      "Limited tickets",
    ],
    tickets: [
      { id: "general", label: "General", price: 1200 },
      { id: "vip", label: "VIP", price: 2500 },
    ],
  },
  {
    id: "evt-tech-summit",
    title: "Delhi Tech Summit",
    category: "technology",
    date: "2026-08-30",
    displayDate: "30 Aug",
    time: "10:00 AM",
    venue: "Aerocity Convention Centre",
    city: "Aerocity",
    price: 799,
    rating: 4.6,
    image: techSummitImg,
    friendsInterested: ["u-aditi", "u-arjun"],
    description:
      "A day of talks and workshops from builders across AI, product, and infrastructure. Delhi Tech Summit brings together founders, engineers, and designers for hands-on sessions, panel discussions, and a startup showcase floor.",
    highlights: [
      "12+ speaker sessions",
      "Startup showcase",
      "Networking lunch",
      "Workshop tracks",
    ],
    tickets: [
      { id: "general", label: "General", price: 799 },
      { id: "vip", label: "VIP All-Access", price: 1899 },
    ],
  },
  {
    id: "evt-comedy-night",
    title: "Comedy Night: Stand Up Delhi",
    category: "comedy",
    date: "2026-08-22",
    displayDate: "22 Aug",
    time: "8:00 PM",
    venue: "The Laugh Factory",
    city: "Gurgaon",
    price: 699,
    rating: 4.7,
    image: comedyNightImg,
    friendsInterested: ["u-radhika", "u-priya", "u-ananya", "u-mehak"],
    description:
      "Five of Delhi NCR's sharpest comedians share the stage for a night of new material and crowd work. Intimate venue, no phones on stage, and a bar that stays open through the show.",
    highlights: [
      "5 comedians",
      "Intimate venue",
      "18+ show",
      "Cash bar",
    ],
    tickets: [
      { id: "general", label: "General", price: 699 },
      { id: "front-row", label: "Front Row", price: 1099 },
    ],
  },
  {
    id: "evt-art-after-dark",
    title: "Art After Dark",
    category: "art",
    date: "2026-09-05",
    displayDate: "5 Sep",
    time: "6:30 PM",
    venue: "Hauz Khas Gallery Row",
    city: "Hauz Khas",
    price: 499,
    rating: 4.5,
    image: artAfterDarkImg,
    friendsInterested: ["u-aditi"],
    description:
      "Six galleries across Hauz Khas Village open their doors after hours for a self-paced walking exhibition. Live sketch artists, an outdoor installation, and small-batch wine pairings along the route.",
    highlights: [
      "6 galleries",
      "Live sketch artists",
      "Wine pairings",
      "Self-paced route",
    ],
    tickets: [{ id: "general", label: "General", price: 499 }],
  },
  {
    id: "evt-food-fest",
    title: "Indie Food Festival",
    category: "food",
    date: "2026-09-12",
    displayDate: "12 Sep",
    time: "12:00 PM",
    venue: "Noida Sector 18 Grounds",
    city: "Noida",
    price: 599,
    rating: 4.4,
    image: foodFestImg,
    friendsInterested: ["u-mehak", "u-radhika"],
    description:
      "Forty independent food brands, one afternoon. From Old Delhi-style street food reinvented to fusion desserts, this is a tasting trail for people who plan their weekends around food.",
    highlights: [
      "40+ food stalls",
      "Live cooking demos",
      "Kid-friendly",
      "All-day entry",
    ],
    tickets: [{ id: "general", label: "Entry Pass", price: 599 }],
  },
  {
    id: "evt-cricket",
    title: "India vs Australia",
    category: "sports",
    date: "2026-09-04",
    displayDate: "4 Sep",
    time: "2:00 PM",
    venue: "Arun Jaitley Stadium",
    city: "New Delhi",
    price: 1500,
    rating: 4.9,
    image: cricketMatchImg,
    friendsInterested: ["u-arjun", "u-aditi", "u-priya", "u-ananya", "u-mehak"],
    description:
      "The second ODI of the series comes to Delhi. Expect a full house, a buzzing North Stand, and a top-order battle that could decide the series.",
    highlights: ["International fixture", "Full stadium", "Food court access", "Gates open 2 hrs early"],
    tickets: [
      { id: "general", label: "General Stand", price: 1500 },
      { id: "premium", label: "Premium Stand", price: 3200 },
    ],
  },
  {
    id: "evt-ui-workshop",
    title: "Hands-on: Product Design Workshop",
    category: "workshops",
    date: "2026-09-08",
    displayDate: "8 Sep",
    time: "11:00 AM",
    venue: "WeWork Cyber Hub",
    city: "Gurgaon",
    price: 899,
    rating: 4.6,
    image: designWorkshopImg,
    friendsInterested: ["u-mehak"],
    description:
      "A half-day, hands-on session on product design fundamentals — from problem framing to prototyping — led by practicing product designers. Small batch size, laptops required.",
    highlights: ["Small batch (25 seats)", "Hands-on exercises", "Take-home templates", "Certificate"],
    tickets: [{ id: "general", label: "Seat", price: 899 }],
  },
  {
    id: "evt-jazz-evening",
    title: "An Evening of Jazz",
    category: "music",
    date: "2026-08-24",
    displayDate: "24 Aug",
    time: "7:30 PM",
    venue: "The Piano Man Jazz Club",
    city: "Gurgaon",
    price: 899,
    rating: 4.7,
    image: jazzEveningImg,
    friendsInterested: ["u-radhika"],
    description:
      "An intimate jazz set featuring a rotating quartet of Delhi NCR's finest session musicians. Table seating, a curated bar menu, and a strict no-talking-during-sets policy.",
    highlights: ["Table seating", "Curated bar menu", "Quartet lineup", "Two sets"],
    tickets: [{ id: "general", label: "Table Seat", price: 899 }],
  },
];

export const getEventById = (id) => EVENTS.find((e) => e.id === id);

export const getFriendById = (id) => FRIENDS.find((f) => f.id === id);

// ---- Seed plans (used to bootstrap localStorage on first load) ----

export const SEED_PLANS = [
  {
    id: "plan-local-train-squad",
    eventId: "evt-local-train",
    name: "The Local Train Squad",
    createdAt: "2026-08-05T10:00:00.000Z",
    members: [
      { userId: "u-you", status: "confirmed" },
      { userId: "u-priya", status: "confirmed" },
      { userId: "u-arjun", status: "confirmed" },
      { userId: "u-mehak", status: "pending" },
    ],
    itinerary: [
      { id: "it-1", time: "5:30 PM", label: "Leave campus", note: "Meet at the main gate" },
      { id: "it-2", time: "6:15 PM", label: "Reach venue", note: "Park at Gate 4" },
      { id: "it-3", time: "6:30 PM", label: "Dinner", note: "Quick bite near the venue" },
      { id: "it-4", time: "7:00 PM", label: "The Local Train — Live", note: "Doors open, find our block" },
      { id: "it-5", time: "10:15 PM", label: "Head back", note: "Shared cab home" },
    ],
    expenses: [
      {
        id: "exp-tickets",
        name: "Tickets",
        amount: 4800,
        paidBy: "u-you",
        split: "equal",
        participants: ["u-you", "u-priya", "u-arjun", "u-mehak"],
        settled: false,
      },
      {
        id: "exp-cab",
        name: "Cab",
        amount: 720,
        paidBy: "u-arjun",
        split: "equal",
        participants: ["u-you", "u-priya", "u-arjun", "u-mehak"],
        settled: false,
      },
      {
        id: "exp-dinner",
        name: "Dinner",
        amount: 1200,
        paidBy: "u-priya",
        split: "equal",
        participants: ["u-you", "u-priya", "u-arjun"],
        settled: false,
      },
    ],
    notes: [
      { id: "n-1", text: "Priya joined the plan.", at: "2026-08-05T11:00:00.000Z", system: true },
      { id: "n-2", text: "Cab booked for 5:15 PM pickup?", at: "2026-08-06T09:12:00.000Z", author: "u-arjun" },
      { id: "n-3", text: "Should we eat before the concert or after?", at: "2026-08-06T14:30:00.000Z", author: "u-priya" },
    ],
  },
  {
    id: "plan-india-australia",
    eventId: "evt-cricket",
    name: "India vs Australia Crew",
    createdAt: "2026-08-01T09:00:00.000Z",
    members: [
      { userId: "u-you", status: "confirmed" },
      { userId: "u-aditi", status: "confirmed" },
      { userId: "u-arjun", status: "confirmed" },
      { userId: "u-ananya", status: "pending" },
      { userId: "u-mehak", status: "confirmed" },
      { userId: "u-priya", status: "pending" },
    ],
    itinerary: [
      { id: "it-1", time: "11:30 AM", label: "Meet at metro station", note: "Rajiv Chowk gate 2" },
      { id: "it-2", time: "1:00 PM", label: "Reach stadium", note: "Security check takes time" },
      { id: "it-3", time: "2:00 PM", label: "India vs Australia", note: "North Stand, Block C" },
    ],
    expenses: [
      {
        id: "exp-tickets",
        name: "Tickets",
        amount: 9000,
        paidBy: "u-you",
        split: "equal",
        participants: ["u-you", "u-aditi", "u-arjun", "u-ananya", "u-mehak", "u-priya"],
        settled: false,
      },
    ],
    notes: [{ id: "n-1", text: "Ananya joined the plan.", at: "2026-08-01T09:20:00.000Z", system: true }],
  },
];

export const MY_PLANS_PAST = [
  {
    id: "plan-comedy-night",
    eventId: "evt-comedy-night",
    name: "Comedy Night Crew",
    status: "completed",
    membersCount: 4,
    total: 2796,
  },
];