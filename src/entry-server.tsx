import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Layout } from "./components/Layout";
import { towns } from "./data/towns";
import { Home } from "./pages/Home";
import { About, Accessibility, Contact, Employment, NotFound, Parties, Privacy, Reservations, Terms, TownPage } from "./pages/Inside";
import { Menu } from "./pages/Menu";
export { jsonLd, metaFor, routes, SITE_URL } from "./lib/seo";
export { menuGroups } from "./data/menu";
export { faqs, site } from "./data/site";

const pages: Record<string, () => ReactNode> = {
  "/": Home, "/menu/": Menu, "/parties/": Parties, "/about/": About, "/contact/": Contact,
  "/reservations/": Reservations, "/employment/": Employment, "/privacy/": Privacy, "/terms/": Terms, "/accessibility/": Accessibility,
};
for (const t of towns) pages[`/near/${t.slug}/`] = () => <TownPage t={t} />;

export function render(path: string): string {
  const Page = pages[path] ?? NotFound;
  return renderToStaticMarkup(<Layout path={path}><Page /></Layout>).replaceAll("&#x27;", "’");
}
