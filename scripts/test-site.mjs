// Clicks through the site the way a guest would. Run the preview first, then `npm test`.
// Every form post and booking request is caught here, so nothing real is ever sent.
import { chromium } from "playwright";
const BASE = process.argv[2] ?? "http://127.0.0.1:5231";
const b = await chromium.launch({ channel: "chrome" });
let bad = 0;
const ok = (name, pass, extra = "") => { if (!pass) bad++; console.log(`${pass ? "ok  " : "FAIL"} ${name}${pass ? "" : ` ${extra}`}`); };
const slots = { slots: ["16:00", "17:00", "18:30"].map(time => ({ time, open: time !== "17:00" })) };

async function open(path, { when, feed, ...opts } = {}) {
  const c = await b.newContext({ viewport: { width: 1280, height: 860 }, ...opts });
  const p = await c.newPage();
  if (when) await at(p, when);
  const sent = [], errors = [], net = { post: 200, reserve: [200, { status: "requested" }], avail: slots, feed };
  p.on("pageerror", e => errors.push(e.message));
  await p.route(/\/(hub\/)?api\/|hub\.cambriasbistro/, r => {
    const u = r.request().url();
    if (u.includes("availability")) { sent.push({ avail: u }); return net.avail ? r.fulfill({ json: net.avail }) : r.abort(); }
    if (u.includes("reserve")) { sent.push({ body: r.request().postDataJSON() }); return net.reserve ? r.fulfill({ status: net.reserve[0], json: net.reserve[1] }) : r.abort(); }
    return r.fulfill({ json: net.feed ?? {} });
  });
  await p.route("**/*", r => {
    if (r.request().method() !== "POST") return r.fallback();
    if (/umami/.test(r.request().url())) return r.fulfill({ body: "" }); // the visitor counter, live site only
    if (/hub/.test(r.request().url())) return r.fallback();
    sent.push({ body: r.request().postData() });
    return net.post === "down" ? r.abort() : r.fulfill({ status: net.post, body: "" });
  });
  await p.goto(BASE + path);
  await p.waitForTimeout(250);
  return { p, c, sent, errors, net };
}
const at = (p, when) => p.clock.setFixedTime(new Date(when));
const day = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);

