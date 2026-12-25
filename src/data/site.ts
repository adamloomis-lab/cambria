import { now } from "../lib/hours";
// Every fact on the site, in one place. Where a fact came from is noted beside it.
export const SITE_URL = "https://cambriasbistro.com";

export const site = {
  name: "Cambria’s Bistro",
  phone: "(330) 331-5357",
  phoneHref: "tel:+13303315357",
  // Reservations and catering line
  bookPhone: "(330) 331-5282",
  bookPhoneHref: "tel:+13303315282",
  street: "132 Main St",
  city: "Wadsworth",
  state: "OH",
  zip: "44281",
  geo: { lat: 41.0247917, lng: -81.729927 }, // Google's pin
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=132+Main+St+Wadsworth+OH+44281&destination_place_id=ChIJ7-n8a0zNMIgRj31o-fnpUIs",
  mapEmbed: "https://www.google.com/maps?q=132+Main+St+Wadsworth+OH+44281&output=embed",
  parking: "https://parkwadsworth.com/?destination=cambria",
  doordash:
    "https://www.doordash.com/store/cambria%E2%80%99s-bistro-(132-main-st)-132-main-st-wadsworth-32761217/52639746/",
  hub: "https://hub.cambriasbistro.com",
  maxOnline: 10, // the booking system's own limit
};

// Each one checked against the address, the owner or the phone number.
export const profiles = [
  { icon: "facebook", name: "Facebook", href: "https://www.facebook.com/CambriasBistro" },
  { icon: "instagram", name: "Instagram", href: "https://www.instagram.com/cambriasbistro/" },
  { icon: "google", name: "Google", href: "https://www.google.com/maps?cid=10038780829249338767" },
  { icon: "yelp", name: "Yelp", href: "https://www.yelp.com/biz/cambria-s-bistro-wadsworth" },
  {
    icon: "tripadvisor",
    name: "Tripadvisor",
    href: "https://www.tripadvisor.com/Restaurant_Review-g51089-d34375112-Reviews-Cambria_s_Bistro-Wadsworth_Ohio.html",
  },
];

export const nav = [
  { href: "/menu/", label: "Menu" },
  { href: "/#events", label: "Events" },
  { href: "/parties/", label: "Parties" },
  { href: "/about/", label: "Our story" },
  { href: "/contact/", label: "Visit" },
];

// The people on the menu. `dish` must match a menu item exactly: the build stops if it doesn't.
export type Person = { name: string; dish: string; line: string; kid?: boolean };
export const family: Person[] = [
  { name: "Nonna", dish: "Nonna's Lasagna", line: "Nonna’s at the head of the table. Nobody argues." },
  { name: "Pop", dish: "Pop's Stuffed Shells", line: "Pop does the shells." },
  { name: "Mimi", dish: "Mimi's Spaghetti Marinara", line: "Mimi keeps it simple." },
  { name: "Papaw", dish: "The Italian Job", line: "Papaw rolls the stromboli." },
  { name: "Erin", dish: "Erin's Carbonara", line: "Erin put peas in it. Erin was right." },
  { name: "Braden", dish: "Braden's Panino a la Polpette", line: "Braden wants his meatballs on a hoagie." },
  { name: "Christian", dish: "Christian's Caponata", line: "Christian brought the eggplant." },
  { name: "Kristin", dish: "Kristin's Hot Hungarian Peppers", line: "Kristin likes it hot." },
  { name: "Tamara", dish: "Tamara's Provolone Fritto", line: "Tamara fried the cheese. Thank you, Tamara." },
  { name: "Cam", dish: "Cam's Chicken Wings", line: "Cam will count the wings." },
  { name: "Lil’ Chef", dish: "Lil' Chef's Fried Pickles", line: "Lil’ Chef is in charge of pickles." },
  { name: "Chet", dish: "Chet's Chocolate Chip Cannoli", line: "Save room for Chet." },
  { name: "Kennedy", dish: "Kennedy's Spaghetti & Meatball", line: "Kennedy orders off the 10 and under menu.", kid: true },
  { name: "Paxton", dish: "Paxton's Chicken Tenders (3)", line: "Paxton will be having the tenders.", kid: true },
  { name: "Kalli", dish: "Kalli's Fettuccine Alfredo", line: "Kalli takes her noodles seriously.", kid: true },
];

