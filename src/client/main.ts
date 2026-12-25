// The only script on the site. Pages are complete without it.
import { addDays, clock, closureNotice, dow, fromHub, longDate, mins, nextOpen, now, shortDate, span, SPECIALS, statusLine, WEEK, winFor, type HubWindow, type Special } from "../lib/hours";

const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const HUB = "https://hub.cambriasbistro.com";
const BOOK = "(330) 331-5282";
const mem = (s: () => Storage) => ({
  get: (k: string) => { try { return s().getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { s().setItem(k, v); } catch { /* private mode */ } },
  del: (k: string) => { try { s().removeItem(k); } catch { /* private mode */ } },
});
const tab = mem(() => sessionStorage);
const kept = mem(() => localStorage);

/* ---------- The name on the place card ---------- */
let guest = tab.get("seat") ?? (kept.get("remember") === "yes" ? kept.get("seat") : null) ?? "";
function paintName() {
  $$("[data-you]").forEach(e => (e.textContent = guest || e.dataset.you!));
  $$("[data-comma-name]").forEach(e => {
    e.replaceChildren();
    if (!guest) return;
    const s = document.createElement("span");
    s.className = "script";
    s.textContent = guest;
    e.append(", ", s);
  });
}
function setName(v: string) {
  guest = v.trim().slice(0, 24);
  tab.set("seat", guest);
  if (kept.get("remember") === "yes") kept.set("seat", guest);
  paintName();
}
const nameBox = $<HTMLInputElement>("[data-name]");
if (nameBox) {
  if (guest) nameBox.value = guest;
  nameBox.addEventListener("input", () => setName(nameBox.value));
}
paintName();

/* ---------- Phone menu ---------- */
const sheet = $<HTMLDialogElement>("#sheet");
const burger = $("[data-burger]");
if (sheet && burger) {
  burger.addEventListener("click", () => { sheet.showModal(); burger.setAttribute("aria-expanded", "true"); });
  $("[data-close]", sheet)!.addEventListener("click", () => sheet.close());
  sheet.addEventListener("close", () => burger.setAttribute("aria-expanded", "false"));
  matchMedia("(min-width: 901px)").addEventListener("change", e => e.matches && sheet.close());
}

/* ---------- Hours, holidays and closures, always on Wadsworth time ---------- */
let specials: Special[] = SPECIALS;
function paintHours() {
  const st = statusLine(specials);
  $$("[data-status]").forEach(e => { e.textContent = st.text; e.classList.toggle("is-open", st.open); });
  const today = now().iso;
  const d = dow(today);
  $$("[data-dow]").forEach(e => {
    const is = Number(e.dataset.dow) === d;
    e.classList.toggle("today", is);
    // Each row is the next time that day comes around, so a holiday this week shows up right in the table.
    const day = addDays(today, (Number(e.dataset.dow) - d + 7) % 7);
    const say = span(winFor(day, specials)).replace("Noon", "noon").replace("Closed", "closed");
    const odd = specials.some(s => s.date === day);
    e.classList.toggle("odd", odd && !is);
    $("td", e)!.textContent = is ? `Today: ${say}` : odd ? `${shortDate(day).replace(/^\w+, /, "")}: ${say}` : span(WEEK[Number(e.dataset.dow)]);
  });
  $$("[data-night]").forEach(e => {
    // The next time each weekly deal runs, skipping holidays and special days.
    let day = today;
    for (let i = 0; i < 60 && (dow(day) !== Number(e.dataset.night) || specials.some(s => s.date === day)); i++) day = addDays(day, 1);
    e.classList.toggle("tonight", day === today);
    $("[data-next]", e)!.textContent = day === today ? "" : `Next one is ${shortDate(day)}`;
  });
  $$("[data-until]").forEach(e => (e.hidden = today > e.dataset.until!));
  $$("[data-holiday]").forEach(e => {
    const left = specials.filter(s => s.date >= today).slice(0, 8);
    e.hidden = !left.length;
    $("ul", e)!.replaceChildren(...left.map(s => {
      const li = document.createElement("li"), a = document.createElement("span"), b = document.createElement("b");
      a.textContent = shortDate(s.date); b.textContent = span(s.win); li.append(a, b);
      return li;
    }));
  });
  const list = $("[data-coming]");
  if (list) list.hidden = !$$("li", list).some(e => !e.hidden);
  // The strip already says we're closed, so the line under the place card says what to do about it.
  const spot = $(".table-hero [data-status]"), back = nextOpen(today, specials);
  if (spot && back && !st.open && !winFor(today, specials) && closureNotice(specials)) spot.textContent = `Book for ${shortDate(back.iso)} or later`;
  const note = closureNotice(specials), strip = $("[data-notice]");
  if (strip && strip.dataset.said !== (note ?? "")) { strip.dataset.said = note ?? ""; strip.textContent = note ?? ""; strip.hidden = !note; }
}
paintHours();
setInterval(paintHours, 60_000);
$$("[data-year]").forEach(e => (e.textContent = now().iso.slice(0, 4)));

// The Hub has the last word on hours, special days, party size and events. What's built
// into the page is only there until the Hub answers, or if it can't.
type HubEvent = { title: string; date: string; start_time: string; end_time: string; description: string };
type Feed = {
  events?: HubEvent[]; hours?: { dow: number; windows: HubWindow[] }[]; booking?: { max_party_online?: number };
  special_hours?: { date: string; closed: boolean; windows: HubWindow[]; reason: string }[];
};
let asked = 0;
const idle = (f: () => void) => ("requestIdleCallback" in window ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 1200));
async function readHub() {
  asked = Date.now();
  try {
    const r = await fetch(`${HUB}/api/site-feed`);
    if (!r.ok) return;
    const f = (await r.json()) as Feed;
    if (f.hours?.length === 7) for (const h of f.hours) WEEK[h.dow] = fromHub(h.windows ?? []);
    if (Array.isArray(f.special_hours)) specials = f.special_hours.map(s => {
      const own = SPECIALS.find(x => x.date === s.date);
      // Open with no times set in the Hub: the owner's flyer if it names some, or else a normal day.
      const win = s.closed ? null : fromHub(s.windows ?? []) ?? own?.win ?? WEEK[dow(s.date)];
      return { date: s.date, win, label: own?.label ?? "" };
    }).filter(s => !s.win || span(s.win) !== span(WEEK[dow(s.date)]));
    const most = f.booking?.max_party_online;
    if (most && most > 0) partyLimit(most);
    // Events the owners publish in the Hub join the list, soonest first.
    const list = $("[data-coming]"), have = new Set($$("h3", list ?? document.body).map(h => h.textContent!.toLowerCase()));
    for (const ev of (f.events ?? []).filter(x => x.title && x.date >= now().iso && !have.has(x.title.toLowerCase()))) {
      if (!list) break;
      const li = document.createElement("li"), side = document.createElement("div");
      const put = (tag: string, text: string, to: HTMLElement, cls = "") => { const n = document.createElement(tag); n.textContent = text; n.className = cls; to.append(n); };
      const t = (v: string) => clock(mins(v));
      li.dataset.until = ev.date;
      put("p", shortDate(ev.date).split(", ")[1], li, "coming-day");
      put("h3", ev.title, side);
      put("p", `${longDate(ev.date).split(",")[0]}${ev.start_time ? `, ${t(ev.start_time)}${ev.end_time ? ` to ${t(ev.end_time)}` : ""}` : ""}`, side, "coming-when");
      if (ev.description) put("p", ev.description, side);
      li.append(side);
      list.insertBefore(li, $$("li", list).find(x => x.dataset.until! > ev.date) ?? null);
    }
    paintHours();
  } catch { /* the hours built into the page still stand */ }
}
// The largest party that can book online, wherever the page offers a headcount.
function partyLimit(most: number) {
  $$("[data-most]").forEach(e => (e.textContent = String(most)));
  $$<HTMLSelectElement>("#card-party").forEach(sel => {
    while (sel.options.length > most) sel.remove(sel.options.length - 1);
    for (let n = sel.options.length + 1; n <= most; n++) sel.add(new Option(`${n} people`, String(n)));
  });
  const box = $("[data-count]");
  if (!box) return;
  const had = $<HTMLInputElement>("input:checked", box);
  while (box.children.length > most) box.lastElementChild!.remove();
  for (let n = box.children.length + 1; n <= most; n++) {
    const l = box.firstElementChild!.cloneNode(true) as HTMLElement, i = $<HTMLInputElement>("input", l)!;
    i.value = String(n); i.checked = false; $("span", l)!.textContent = String(n); box.append(l);
  }
  if (had && !had.isConnected) { const last = $<HTMLInputElement>("label:last-child input", box)!; last.checked = true; last.dispatchEvent(new Event("change", { bubbles: true })); }
}
idle(readHub);
// Back on a page that's been sitting open: read the Hub again.
document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - asked > 60_000) readHub(); });