const jobs = {
  async "place card carries into booking"() {
    const { p, c, errors } = await open("/");
    await p.fill("[data-name]", "Dana");
    await p.selectOption("#card-party", "6");
    await p.click(".tent-card button");
    await p.waitForURL(/reservations\/\?party=6$/);
    ok("name stays out of the address", !p.url().includes("Dana"), p.url());
    ok("name is filled in", (await p.inputValue("#f-name")) === "Dana");
    ok("six places are laid", (await p.locator(".mini .in").count()) === 6);
    ok("heading greets the guest", (await p.textContent("h1")).includes("Dana"));
    ok("no script errors on the way", !errors.length, errors.join());
    await c.close();
  },
  async "events"() {
    const shown = p => p.$$eval("[data-coming] li", l => l.filter(e => e.offsetParent).map(e => e.querySelector("h3").textContent));
    const feed = { events: [
      { title: "Wine dinner", date: "2027-01-22", start_time: "18:00", end_time: "21:00", description: "Test" },
      { title: "Old party", date: "2026-12-01", start_time: "18:00", end_time: "", description: "" },
    ] };
    let o = await open("/", { when: "2026-12-25T15:00:00Z", feed }); await o.p.waitForTimeout(600);
    let got = await shown(o.p);
    ok("coming events are in date order", got.join("|") === "New Year’s Eve dinner|A new menu|Wine dinner|Holiday cocktails", got.join("|"));
    ok("a finished Hub event never shows", !got.includes("Old party"));
    const next = await o.p.$$eval("[data-next]", l => l.map(e => e.textContent));
    ok("weekly deals skip holidays", /Dec 29/.test(next[0]) && /Dec 30/.test(next[1]) && /Jan 7/.test(next[2]) && /Jan 8/.test(next[3]), next.join());
    await o.c.close();
    o = await open("/", { when: "2027-01-01T15:00:00Z" }); got = await shown(o.p);
    ok("New Year’s Eve is gone on January 1", !got.some(t => t.includes("Eve")) && got.length === 2, got.join("|")); await o.c.close();
    o = await open("/", { when: "2027-02-02T23:00:00Z" });
    ok("everything dated is gone by February", !(await shown(o.p)).length && !(await o.p.isVisible("[data-coming]")));
    ok("tonight’s deal is marked", (await o.p.locator(".tonight h4").textContent()) === "Tuesday"); await o.c.close();
  },
  async "family table"() {
    const { p, c } = await open("/");
    for (const n of ["Papaw", "Chet", "Kalli", "Nonna"]) {
      await p.locator("[data-seat]", { hasText: n }).click();
      const t = await p.textContent("[data-dish]");
      ok(`${n} serves a dish`, /\$\d/.test(t) && (n === "Papaw" ? t.includes("The Italian Job") : t.includes(n)), t);
    }
    await p.locator("[data-seat]", { hasText: "Erin" }).focus();
    await p.keyboard.press("Enter");
    ok("works from the keyboard", (await p.textContent("[data-dish]")).includes("Carbonara"));
    await c.close();
  },
  async "turning table"() {
    const { p, c } = await open("/");
    for (const [w, h] of [[1440, 900], [390, 844], [375, 667], [820, 1180], [2560, 1300]]) {
      await p.setViewportSize({ width: w, height: h });
      const seen = [];
      for (let i = 0; i < 5; i++) {
        await p.evaluate(i => { const r = document.querySelector("[data-serve]"), t = r.getBoundingClientRect().top + scrollY; scrollTo({ top: t - 76 + (r.offsetHeight - innerHeight) * i / 4, behavior: "instant" }); }, i);
        await p.waitForTimeout(1100);
        seen.push(await p.evaluate(() => {
          const li = document.querySelector("[data-serve] li.on"), a = li.querySelector(".say").getBoundingClientRect(), b = li.querySelector(".serve-pic").getBoundingClientRect(), k = document.querySelector(".serve-foot a").getBoundingClientRect();
          const wide = innerWidth > 900, top = document.querySelector(".top").getBoundingClientRect().bottom;
          const clear = wide ? a.right <= b.left + 2 && a.bottom < k.top : a.bottom <= b.top + 2 && k.top > b.top + b.height * 0.8;
          const whole = b.left >= -2 && b.right <= innerWidth + 2 && b.top >= top - 2 && b.bottom <= innerHeight + 2;
          return { name: li.querySelector("h3").textContent, ok: clear && whole, d: [a, b, k].map(r => [r.left, r.top, r.right, r.bottom].map(Math.round)) };
        }));
      }
      ok(`five dishes come round, whole and clear of the words, at ${w}x${h}`, new Set(seen.map(x => x.name)).size === 5 && seen.every(x => x.ok), JSON.stringify(seen.filter(x => !x.ok)));
    }
    await c.close();
  },
  async "booking"() {
    const { p, c, sent, net } = await open(`/reservations/?party=3&date=${day(9)}`);
    await p.waitForSelector("[data-times] label");
    ok("only open times show", (await p.locator("[data-times] label").count()) === 2);
    await p.click("button[type=submit]");
    ok("empty booking is not sent", !sent.some(s => s.body) && (await p.locator(".err").count()) >= 3);
    await p.locator("[data-times] label", { hasText: "6:30" }).click();
    await p.fill("#f-name", "Test Guest"); await p.fill("#f-phone", "330 555 0100"); await p.fill("#f-email", "nope");
    await p.click("button[type=submit]");
    ok("bad email is caught", (await p.textContent("#err-email")).includes("typo"));
    await p.fill("#f-email", "test@example.com");
    net.reserve = [409, { error: "That time was just taken.", taken: true }];
    await p.click("button[type=submit]"); await p.waitForSelector(".form-error:not([hidden])");
    ok("taken time is explained", (await p.textContent(".form-error")).includes("just taken"));
    await p.waitForSelector("[data-times] label"); await p.locator("[data-times] label").first().click();
    net.reserve = null;
    await p.click("button[type=submit]"); await p.waitForFunction(() => /didn’t go through/.test(document.querySelector(".form-error").textContent));
    ok("lost connection keeps what was typed", (await p.inputValue("#f-name")) === "Test Guest");
    net.reserve = [200, { status: "requested", manage_url: "https://hub.cambriasbistro.com/r/x" }];
    await p.click("button[type=submit]"); await p.waitForSelector(".form-done");
    const done = await p.textContent(".form-done"), body = sent.filter(s => s.body).at(-1).body;
    ok("says it is not confirmed yet", done.includes("isn’t confirmed yet") && done.includes("Test."), done);
    ok("sends what the hub expects", body.party === 3 && body.time === "16:00" && body.date === day(9) && body.website === "", JSON.stringify(body));
    await c.close();
  },
  async "the hub is in charge"() {
    // The owners change things in the Hub. Nobody touches the site.
    const w = (open, close) => [{ open, close }];
    const hours = [w("10:00", "15:00"), w("17:00", "22:00"), w("16:00", "21:00"), w("16:00", "21:00"), w("16:00", "21:00"), [{ open: "11:00", close: "14:00" }, { open: "16:00", close: "21:00" }], w("12:00", "21:00")].map((windows, dow) => ({ dow, windows }));
    const feed = { hours, special_hours: [{ date: "2026-12-25", closed: true, windows: [], reason: "" }, { date: "2026-12-27", closed: true, windows: [], reason: "" }], booking: { max_party_online: 6 } };
    const slot = (time, open = true) => ({ time, open });
    const { p, c, net } = await open("/contact/", { when: "2026-12-25T15:00:00Z", feed });
    await p.waitForTimeout(1500);
    const row = d => p.textContent(`[data-dow="${d}"] td`);
    ok("new weekly hours show", (await row(1)) === "5 to 10", await row(1));
    ok("a day reopened in the hub is open on the site", (await row(6)) === "Noon to 9", await row(6));
    net.feed = feed; net.avail = { slots: [slot("11:30"), slot("16:00"), slot("16:15", false)] };
    await p.goto(BASE + "/reservations/?party=8&date=2026-12-26"); await p.waitForSelector("[data-times] label"); await p.waitForTimeout(1500);
    const times = () => p.$$eval("[data-times] label", l => l.map(e => e.textContent).join());
    ok("a built-in closure never blocks a day the hub opened", (await times()) === "11:30 AM,4:00 PM", await times());
    ok("party limit follows the hub", (await p.locator(".count label").count()) === 6 && (await p.textContent("[data-most]")) === "6" && (await p.isChecked('input[name=party][value="6"]')));
    await p.locator("[data-times] label", { hasText: "4:00" }).click();
    net.avail = { slots: [slot("16:00"), slot("16:15"), slot("16:30")] };
    const look = () => p.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
    await look(); await p.waitForTimeout(500);
    ok("times refresh by themselves and keep the pick", (await times()) === "4:00,4:15,4:30" && (await p.isChecked('input[name=time][value="16:00"]')), await times());
    net.avail = { slots: [slot("16:15"), slot("16:30")] }; await look(); await p.waitForTimeout(500);
    ok("a pick that was just taken is explained", (await p.textContent("[data-times-note]")).startsWith("4:00 was just taken."));
    net.avail = null; await look(); await p.waitForTimeout(500);
    ok("a dropped connection leaves the times alone", (await times()) === "4:15,4:30");
    await c.close();
  },
  async "built-in hours still match the hub"() {
    const f = await (await fetch("https://hub.cambriasbistro.com/api/site-feed")).json();
    const { p, c } = await open("/contact/", { when: "2027-01-12T17:00:00Z", feed: {} });
    const m = t => { const h = +t.slice(0, 2), k = h % 12 || 12; return (h === 12 && t.slice(3) === "00" ? "Noon" : `${k}${t.slice(3) === "00" ? "" : `:${t.slice(3)}`}`); };
    for (const h of f.hours) { const want = h.windows.map(x => `${m(x.open)} to ${m(x.close)}`).join(", ") || "Closed", got = (await p.textContent(`[data-dow="${h.dow}"] td`)).replace("Today: ", ""); ok(`hours match the hub, day ${h.dow}`, got.toLowerCase() === want.toLowerCase(), `${got} / ${want}`); }
    await c.close();
  },
  async "booking when it goes wrong"() {
    const { p, c, net, errors } = await open("/reservations/");
    net.avail = null;
    await p.fill("#f-date", day(9)); await p.dispatchEvent("#f-date", "change"); await p.waitForTimeout(200);
    ok("no answer from the book says to call", (await p.textContent("[data-times-note]")).includes("(330) 331-5282"));
    net.avail = { slots: [], error: "We are fully booked." };
    await p.fill("#f-date", day(10)); await p.dispatchEvent("#f-date", "change"); await p.waitForTimeout(200);
    ok("fully booked is shown", (await p.textContent("[data-times-note]")).includes("fully booked"));
    ok("no script errors", !errors.length, errors.join());
    await c.close();
  },
  ...Object.fromEntries([
    ["/contact/", "contact", { "#f-name": "Test Guest", "#f-email": "test@example.com", "#f-message": "Hello" }, []],
    ["/parties/", "catering", { "#f-occasion": "Shower", "#f-guests": "25", "#f-name": "Test Guest", "#f-phone": "330 555 0100", "#f-email": "test@example.com" }, []],
    ["/employment/", "application", { "#f-name": "Test Guest", "#f-phone": "330 555 0100", "#f-email": "test@example.com" }, ["Line Cook", "Part-time"]],
  ].map(([path, name, fields, picks]) => [`${name} form`, async () => {
    const { p, c, sent, net } = await open(path);
    const send = () => p.click("form[data-form] button[type=submit]");
    await send();
    ok(`${name}: empty form is not sent`, !sent.length && (await p.locator(".err").count()) > 0);
    for (const [k, v] of Object.entries(fields)) await p.fill(k, v);
    for (const t of picks) await p.locator(".pick label", { hasText: t }).click();
    for (const how of [500, "down"]) {
      net.post = how; await send();
      await p.waitForFunction(() => { const b = document.querySelector("form[data-form] button[type=submit]"); return b && !b.disabled; });
      ok(`${name}: ${how === 500 ? "server error" : "no connection"} is explained and nothing is lost`, (await p.isVisible(".form-error")) && (await p.inputValue("#f-name")) === "Test Guest");
    }
    net.post = 200; await send(); await p.waitForSelector(".form-done");
    ok(`${name}: thank you shows`, (await p.textContent(".form-done")).includes("Test"));
    const body = sent.at(-1).body ?? "";
    ok(`${name}: carries its form name`, name === "application" ? /name="form-name"\r\n\r\napplication/.test(body) : body.includes(`form-name=${name}`), body.slice(0, 200));
    ok(`${name}: focus moves to the message`, await p.evaluate(() => document.activeElement.classList.contains("form-done")));
    await c.close();
  }])),
  async "party headcount"() {
    const { p, c } = await open("/parties/");
    const n = s => p.locator(`[data-hall] ${s}`).count();
    await p.fill("#f-guests", "25");
    ok("25 guests get three tables and 25 chairs", (await n(".up")) === 3 && (await n(".in")) === 25);
    await p.fill("#f-guests", "about 200"); ok("a huge or wordy number is fine", (await n(".in")) === 60);
    await p.fill("#f-guests", ""); ok("clearing it clears the room", (await n(".in")) === 0 && (await n(".up")) === 1);
    await c.close();
  },
  async "hours respect closures"() {
    for (const path of ["/", "/contact/", "/near/medina/"]) {
      const c = await b.newContext(); const p = await c.newPage();
      await p.clock.setFixedTime(new Date("2026-12-25T15:00:00-05:00")); await p.goto(BASE + path);
      const row = d => p.locator(`[data-dow="${d}"] td`).first().innerText();
      ok(`${path} shows the closed weekend`, (await row(5)) === "Today: closed" && (await row(6)) === "Dec 26: closed" && (await row(0)) === "Dec 27: closed" && (await row(4)) === "Dec 31: 4 to 8" && (await row(2)) === "4 to 9");
      await p.clock.setFixedTime(new Date("2027-01-05T15:00:00-05:00")); await p.reload();
      ok(`${path} is back to normal in January`, (await row(6)) === "Noon to 9" && (await row(5)) === "Noon to 9");
      await c.close();
    }
  },
  async "pick a job"() {
    const { p, c } = await open("/employment/");
    await p.click('[data-role="Bartender"]'); await p.waitForTimeout(900);
    ok("sitting in the bartender's seat fills in the form", await p.isChecked('input[name=position][value="Bartender"]'));
    ok("the cookie bar stays off a form in view", !(await p.isVisible("[data-cookie]")));
    await c.close();
  },
  async "phone forms"() {
    for (const width of [320, 375, 430, 768]) {
      const c = await b.newContext({ viewport: { width, height: 700 }, isMobile: true, hasTouch: true });
      const p = await c.newPage();
      await p.goto(BASE + "/"); await p.waitForTimeout(1200);
      ok(`home form clears the logo plate at ${width}`, await p.evaluate(() => document.querySelector(".tent-card").getBoundingClientRect().top >= document.querySelector(".crest").getBoundingClientRect().bottom));
      ok(`the served plate never covers a name at ${width}`, await p.evaluate(async () => {
        const dish = document.querySelector("[data-dish]"), names = [...document.querySelectorAll("[data-seat] .tent")];
        for (const n of names) {
          n.scrollIntoView({ block: "center", behavior: "instant" }); await new Promise(r => setTimeout(r, 60));
          const d = dish.getBoundingClientRect();
          if (names.some(x => { const r = x.getBoundingClientRect(); return r.top < d.bottom && r.bottom > d.top && r.left < d.right && r.right > d.left; })) return false;
        }
        return true;
      }));
      const last = p.locator("[data-seat]").last(); await last.tap(); await p.waitForTimeout(1100);
      ok(`tapping a name shows its plate at ${width}`, await p.evaluate(() => { const r = document.querySelector("[data-dish]").getBoundingClientRect(); return r.top >= 60 && r.bottom <= innerHeight; }));
      await p.goto(BASE + "/reservations/"); await p.waitForTimeout(500);
      ok(`party sizes stay inside the form at ${width}`, await p.evaluate(() => { const f = document.querySelector("form.paper").getBoundingClientRect(); return [...document.querySelectorAll(".count span, form .field input")].every(e => { const r = e.getBoundingClientRect(); return r.left >= f.left && r.right <= f.right; }); }));
      await c.close();
    }
  },
  async "phone menu"() {
    const { p, c } = await open("/", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    await p.tap("[data-burger]");
    ok("menu opens", await p.isVisible("#sheet nav"));
    await p.keyboard.press("Escape");
    ok("escape closes it", !(await p.isVisible("#sheet nav")));
    await p.tap("[data-burger]"); await p.tap("[data-close]");
    ok("close button works", !(await p.isVisible("#sheet nav")));
    ok("focus returns to the button", await p.evaluate(() => document.activeElement.matches("[data-burger]")));
    await p.tap("[data-burger]"); await p.locator("#sheet a", { hasText: "Our story" }).tap(); await p.waitForURL(/about/);
    ok("a link goes where it says", true);
    await c.close();
  },
  async "remembering the name"() {
    const { p, c } = await open("/");
    await p.fill("[data-name]", "Dana");
    ok("nothing kept before asking", await p.evaluate(() => localStorage.length === 0));
    await p.mouse.wheel(0, 1500); await p.waitForTimeout(1200);
    ok("the cookie bar stays off the turning table", !(await p.isVisible("[data-cookie]")));
    const events = () => p.evaluate(() => document.querySelector("#events").scrollIntoView({ behavior: "instant" }));
    await events(); await p.waitForSelector("[data-cookie]:not([hidden])");
    await p.click("[data-no]");
    ok("no thanks keeps no name", await p.evaluate(() => !localStorage.getItem("seat")));
    await p.reload(); await events(); await p.waitForTimeout(1200);
    ok("asked only once", !(await p.isVisible("[data-cookie]")));
    await c.close();
  },
  async "map waits for a click"() {
    const { p, c } = await open("/contact/");
    ok("no map at first", (await p.locator("iframe").count()) === 0);
    await p.route(/google/, r => r.fulfill({ body: "map" }));
    await p.click("[data-map] button");
    ok("map appears", (await p.locator("iframe[title]").count()) === 1);
    await p.click("summary >> nth=1");
    ok("questions open", await p.isVisible("details[open] p"));
    await c.close();
  },
  async "every link and width"() {
    const c = await b.newContext(); const p = await c.newPage(); const seen = new Map(), todo = ["/"];
    while (todo.length) {
      const u = todo.pop(); if (seen.has(u)) continue;
      const r = await c.request.get(BASE + u); seen.set(u, r.status());
      for (const m of (await r.text()).matchAll(/href="(\/[^"#?]*)/g)) if (!seen.has(m[1])) todo.push(m[1]);
    }
    const broken = [...seen].filter(([, s]) => s !== 200);
    ok(`${seen.size} links answer`, !broken.length, JSON.stringify(broken));
    ok("missing page is a real 404", (await c.request.get(`${BASE}/nope/`)).status() === 404);
    ok("old events page forwards", (await c.request.get(`${BASE}/events`)).url().endsWith("/parties/"));
    const wide = [];
    const pages = [...seen.keys()].filter(u => u.endsWith("/"));
    await Promise.all([320, 390, 768, 1024, 1180, 1440, 2560].map(async width => {
      const q = await c.newPage(); await q.setViewportSize({ width, height: 900 });
      for (const u of pages) { await q.goto(BASE + u); const o = await q.evaluate(() => { const e = document.scrollingElement; e.scrollLeft = 400; return e.scrollLeft; }); if (o) wide.push(`${u}@${width}+${o}`); }
    }));
    ok("nothing scrolls sideways, 320 to 2560", !wide.length, wide.join(" "));
    await p.emulateMedia({ reducedMotion: "reduce" }); await p.goto(BASE);
    ok("less motion shows everything", await p.evaluate(() => [...document.querySelectorAll("main *")].every(e => getComputedStyle(e).opacity !== "0" || e.matches("input, .mini *"))));
    await c.close();
  },
};
const only = process.argv[3];
await Promise.all(Object.entries(jobs).filter(([n]) => !only || n.includes(only)).map(([n, f]) => f().catch(e => ok(n, false, e.message.split("\n").slice(0, 3).join(" ")))));
await b.close();
console.log(bad ? `${bad} failed` : "all passed");
process.exit(bad ? 1 : 0);
