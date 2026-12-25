import type { ReactNode } from "react";
import { nav, profiles, site } from "../data/site";
import { towns } from "../data/towns";
import { noticesByDay, SPECIALS } from "../lib/hours";
import { BrandIcon, Btn, Logo, Out } from "./ui";

const strip = `(function(n,p){var t=n[new Date().toLocaleDateString("en-CA",{timeZone:"America/New_York"})];if(t){p.textContent=p.dataset.said=t;p.hidden=false}})(${JSON.stringify(noticesByDay(SPECIALS))},document.currentScript.previousElementSibling)`;

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  const here = (h: string) => (path === h ? ("page" as const) : undefined);
  return (
    <>
      <a href="#main" className="skip">Skip to the main part</a>
      <p className="strip" data-notice hidden />
      <script dangerouslySetInnerHTML={{ __html: strip }} />
      <header className={`top${path === "/" ? " home" : ""}`}>
        <a href="/" className="brand" aria-label="Cambria’s Bistro, home"><Logo /></a>
        {path === "/" && <a href="/contact/" className="where">132 Main St<span>, Wadsworth</span></a>}
        <nav aria-label="Main" className="nav">
          {nav.map(n => <a key={n.href} href={n.href} aria-current={here(n.href)}>{n.label}</a>)}
        </nav>
        {path !== "/reservations/" && <Btn href="/reservations/" className="btn-top">Reserve a table</Btn>}
        <button type="button" className="burger" aria-expanded="false" aria-controls="sheet" aria-label="Open the site menu" data-burger><svg viewBox="0 0 26 18" width="26" height="18" aria-hidden="true"><path d="M1 2h24M1 9h24M1 16h24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" /></svg></button>
      </header>
      <dialog id="sheet" className="sheet" aria-label="Site menu">
        <div className="sheet-top"><Logo /><button type="button" className="sheet-close" data-close>Close</button></div>
        <nav aria-label="Phone">
          <a href="/" aria-current={here("/")}>Home</a>
          {nav.map(n => <a key={n.href} href={n.href} aria-current={here(n.href)}>{n.href === "/menu/" ? "Food menu" : n.label}</a>)}
        </nav>
        <Btn href="/reservations/" light>Reserve a table</Btn>
        <p>Dining and takeout <a href={site.phoneHref}>{site.phone}</a><br />Reservations and parties <a href={site.bookPhoneHref}>{site.bookPhone}</a><br /><Out href={site.directions}>{site.street}, {site.city}</Out></p>
      </dialog>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="foot">
        <div className="foot-top">
          <a href="/" className="foot-logo" aria-label="Cambria’s Bistro, home"><Logo /></a>
          <address>
            <Out href={site.directions}>{site.street}<br />{site.city}, {site.state} {site.zip}</Out>
          </address>
          <ul>
            <li>Dining and takeout <a href={site.phoneHref}>{site.phone}</a></li>
            <li>Reservations and parties <a href={site.bookPhoneHref}>{site.bookPhone}</a></li>
          </ul>
          <ul className="social" aria-label="Find us online">
            {profiles.map(p => <li key={p.name}><Out href={p.href}><BrandIcon name={p.icon} /><span className="sr">Cambria’s Bistro on {p.name}</span></Out></li>)}
          </ul>
        </div>
        <nav aria-label="Footer" className="foot-nav">
          <ul>
            {[...nav, { href: "/reservations/", label: "Reservations" }, { href: "/employment/", label: "Work with us" }].map(n => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
          </ul>
          <ul aria-label="Coming from">
            {towns.map(t => <li key={t.slug}><a href={`/near/${t.slug}/`}>From {t.name}</a></li>)}
          </ul>
        </nav>
        <div className="foot-end">
          <span>© <span data-year>2026</span> Cambria’s Bistro</span>
          <a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a href="/accessibility/">Accessibility</a>
          <Out href="https://adamloomismarketing.com">Website by Adam Loomis Marketing</Out>
        </div>
      </footer>
      <section className="cookie" aria-label="Cookies" data-cookie hidden>
        <p>No tracking cookies here. Save your name for next time? <a href="/privacy/">Privacy</a></p>
        <div><button type="button" className="btn" data-ok>Save it</button><button type="button" className="btn btn-plain" data-no>No thanks</button></div>
      </section>
    </>
  );
}