/* ---------- The family table: pick a person, their dish is served ---------- */
const dish = $("[data-dish]");
if (dish) {
  const seats = $$<HTMLButtonElement>("[data-seat]");
  const serve = (b: HTMLButtonElement) => {
    if (b.getAttribute("aria-pressed") === "true") return;
    const s = JSON.parse(b.dataset.seat!) as { n: string; d: string; p: string; t: string; l: string };
    seats.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    const h = $("[data-d]", dish)!;
    h.replaceChildren();
    if (s.d.startsWith(`${s.n}’s `)) {
      const w = document.createElement("span");
      w.className = "script"; w.textContent = `${s.n}’s`;
      h.append(w, " ", s.d.slice(s.n.length + 3));
    } else h.append(s.d);
    $("[data-t]", dish)!.textContent = s.t;
    $("[data-p]", dish)!.textContent = s.p;
    $("[data-l]")!.textContent = s.l;
    dish.classList.remove("swap"); void dish.offsetWidth; dish.classList.add("swap");
    const r = dish.getBoundingClientRect();
    if (innerWidth < 1100 && r.top < 70) dish.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  };
  seats.forEach(b => b.addEventListener("click", () => serve(b)));
}

/* ---------- Motion: one clock, only while something is on screen ---------- */
if (!calm) {
  const live = new Set<Element>();
  const io = new IntersectionObserver(es => es.forEach(e => {
    e.target.classList.toggle("away", !e.isIntersecting);
    if (e.isIntersecting) live.add(e.target); else live.delete(e.target);
    if (live.size && !raf) raf = requestAnimationFrame(tick);
  }), { rootMargin: "80px" });
  let raf = 0, drift = 0, last = 0, at = 0;
  const hero = $(".table-hero"), serveEl = $("[data-serve]"), room = $(".room");
  const belts = $$("[data-belt]").map(el => ({ el, pos: 0, box: el.closest<HTMLElement>(".pass") ?? el }));
  const drifts = $$(".bring-pic, .party-open picture, .story-open picture, .menu-end picture");
  drifts.forEach(d => (d.dataset.drift = ""));
  const plates = serveEl ? $$("li", serveEl) : [], rolls = $$(".mains-pic, .town-open picture");
  const part = (v: number) => Math.min(1, Math.max(0, v));
  function tick(t: number) {
    const dt = Math.min(50, t - last); last = t;
    drift += dt / 1000;
    for (const b of belts) if (live.has(b.el)) {
      const belt = b.el;
      // Plates slide down the table as you scroll, and keep creeping along when you stop.
      const r = belt.getBoundingClientRect(), room = Math.max(0, belt.scrollWidth - innerWidth);
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      const want = -room * Math.min(1, Math.max(0, p * 0.9 + 0.05 + Math.sin(drift / 7) * 0.05));
      b.pos += (want - b.pos) * Math.min(1, dt / 140);
      belt.style.setProperty("--x", `${b.pos.toFixed(1)}px`);
      belt.style.setProperty("--turn", `${(b.pos / 40).toFixed(2)}deg`);
      b.box.style.setProperty("--p", part(p * 2).toFixed(3));
    }
    if (serveEl && live.has(serveEl)) {
      // The table turns with the scroll and rests a moment on every dish.
      const r = serveEl.getBoundingClientRect(), far = part(-(r.top - 76) / Math.max(1, r.height - innerHeight)) * (plates.length - 1);
      const n = Math.floor(far), f = part((far - n - 0.24) / 0.52), want = n + f * f * (3 - 2 * f);
      at += (want - at) * Math.min(1, dt / 90);
      serveEl.style.setProperty("--s", at.toFixed(4));
      serveEl.style.setProperty("--roll", ((far - want) * 26 + Math.sin(drift / 4) * 2.5).toFixed(2));
      plates.forEach((li, i) => {
        li.classList.toggle("on", i === Math.round(at));
        $(".serve-pic", li)!.style.visibility = Math.abs(i - at) > 1.5 ? "hidden" : "";
      });
    }
    if (room && live.has(room)) {
      const r = $(".room-pic", room)!.getBoundingClientRect();
      room.style.setProperty("--open", part((innerHeight * 0.4 - r.top) / (innerHeight * 0.32)).toFixed(3));
    }
    for (const d of drifts) if (live.has(d)) {
      const r = d.getBoundingClientRect();
      d.style.setProperty("--drift", (part((innerHeight - r.top) / (innerHeight + r.height)) * 2 - 1).toFixed(3));
    }
    for (const e of rolls) if (live.has(e)) $("img", e)!.style.rotate = `${(e.getBoundingClientRect().top / -14).toFixed(1)}deg`;
    if (hero && live.has(hero)) {
      hero.style.setProperty("--turn", `${(scrollY / 22).toFixed(2)}deg`);
      hero.style.setProperty("--go", part(scrollY / innerHeight).toFixed(3));
    }
    raf = live.size ? requestAnimationFrame(tick) : 0;
  }
  [hero, serveEl, room, $(".menu-plates"), ...belts.map(b => b.el), ...drifts, ...rolls].forEach(e => e && io.observe(e));

  const set = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("on"); set.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  $$(".note, .long, .bring-copy, .story-end div, .coming li, .night-list li, .nights-pic, .story-pic, .local li, .cast li, .town-picks li").forEach(e => {
    if (e.getBoundingClientRect().top < innerHeight) return;
    e.dataset.set = "";
    e.style.setProperty("--i", String(Math.min(4, [...e.parentElement!.children].indexOf(e))));
    set.observe(e);
  });
}

