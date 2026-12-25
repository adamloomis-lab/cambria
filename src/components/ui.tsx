import type { ReactNode } from "react";
import brand from "../data/brand-icons.json";
import images from "../data/images.json";
import logo from "../data/logo.json";
import { menuGroups } from "../data/menu";
import { family, site, type Review } from "../data/site";
import { DAYS, SPECIALS, WEEK, shortDate, span } from "../lib/hours";

const manifest = images as Record<string, { w: number; h: number; widths: number[] }>;

// Real <img> with AVIF and WebP sources and its size baked in, so nothing jumps.
export function Pic({ name, alt, sizes = "100vw", eager, high, className }: {
  name: string; alt: string; sizes?: string; eager?: boolean; high?: boolean; className?: string;
}) {
  const m = manifest[name];
  if (!m) throw new Error(`Unknown image: ${name}`);
  const set = (ext: string) => m.widths.map(w => `/img/${name}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <img src={`/img/${name}-${m.widths[1]}.webp`} srcSet={set("webp")} sizes={sizes} width={m.w} height={m.h}
        alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={high ? "high" : undefined} decoding="async" />
    </picture>
  );
}

export const Logo = () => (
  <svg viewBox={logo.viewBox} fill="currentColor" aria-hidden="true" className="logo"><path d={logo.d} fillRule="evenodd" /></svg>
);

const INSTA =
  "M7.5 2h9A5.500 5.500 0 0 1 22 7.500v9a5.500 5.500 0 0 1-5.500 5.500h-9A5.500 5.500 0 0 1 2 16.500v-9A5.500 5.500 0 0 1 7.500 2Zm0 2A3.500 3.500 0 0 0 4 7.500v9A3.500 3.500 0 0 0 7.500 20h9a3.500 3.500 0 0 0 3.500-3.500v-9A3.500 3.500 0 0 0 16.500 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.300-3.400a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400Z";
export function BrandIcon({ name }: { name: string }) {
  const d = name === "instagram" ? INSTA : (brand as Record<string, string>)[name];
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d={d} fillRule="evenodd" /></svg>;
}

export function Btn({ href, children, light, className = "" }: { href: string; children: ReactNode; light?: boolean; className?: string }) {
  const out = /^https?:/.test(href);
  return (
    <a href={href} className={`btn${light ? " btn-light" : ""} ${className}`} {...(out ? { target: "_blank", rel: "noopener" } : {})}>
      {children}
    </a>
  );
}
export const Out = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} target="_blank" rel="noopener" className={className}>{children}</a>
);

export const item = (name: string) => {
  const it = menuGroups.flatMap(g => g.items).find(i => i.name === name);
  if (!it) throw new Error(`Not on the menu: ${name}`);
  return it;
};
// Family names on the menu are written in the logo's script.
const NAMES = [...family.map(p => p.name.replace("’", "'")), "Papaw"];
// The printed menu leaves the dollar sign off a few prices.
export const money = (p: string) => p.trim().replace(/(^|[A-Za-z] )(\d)/, "$1$$$2");

export function DishName({ name }: { name: string }) {
  const who = NAMES.find(n => name.startsWith(`${n}'s `));
  return who ? <><span className="script">{who}’s</span> {name.slice(who.length + 3)}</> : <>{name.replace(/'/g, "’").replace(/"([^"]+)"/g, "“$1”")}</>;
}

const Steel = ({ id }: { id: string }) => (
  <defs><linearGradient id={id} x1="0" x2="1"><stop offset="0" stopColor="#8f999d" /><stop offset=".3" stopColor="#e9eded" /><stop offset=".55" stopColor="#c3cbcd" /><stop offset=".8" stopColor="#f4f6f6" /><stop offset="1" stopColor="#858f93" /></linearGradient></defs>
);
export const Fork = () => (
  <svg className="fork" viewBox="0 0 40 300" aria-hidden="true"><Steel id="steel" />
    <path d="M6 4c-1 34-2 58 1 74 2 10 9 13 10 22 1 40-3 120-3 176 0 12 3 20 6 20s6-8 6-20c0-56-4-136-3-176 1-9 8-12 10-22 3-16 2-40 1-74-.3-3-3-3-3.200 0l-1.300 56c-.2 4-3 4-3.200 0L25 4c-.2-3-3.200-3-3.400 0l-.4 56c0 4-2.400 4-2.400 0L18.400 4c-.2-3-3.200-3-3.400 0l-1.300 56c-.2 4-3 4-3.200 0L9.200 4C9 1 6.300 1 6 4Z" />
  </svg>
);
export const Knife = () => (
  <svg className="knife" viewBox="0 0 40 300" aria-hidden="true">
    <path d="M15 4c12 14 17 60 15 104-.6 16-3 28-8 34 2 40 5 96 4 134 0 12-3 20-6.500 20S13 288 13 276c0-60 1-200 2-272Z" />
  </svg>
);

export const Hours = () => (
  <table className="hours" data-hours>
    <caption className="sr">Opening hours</caption>
    <tbody>
      {[2, 3, 4, 5, 6, 0, 1].map(d => (
        <tr key={d} data-dow={d}><th scope="row">{DAYS[d]}</th><td>{span(WEEK[d])}</td></tr>
      ))}
    </tbody>
  </table>
);
export const HolidayHours = () => (
  <div className="holiday" data-holiday>
    <h3>Holiday hours</h3>
    <ul>{SPECIALS.map(s => <li key={s.date} data-date={s.date}><span>{shortDate(s.date)}</span> <b>{span(s.win)}</b></li>)}</ul>
  </div>
);

export const Quote = ({ r, className = "" }: { r: Review; className?: string }) => (
  <figure className={`note ${className}`}>
    <blockquote><p>{r.quote}</p></blockquote>
    <figcaption className="script">{r.who}</figcaption>
  </figure>
);

type F = { name: string; label: string; type?: string; required?: boolean; auto?: string; area?: boolean; half?: boolean; mode?: "numeric" };
export function Field({ name, label, type = "text", required, auto, area, half, mode }: F) {
  const p = { id: `f-${name}`, name, required, autoComplete: auto };
  return (
    <div className={`field${half ? " half" : ""}`}>
      <label htmlFor={p.id}>{label}{required ? "" : " (optional)"}</label>
      {area ? <textarea {...p} rows={4} /> : <input {...p} type={type} inputMode={mode} />}
    </div>
  );
}
export const Pick = ({ name, legend, options, required }: { name: string; legend: string; options: string[]; required?: boolean }) => (
  <fieldset className="pick">
    <legend>{legend}</legend>
    <div>{options.map((o, i) => <label key={o}><input type="radio" name={name} value={o} required={required} defaultChecked={!required && i === 0} /><span>{o}</span></label>)}</div>
  </fieldset>
);
export const FormEnd = ({ button, done, children }: { button: string; done: string; children: ReactNode }) => (
  <>
    <p className="form-error" role="alert" hidden />
    <button className="btn" type="submit">{button}</button>
    <template data-done={done}>{children}</template>
  </>
);
export const Trap = () => <p hidden><label>Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>;
export const Call = ({ book }: { book?: boolean }) =>
  <a href={book ? site.bookPhoneHref : site.phoneHref} className="tel">{book ? site.bookPhone : site.phone}</a>;

const PLATES: Record<string, string> = {
  "ravioli-cream": "Ravioli in a cream sauce with sun dried tomatoes and grilled bread",
  salad: "Arugula salad with strawberries, red onion and crumbled cheese",
  cavatelli: "Cavatelli and chicken in a green herb sauce with grilled bread",
  "ravioli-bolognese": "Ravioli under a thick meat sauce with parsley",
  bolognese: "Wide noodles under a thick meat sauce with grilled bread",
  spaghetti: "Spaghetti in tomato sauce with basil and garlic bread",
  cutlet: "Breaded cutlets in marinara with parsley",
  gnocchi: "Gnocchi with spinach and shaved parmesan",
};
/** Plates that slide down the table as the page scrolls. */
export function Belt({ plates }: { plates: string[] }) {
  return <div className="belt" data-belt>{plates.map(n => <Pic key={n} name={`plate-${n}`} alt={PLATES[n]} sizes="(max-width: 760px) 62vw, 27vw" />)}</div>;
}
