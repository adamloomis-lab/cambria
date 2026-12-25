// Opening hours and the restaurant's own clock. "Now" is always Wadsworth time,
// wherever the visitor is.
export type Win = { open: number; close: number; parts?: Win[] }; // minutes since midnight; parts only when a day closes in the middle
export type Special = { date: string; win: Win | null; label: string };

export const WEEK: (Win | null)[] = [
  { open: 720, close: 960 },
  null,
  { open: 960, close: 1260 },
  { open: 960, close: 1260 },
  { open: 960, close: 1260 },
  { open: 720, close: 1260 },
  { open: 720, close: 1260 },
];
export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// From the owner's holiday flyer. The booking system carries the same dates, and
// the page picks up any it adds later.
export const SPECIALS: Special[] = [
  { date: "2026-12-25", win: null, label: "Christmas" },
  { date: "2026-12-26", win: null, label: "Christmas" },
  { date: "2026-12-27", win: null, label: "Christmas" },
  { date: "2026-12-31", win: { open: 960, close: 1200 }, label: "New Year’s Eve" },
  { date: "2027-01-01", win: null, label: "New Year’s Day" },
];

export function now(at = new Date()): { iso: string; min: number } {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    }).formatToParts(at).map(x => [x.type, x.value])
  );
  return { iso: `${p.year}-${p.month}-${p.day}`, min: Number(p.hour) * 60 + Number(p.minute) };
}
const utc = (iso: string) => new Date(`${iso}T12:00:00Z`);
export const dow = (iso: string) => utc(iso).getUTCDay();
export const addDays = (iso: string, n: number) => {
  const d = utc(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
export const longDate = (iso: string) =>
  utc(iso).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
export const shortDate = (iso: string) =>
  utc(iso).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
export const clock = (m: number) => {
  if (m === 720) return "noon";
  const h = Math.floor(m / 60) % 12 || 12;
  return `${h}${m % 60 ? `:${String(m % 60).padStart(2, "0")}` : ""}`;
};
export const span = (w: Win | null): string =>
  !w ? "Closed" : w.parts ? w.parts.map(span).join(", ") : `${clock(w.open).replace("noon", "Noon")} to ${clock(w.close)}`;

// The Hub keeps hours as a list of windows, "HH:MM" to "HH:MM".
export type HubWindow = { open: string; close: string };
export const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
export function fromHub(windows: HubWindow[]): Win | null {
  const p = windows.map(w => ({ open: mins(w.open), close: mins(w.close) })).sort((a, b) => a.open - b.open);
  if (!p.length) return null;
  return { open: p[0].open, close: p[p.length - 1].close, ...(p.length > 1 && { parts: p }) };
}

export const winFor = (iso: string, specials: Special[]): Win | null => {
  const s = specials.find(x => x.date === iso);
  return s ? s.win : WEEK[dow(iso)];
};
export function nextOpen(iso: string, specials: Special[]) {
  for (let i = 1; i < 40; i++) {
    const d = addDays(iso, i);
    const w = winFor(d, specials);
    if (w) return { iso: d, win: w, days: i };
  }
  return null;
}

// One plain sentence about right now.
export function statusLine(specials: Special[], at = new Date()): { open: boolean; text: string } {
  const { iso, min } = now(at);
  const day = winFor(iso, specials);
  const w = day?.parts?.find(p => min < p.close) ?? day;
  if (w && min >= w.open && min < w.close)
    return { open: true, text: w.close - min <= 45 ? `Open now, closing at ${clock(w.close)}` : `Open now until ${clock(w.close)}` };
  if (w && min < w.open) return { open: false, text: `Opening today at ${clock(w.open)}` };
  const n = nextOpen(iso, specials);
  if (!n) return { open: false, text: "Closed right now" };
  const when = n.days === 1 ? "tomorrow" : n.days < 7 ? DAYS[dow(n.iso)] : longDate(n.iso);
  const sp = specials.find(s => s.date === iso && !s.win);
  return { open: false, text: `${sp?.label ? `Closed for ${sp.label}` : "Closed now"}. Back ${when} at ${clock(n.win.open)}` };
}

// A closure that's on now or starts within the next week, for the strip at the top.
export function closureNotice(specials: Special[], at = new Date()): string | null {
  const { iso } = now(at);
  const first = specials.find(s => !s.win && s.date >= iso && s.date <= addDays(iso, 7));
  if (!first) return null;
  let end = first.date;
  while (specials.some(s => !s.win && s.date === addDays(end, 1))) end = addDays(end, 1);
  const back = nextOpen(end, specials);
  const when =
    first.date <= iso
      ? end === iso ? "today" : `through ${DAYS[dow(end)]}`
      : end === first.date ? longDate(first.date) : `${longDate(first.date)} through ${DAYS[dow(end)]}`;
  return `We’re closed ${when}${first.label ? ` for ${first.label}` : ""}.${back ? ` Back ${longDate(back.iso)} at ${clock(back.win.open)}.` : ""}`;
}

// The strip's line for every day that has one, written into the page at build so it
// is there on first paint and nothing moves. Midday Eastern is the same date in UTC.
export function noticesByDay(specials: Special[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const s of specials) for (let i = -7; i <= 0; i++) {
    const day = addDays(s.date, i);
    const line = closureNotice(specials, new Date(`${day}T17:00:00Z`));
    if (line) out[day] = line;
  }
  return out;
}