/* ---------- Menu index ---------- */
const index = $("[data-index]");
if (index) {
  const links = new Map($$<HTMLAnchorElement>("a", index).map(a => [a.hash.slice(1), a]));
  const rail = $("div", index)!;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.removeAttribute("aria-current"));
    const a = links.get(e.target.id);
    if (!a) return;
    a.setAttribute("aria-current", "true");
    rail.scrollTo({ left: a.offsetLeft - 40, behavior: calm ? "auto" : "smooth" });
  }), { rootMargin: "-22% 0px -70% 0px" });
  $$("[data-course]").forEach(c => io.observe(c));
}

/* ---------- Map, only when asked ---------- */
$$("[data-map]").forEach(m => $("button", m)!.addEventListener("click", () => {
  const f = document.createElement("iframe");
  f.src = m.dataset.map!; f.title = "Map to Cambria’s Bistro, 132 Main St"; f.tabIndex = 0;
  m.replaceChildren(f); f.focus();
}));

/* ---------- Forms ---------- */
const first = (v: string) => v.trim().split(/\s+/)[0] || "friend";
function check(form: HTMLFormElement): boolean {
  $$(".err", form).forEach(e => e.remove());
  let bad: HTMLElement | null = null;
  const groups = new Set<string>();
  for (const el of $$<HTMLInputElement>("input, textarea", form)) {
    el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby");
    if (el.validity.valid || (el.type === "radio" && groups.has(el.name))) continue;
    const e = document.createElement("p");
    e.className = "err"; e.id = `err-${el.name}`;
    e.textContent =
      el.type === "radio" ? "Pick one, please."
      : el.validity.typeMismatch ? "That email doesn’t look right. Check for a typo."
      : el.validity.rangeUnderflow ? "Pick today or a later day."
      : /date/.test(el.type) ? "Pick a day."
      : ({ name: "We need a name to put on it.", phone: "We need a number to call.", email: "We need an email to write back to.", guests: "A rough count is fine.", occasion: "A word or two is fine.", message: "Tell us a little first." } as Record<string, string>)[el.name] ?? "We need this one.";
    el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", e.id);
    if (el.type === "radio") { groups.add(el.name); const f = el.closest("fieldset")!; e.style.marginTop = "8px"; f.append(e); f.classList.add("field"); } else el.closest(".field")!.append(e);
    bad ??= el;
  }
  bad?.focus();
  return !bad;
}
function fail(form: HTMLFormElement, msg: string) {
  const p = $(".form-error", form)!;
  p.textContent = msg; p.hidden = !msg;
}
function finish(form: HTMLFormElement, name: string): HTMLElement {
  const box = document.createElement("div");
  box.className = "paper form-done"; box.tabIndex = -1; box.setAttribute("role", "status");
  box.append($<HTMLTemplateElement>("template", form)!.content.cloneNode(true));
  $$("[data-first]", box).forEach(e => (e.textContent = first(name)));
  form.replaceWith(box);
  box.focus({ preventScroll: true });
  box.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  return box;
}
const busy = (form: HTMLFormElement, on: boolean) => {
  const b = $<HTMLButtonElement>("button[type=submit]", form)!;
  b.dataset.label ??= b.textContent!;
  b.disabled = on; b.textContent = on ? "Sending" : b.dataset.label;
};
const minToday = $$<HTMLInputElement>('input[type="date"]');
minToday.forEach(i => (i.min = now().iso));
$$<HTMLInputElement>('form.paper input[name="name"]').forEach(i => { if (guest && !i.value) i.value = guest; });