// Weekly deals from the pinned post on Cambria's own Facebook page, dated October 20.
export const nights = [
  {
    dow: 2,
    day: "Tuesday",
    name: "Table for Twos-day",
    price: "$35 for two",
    text: "Two dinners, two salads and grilled baguettes. Pick fettuccine alfredo or spaghetti and meatballs.",
    when: "4 to close",
  },
  {
    dow: 3,
    day: "Wednesday",
    name: "Wild Wednesday",
    price: "$17.99",
    text: "All you can eat pasta with a side salad to start. Wine is $1 off by the glass and $3 off by the bottle. Dine in only.",
    when: "4 to close",
  },
  {
    dow: 4,
    day: "Thursday",
    name: "Treat Yourself Thursday",
    price: "$10 flatbreads",
    text: "Pepperoni or sausage flatbreads. Drafts are $2 off and martinis are $3 off.",
    when: "4 to 6",
  },
  {
    dow: 5,
    day: "Friday",
    name: "Happy Hour Fri-yay",
    price: "$4 to $10",
    text: "Burger and chips for $10, soup and a side salad for $8, White Claws for $4.",
    when: "3 to 6",
  },
];

// What's coming up, from the restaurant's own Facebook posts of December 12 and 23, 2026.
// `until` is the last day a row shows: it hides itself after that, so nothing past stays up.
// Events published in Cambria's Hub are added to the same list by the page.
export type Coming = { until: string; big: string; when: string; title: string; text: string; link?: { href: string; label: string } };
const all: Coming[] = [
  {
    until: "2026-12-31", big: "Dec 31", when: "Thursday, 4 to 8", title: "New Year’s Eve dinner",
    text: "Every table is booked. There may be a bar seat left, so call and ask. Hosting at home? You can order catering ahead.",
    link: { href: "tel:+13303315357", label: "Call (330) 331-5357" },
  },
  {
    until: "2027-01-20", big: "Mid Jan", when: "Exact day to come", title: "A new menu",
    text: "Customer favorites, plus dishes you’ve been asking us for.",
  },
  {
    until: "2027-01-31", big: "Jan 31", when: "Last day to order one", title: "Holiday cocktails",
    text: "There are seven, including a Gingerbread Man Martini, a Jingle Cran Fizz and Pomegranate Ginger Sangria.",
  },
];
export const coming = all.filter(c => c.until >= now().iso);

// Google reviews, word for word. `quote` must appear inside `full`: the build checks.
export type Review = { who: string; full: string; quote: string };
const whole = (who: string, full: string): Review => ({ who, full, quote: full });
export const reviews = {
  joe: whole(
    "Joe Werner",
    "Food was amazing! Service was great! It's quality food and not chain style. If you want some finer Italian style food, this is the place."
  ),
  sarah: whole(
    "Sarah P",
    "LOVE their stuffed shells! Portion size is big. Service is friendly, atmosphere is cozy. So glad to have a family run Italian food option in Wadsworth!"
  ),
  jason: whole(
    "Jason Turner",
    "Papaw's stromboli was big enough for three people! Fantastic food and even better service!"
  ),
  kelly: whole("Kelly Smouse", "The best gluten free pasta I have ever had!"),
  kevin: whole(
    "Kevin Evans",
    "Stopped in for dinner and a drink and we weren’t disappointed. The lasagna was huge and perfect. Also try the Italian Margarita. Met the owners and they were also wonderful! Highly recommend."
  ),
  lb: whole(
    "L B",
    "We hosted a baby shower and it was so fantastic! Roni went above and beyond and made my daughter’s baby shower so amazing. We will definitely host our next event here!"
  ),
  jamie: {
    who: "Jamie Coulter",
    full: "We had 25 people gather at Cambria Bistro for a luncheon after a funeral. The owner was awesome to work with leading up to our reservation. The service was attentive and professional. All of our guests raved about the food, which they had a choice between lasagna and chicken piccata.",
    quote:
      "The owner was awesome to work with leading up to our reservation. The service was attentive and professional.",
  },
};
for (const r of Object.values(reviews))
  if (!r.full.includes(r.quote)) throw new Error(`Review by ${r.who} is not word for word`);

export const faqs = [
  {
    q: "Do I need a reservation?",
    a: "It helps, especially on weekends. Book online for up to 10 people, or call (330) 331-5282 for a bigger group.",
  },
  {
    q: "Do you have gluten free pasta?",
    a: "Yes. Swap gluten free penne into most pastas for $3 more. Tell your server about any allergy, because dishes can come into contact with common allergens.",
  },
  {
    q: "What about vegetarians?",
    a: "You’ll eat well. Try the caponata, the stuffed shells, the stuffed gnocchi or the cacio e pepe.",
  },
  {
    q: "Can I get it to go?",
    a: "Yes. Call (330) 331-5357 and we’ll box it up, or order through DoorDash.",
  },
  {
    q: "Is there a kids menu?",
    a: "There is, for guests 10 and under. Meals are $6 or $7 and come with a drink.",
  },
  {
    q: "Is the restaurant wheelchair accessible?",
    a: "Yes, including the entrance, seating and restroom. Call ahead if you’d like us to hold a table that’s easy to get to.",
  },
];
