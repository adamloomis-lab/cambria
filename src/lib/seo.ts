import { menuGroups } from "../data/menu";
import { faqs, profiles, site, SITE_URL } from "../data/site";
import { towns } from "../data/towns";
import { DAYS, SPECIALS, WEEK } from "./hours";
export { SITE_URL };

type Meta = { title: string; description: string; name: string; noindex?: boolean };
const metas: Record<string, Meta> = {
  "/": { name: "Home", title: "Cambria’s Bistro | Italian Restaurant in Wadsworth, Ohio", description: "Family owned Italian restaurant and bar at 132 Main St in downtown Wadsworth, Ohio. Nonna’s lasagna, stuffed shells, stromboli, wine and cocktails. Book a table." },
  "/menu/": { name: "Menu", title: "Menu and Prices | Cambria’s Bistro, Wadsworth OH", description: "See the full Cambria’s Bistro menu with prices: lasagna, stuffed shells, carbonara, stromboli, flatbreads, burgers, kids meals and dessert in Wadsworth, Ohio." },
  "/parties/": { name: "Parties", title: "Private Parties and Catering in Wadsworth | Cambria’s Bistro", description: "Host a shower, rehearsal dinner, birthday or luncheon at Cambria’s Bistro in Wadsworth, Ohio, or have us cater your place. Send your date and headcount." },
  "/about/": { name: "Our story", title: "Our Story | Cambria’s Bistro, Downtown Wadsworth", description: "How Roni and Sean Kemmerer turned a downtown Wadsworth wine bar into Cambria’s Bistro, a family Italian restaurant with recipes Roni grew up on." },
  "/contact/": { name: "Visit", title: "Hours, Parking and Directions | Cambria’s Bistro Wadsworth", description: "Find Cambria’s Bistro at 132 Main St, Wadsworth, OH 44281. Hours, holiday hours, parking, directions and phone numbers, plus an easy way to send us a note." },
  "/reservations/": { name: "Reservations", title: "Reserve a Table | Cambria’s Bistro, Wadsworth Ohio", description: "Request a table for up to 10 at Cambria’s Bistro in downtown Wadsworth. See open times for your day, or call (330) 331-5282 for bigger groups." },
  "/employment/": { name: "Work with us", title: "Restaurant Jobs in Wadsworth, Ohio | Cambria’s Bistro", description: "Apply to work at Cambria’s Bistro in downtown Wadsworth. Server, cook, bartender, dishwasher and host jobs. The application takes about two minutes." },
  "/privacy/": { name: "Privacy", title: "Privacy | Cambria’s Bistro", description: "What Cambria’s Bistro collects on this website, why we need it, who handles it for us and how to have your information corrected or deleted." },
  "/terms/": { name: "Terms", title: "Terms of Use | Cambria’s Bistro", description: "The terms for using cambriasbistro.com, including how reservation requests, party requests, menu prices and links to other sites work." },
  "/accessibility/": { name: "Accessibility", title: "Accessibility | Cambria’s Bistro", description: "How Cambria’s Bistro keeps this website and our Wadsworth restaurant accessible, and who to call if something isn’t working for you." },
};
for (const t of towns) metas[`/near/${t.slug}/`] = { name: `From ${t.name}`, title: `${t.title} | Cambria’s Bistro`, description: t.description };

export const routes = Object.keys(metas);
export const metaFor = (p: string): Meta =>
  metas[p] ?? { name: "Not found", title: "Page not found | Cambria’s Bistro", description: "That page isn’t here. See the menu or reserve a table at Cambria’s Bistro in Wadsworth, Ohio.", noindex: true };

const plain = (s: string) => s.replace(/’/g, "'");
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const ID = `${SITE_URL}/#restaurant`;

const restaurant = {
  "@type": "Restaurant", "@id": ID, name: plain(site.name), url: `${SITE_URL}/`,
  image: [`${SITE_URL}/og.jpg`, `${SITE_URL}/img/interior-engaged-1400.webp`],
  logo: `${SITE_URL}/apple-touch-icon.png`, telephone: "+1-330-331-5357", priceRange: "$$",
  servesCuisine: ["Italian", "American"], description: plain(metas["/"].description),
  hasMenu: `${SITE_URL}/menu/`, acceptsReservations: `${SITE_URL}/reservations/`,
  address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.city, addressRegion: site.state, postalCode: site.zip, addressCountry: "US" },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  hasMap: profiles.find(p => p.icon === "google")!.href,
  contactPoint: { "@type": "ContactPoint", contactType: "reservations", telephone: "+1-330-331-5282" },
  openingHoursSpecification: WEEK.flatMap((w, i) => (w ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAYS[i], opens: hhmm(w.open), closes: hhmm(w.close) }] : [])),
  specialOpeningHoursSpecification: SPECIALS.map(s => ({ "@type": "OpeningHoursSpecification", validFrom: s.date, validThrough: s.date, opens: hhmm(s.win?.open ?? 0), closes: hhmm(s.win?.close ?? 0) })),
  areaServed: ["Wadsworth", ...towns.map(t => t.name)].map(n => ({ "@type": "City", name: `${n}, OH` })),
  sameAs: profiles.map(p => p.href),
};

export function jsonLd(path: string) {
  const m = metaFor(path);
  const url = SITE_URL + path;
  const graph: object[] = [
    restaurant,
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: plain(site.name), publisher: { "@id": ID } },
    { "@type": "WebPage", "@id": `${url}#page`, url, name: plain(m.title), description: plain(m.description), isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": ID } },
  ];
  if (path !== "/" && !m.noindex)
    graph.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` }, { "@type": "ListItem", position: 2, name: plain(m.name), item: url }] });
  if (path === "/contact/")
    graph.push({ "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })) });
  if (path === "/menu/")
    graph.push({
      "@type": "Menu", "@id": `${SITE_URL}/menu/#menu`, name: "Cambria's Bistro menu", provider: { "@id": ID },
      hasMenuSection: menuGroups.map(g => ({
        "@type": "MenuSection", name: g.title,
        hasMenuItem: g.items.map(i => {
          const n = i.price?.match(/\d+(\.\d+)?/)?.[0];
          return { "@type": "MenuItem", name: i.name, ...(i.desc ? { description: i.desc } : {}), ...(n ? { offers: { "@type": "Offer", price: n, priceCurrency: "USD" } } : {}) };
        }),
      })),
    });
  return { "@context": "https://schema.org", "@graph": graph };
}