$$<HTMLFormElement>("form[data-form]").forEach(form => {
  form.noValidate = true;
  form.addEventListener("submit", async ev => {
    ev.preventDefault();
    fail(form, "");
    if (!check(form)) return;
    busy(form, true);
    const data = new FormData(form);
    const upload = form.enctype === "multipart/form-data";
    try {
      const r = await fetch("/", { method: "POST", ...(upload ? { body: data } : { headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(data as unknown as Record<string, string>).toString() }) });
      if (!r.ok) throw new Error(String(r.status));
      finish(form, String(data.get("name") ?? ""));
    } catch {
      busy(form, false);
      const tel = form.name === "catering" ? BOOK : "(330) 331-5357";
      fail(form, `That didn’t go through, and nothing you typed is lost. Try again, or call us at ${tel}.`);
    }
  });
});

/* ---------- Parties: type a headcount and the chairs come out ---------- */
const hall = $("[data-hall]"), heads = $<HTMLInputElement>("#f-guests");
if (hall && heads) {
  const tables = [...hall.children];
  const seat = () => {
    const n = Math.min(60, parseInt(heads.value.replace(/\D+/, ""), 10) || 0);
    tables.forEach((t, k) => {
      t.classList.toggle("up", k === 0 || n > k * 10);
      [...t.children].forEach((c, i) => c.classList.toggle("in", n > k * 10 + i));
    });
  };
  heads.addEventListener("input", seat);
  seat();
}

/* ---------- Jobs: sit in a seat and the form knows which one ---------- */
$$<HTMLAnchorElement>("[data-role]").forEach(a => a.addEventListener("click", () => {
  const pick = $$<HTMLInputElement>("input[name=position]").find(i => i.value === a.dataset.role);
  if (pick) pick.checked = true;
}));

/* ---------- Booking, straight into the restaurant's own system ---------- */
type Slot = { time: string; open: boolean };
const book = $<HTMLFormElement>("[data-book]");
if (book) {
  book.noValidate = true;
  const q = new URLSearchParams(location.search);
  const date = $<HTMLInputElement>("#f-date", book)!;
  const times = $("[data-times]", book)!, note = $("[data-times-note]", book)!;
  const mini = $$("[data-mini] > span:not(.tent)");
  const party = () => Number(new FormData(book).get("party") ?? 2);
  const wantParty = Number(q.get("party"));
  if (wantParty >= 1 && wantParty <= 10) $<HTMLInputElement>(`input[name=party][value="${wantParty}"]`, book)!.checked = true;
  const today = now().iso, wantDate = q.get("date") ?? "";
  if (/^\d{4}-\d\d-\d\d$/.test(wantDate) && wantDate >= today) date.value = wantDate;
  // Always balanced around the middle of the table, whatever the headcount.
  const sides = [[], [2], [1, 3], [1, 2, 3], [0, 1, 3, 4], [0, 1, 2, 3, 4]];
  const lay = () => { const n = Math.min(party(), 10), on = [...sides[Math.ceil(n / 2)], ...sides[Math.floor(n / 2)].map(s => s + 5)]; mini.forEach((m, i) => m.classList.toggle("in", on.includes(i))); };
  const pretty = (t: string) => { const m = mins(t), h = Math.floor(m / 60) % 12 || 12; return `${h}:${String(m % 60).padStart(2, "0")}`; };
  let run = 0, offered = "";
  // Every time on the page comes from the Hub, for this day and this many people.
  // quiet: the same day again, to catch times that were taken or opened since.
  async function load(quiet = false) {
    lay();
    const id = ++run, d = date.value, keep = new FormData(book!).get("time");
    if (!quiet) { offered = ""; times.replaceChildren(); times.style.minHeight = d ? "164px" : ""; } // room for the times, so the form holds still
    if (!d) { note.textContent = "Pick a day to see open times."; return; }
    const shut = specials.find(s => s.date === d && !s.win);
    if (!quiet) note.textContent = "Checking the book.";
    try {
      const r = await fetch(`${HUB}/api/availability?date=${d}&party=${party()}`);
      const j = (await r.json()) as { slots?: Slot[]; error?: string };
      if (id !== run) return;
      if (!r.ok && !j.error) throw 0;
      const open = (j.slots ?? []).filter(s => s.open);
      const list = open.map(s => s.time).join();
      if (quiet && list === offered) return;
      offered = list;
      if (!open.length) {
        times.replaceChildren(); times.style.minHeight = "";
        note.textContent = shut ? `We’re closed ${longDate(d)}${shut.label ? ` for ${shut.label}` : ""}. Try another day.`
          : /call/i.test(j.error ?? "") ? `${j.error} ${BOOK}.`.replace(/\. \(/, ": (") : `${j.error ?? "No open tables that day."} You can also call ${BOOK}.`;
        return;
      }
      const pm = open.every(s => mins(s.time) >= 720), gone = quiet && keep && !open.some(s => s.time === keep);
      note.textContent = `${gone ? `${pretty(String(keep))} was just taken. ` : ""}Open times for ${longDate(d)}${pm ? ", all PM" : ""}.`;
      times.replaceChildren(...open.map(s => {
        const l = document.createElement("label"), i = document.createElement("input"), t = document.createElement("span");
        i.type = "radio"; i.name = "time"; i.value = s.time; i.required = true; i.checked = s.time === keep; t.textContent = pretty(s.time) + (pm ? "" : mins(s.time) < 720 ? " AM" : " PM");
        l.append(i, t);
        return l;
      }));
    } catch {
      if (id === run && !quiet) times.style.minHeight = "", note.textContent = `We couldn’t check the book just now. Please call ${BOOK} and we’ll set you up.`;
    }
  }
  book.addEventListener("change", e => { if ((e.target as HTMLInputElement).name === "party") load(); });
  date.addEventListener("change", () => load());
  // The book moves while people type: look again every minute, and on coming back to the page.
  const again = () => { if (!document.hidden && date.value && book.isConnected && !book.hidden) load(true); };
  setInterval(again, 60_000);
  document.addEventListener("visibilitychange", again);
  $<HTMLInputElement>("#f-name", book)!.addEventListener("input", e => setName((e.target as HTMLInputElement).value));
  load();
  book.addEventListener("submit", async ev => {
    ev.preventDefault();
    fail(book, "");
    if (!check(book)) return;
    const f = new FormData(book), v = (k: string) => String(f.get(k) ?? "").trim();
    if (!v("time")) return fail(book, "Pick a time first. If you don’t see any, try another day.");
    busy(book, true);
    try {
      const r = await fetch(`${HUB}/api/reserve`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: v("name"), phone: v("phone"), email: v("email"), date: v("date"), time: v("time"), party: party(), occasion: v("occasion"), notes: v("notes"), website: v("bot-field") }),
      });
      const j = (await r.json().catch(() => ({}))) as { error?: string; status?: string; manage_url?: string; taken?: boolean };
      if (!r.ok) {
        busy(book, false);
        fail(book, j.error ?? `Something went wrong on our end. Try again, or call ${BOOK}.`);
        if (j.taken) load();
        return;
      }
      const box = finish(book, v("name"));
      if (j.status === "confirmed") {
        $("[data-done-title]", box)!.textContent = `You’re all set, ${first(v("name"))}.`;
        $("[data-done-text]", box)!.textContent = `Your table is confirmed for ${longDate(v("date"))} at ${pretty(v("time"))}. We sent the details to your email.`;
      }
      if (j.manage_url && /^https:\/\//.test(j.manage_url)) {
        const p = document.createElement("p"), a = document.createElement("a");
        a.href = j.manage_url; a.textContent = "Change or cancel this request"; p.append(a); box.append(p);
      }
    } catch {
      busy(book, false);
      fail(book, `That didn’t go through, and nothing you typed is lost. Try again, or call ${BOOK}.`);
    }
  });
}

/* ---------- Asking to remember the name. Shown once, after a scroll, never in the way ---------- */
const cookie = $("[data-cookie]");
if (cookie && !kept.get("remember") && !tab.get("asked")) {
  // Never sits over a form someone is filling in, or over the plates on the turning table.
  let ready = false, done = false;
  const forms = new Set<Element>();
  const place = () => { cookie.hidden = done || !ready || forms.size > 0; };
  const eye = new IntersectionObserver(es => { es.forEach(e => (e.isIntersecting ? forms.add(e.target) : forms.delete(e.target))); place(); });
  $$("form.paper, [data-serve]").forEach(f => eye.observe(f));
  const show = () => { if (scrollY > 500) { ready = true; place(); removeEventListener("scrollend", show); } };
  addEventListener("scrollend", show, { passive: true });
  const answer = (yes: boolean) => {
    kept.set("remember", yes ? "yes" : "no");
    if (yes) kept.set("seat", guest); else kept.del("seat");
    done = true; place();
  };
  $("[data-ok]", cookie)!.addEventListener("click", () => answer(true));
  $("[data-no]", cookie)!.addEventListener("click", () => answer(false));
}

/* ---------- On the home page the plate carries the logo, so the bar takes over once it scrolls off ---------- */
const crest = $(".crest");
if (crest) new IntersectionObserver(([e]) => document.documentElement.classList.toggle("crest-off", !e.isIntersecting), { rootMargin: "-90px 0px 0px" }).observe(crest);
