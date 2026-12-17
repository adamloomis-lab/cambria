import type { CSSProperties } from 'react'
import { Link } from 'wouter'
import { Phone, CalendarHeart, MapPin } from 'lucide-react'
import { company, nyeDinner, aboutParagraphs, featurePillars, featuredShowcase, barHighlights } from '../data/site'
import HeroSlideshow from '../components/HeroSlideshow'
import Button from '../components/Button'
import MagneticHover from '../components/MagneticHover'
import SectionHeading from '../components/SectionHeading'
import Divider from '../components/Divider'
import Reviews from '../components/Reviews'
import NyeFeature, { useNyeLive } from '../components/NyeFeature'
import HolidayHours, { useHolidayHours } from '../components/HolidayHours'
import WeeklyFeatures from '../components/WeeklyFeatures'

// Appetizing food shots that cross-fade behind the hero for gentle movement.
const heroImages = [
  { src: '/images/gnocchi-spinach-parmesan.webp', position: 'center 50%' },
  { src: '/images/ravioli-sundried-cream.webp', position: 'center 48%' },
  { src: '/images/spaghetti-pomodoro.webp', position: 'center 55%' },
  { src: '/images/tortellini-vodka.webp', position: 'center 55%' },
  { src: '/images/fettuccine-pomodoro.webp', position: 'center 50%' },
  { src: '/images/stuffed-shells.webp', position: 'center 55%' },
]

// Small hero link down to the New Year's Eve section. Rendered twice with
// opposite breakpoints: above the headline on phones, under the buttons on
// larger screens.
function NyeHeroLink({ className }: { readonly className: string }) {
  return (
    <a
      href="#new-years-eve"
      className={`items-center justify-center gap-x-2.5 border border-gold/50 bg-charcoal/55 px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-cream backdrop-blur-sm transition-colors hover:border-gold hover:bg-charcoal/75 sm:gap-x-3 sm:px-5 sm:py-3 sm:text-[12px] sm:tracking-[0.16em] ${className}`}
    >
      <span className="text-gold-soft">{nyeDinner.title}</span>
      <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-gold" />
      <span>
        Dec 31<span className="hidden sm:inline"> · {nyeDinner.hours}</span>
      </span>
      <span aria-hidden="true">↓</span>
    </a>
  )
}

export default function Home() {
  const nyeLive = useNyeLive()
  const holidayLive = useHolidayHours().length > 0
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <HeroSlideshow images={heroImages} />
        <div className="container-x relative z-10 w-full pt-24 text-center">
          {/* Phones get the New Year's Eve link first, so it never sits under the action bar. */}
          {nyeLive && <NyeHeroLink className="rise mb-6 inline-flex sm:hidden" />}
          <p className="eyebrow on-dark mx-auto rise">Downtown Wadsworth · Italian Bistro & Bar</p>
          <h1 className="rise rise-1 mx-auto mt-6 max-w-4xl font-display text-display-lg-mobile text-cream md:text-display-xl">
            Time-Honored Favorites,
            <span className="block italic text-gold-soft">Today&rsquo;s Brightest Flavors</span>
          </h1>
          <p className="rise rise-2 mx-auto mt-7 max-w-xl text-body-lg text-cream-soft">
            A family-owned Italian bistro where old-world recipes meet the warmth of a modern grill and
            pub, in the heart of Main Street.
          </p>
          <div className="rise rise-3 mt-9 flex flex-wrap items-center justify-center gap-4">
            <MagneticHover>
              <Button href="/menu" variant="cream">
                View the Menu
              </Button>
            </MagneticHover>
            <MagneticHover>
              <Button href="/reservations" variant="ghost">
                Reserve a Table
              </Button>
            </MagneticHover>
          </div>
          {nyeLive && <NyeHeroLink className="rise rise-4 mt-8 hidden sm:inline-flex" />}
        </div>
      </section>

      {/* ---------- THIS WEEK'S FEATURES (dated; gone on hideOn) ---------- */}
      <WeeklyFeatures withMenuLink />

      {/* ---------- NEW YEAR'S EVE (dated; hides itself after Dec 31) ---------- */}
      {nyeLive && <NyeFeature />}

      {/* ---------- HOLIDAY HOURS (hides itself after Jan 1) ---------- */}
      {holidayLive && (
        <section id="holiday-hours" aria-labelledby="holiday-title" className="scroll-mt-20 border-b border-line bg-crema py-20 md:py-24">
          <div className="container-x grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <h2 id="holiday-title" className="font-display text-headline-lg text-ink md:text-[44px]">
                Holiday hours
              </h2>
              <p className="mt-6 max-w-lg text-body-lg text-ink-soft">
                Planning a visit over the holidays? Here is when we are open and closed through New Year&rsquo;s Day.
                Online reservations follow these hours.
              </p>
              <div className="mt-8">
                <Button href="/reservations" variant="oxblood">
                  Reserve a Table
                </Button>
              </div>
            </div>
            <div className="reveal border border-line bg-paper px-7 py-5">
              <HolidayHours heading={false} />
            </div>
          </div>
        </section>
      )}

      {/* ---------- ABOUT TEASER ---------- */}
      <section className="bg-crema py-24 md:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-4 font-display text-headline-lg text-ink md:text-[44px]">
              A family table in downtown Wadsworth
            </h2>
            <span className="gold-rule mt-6 block w-[64px]" />
            <p className="mt-7 text-body-lg text-ink-soft">{aboutParagraphs[0]}</p>
            <p className="mt-4 text-body-md text-ink-soft">{aboutParagraphs[2]}</p>
            <Link
              href="/about"
              className="mt-8 inline-block text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-deep transition-colors hover:text-oxblood"
            >
              Read Our Story →
            </Link>
          </div>
          <div className="reveal relative">
            <div className="elegant-img relative aspect-[4/5]">
              <div className="parallax absolute -inset-y-[8%] inset-x-0" style={{ ['--p-amt']: '36px' } as CSSProperties}>
                <img
                  src="/images/patio-cavatappi.webp"
                  alt="A bowl of pasta on Cambria's patio, with downtown Wadsworth in the background"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <span className="pointer-events-none absolute -bottom-3 -right-3 hidden h-24 w-24 border-b border-r border-gold md:block" />
          </div>
        </div>
      </section>

      <Divider />

      {/* ---------- PILLARS ---------- */}
      <section className="bg-crema pb-24 pt-16 md:pb-28">
        <div className="container-x">
          <div className="reveal-group grid gap-10 md:grid-cols-3">
            {featurePillars.map((f) => (
              <div key={f.title} className="text-center md:text-left">
                <h3 className="font-display text-headline-sm text-ink">{f.title}</h3>
                <span className="gold-rule mx-auto mt-4 block w-[44px] md:mx-0" />
                <p className="mt-4 text-body-md text-ink-soft">{f.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED MENU (dark) ---------- */}
      <section className="bg-charcoal py-24 md:py-28">
        <div className="container-x">
          <SectionHeading
            tone="dark"
            eyebrow="From the Kitchen"
            title="An Exquisite Menu"
            intro="A handful of guest favorites, all made from scratch. Italian classics beside today's brightest flavors."
          />
          <div className="reveal-group mt-14 grid gap-6 md:grid-cols-3">
            {featuredShowcase.map((s) => (
              <div key={s.src} className="elegant-img group aspect-[5/4]">
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: s.pos }}
                />
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href="/menu" variant="ghost">
              See the Full Menu
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- BAR & CELLAR ---------- */}
      <section className="bg-crema py-24 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Bar & Cellar"
            title="A proper drink to go with it"
            intro="A full bar of hand-built cocktails, a curated Italian wine list, and cold draughts, poured the way they should be."
          />
          <div className="reveal-group mt-14 grid gap-8 md:grid-cols-3">
            {barHighlights.map((b) => (
              <article key={b.title} className="border-t border-gold/60 pt-6">
                <div className="elegant-img aspect-[4/5]">
                  <img
                    src={b.img}
                    alt={b.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: b.pos ?? 'center' }}
                  />
                </div>
                <h3 className="mt-5 font-display text-headline-sm text-ink">{b.title}</h3>
                <p className="mt-2 text-body-md text-ink-soft">{b.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIALS (live from Google Places) ---------- */}
      <Reviews />

      {/* ---------- EVENTS NOTE ---------- */}
      <section className="bg-charcoal py-20 md:py-24">
        <div className="container-x text-center">
          <p className="eyebrow on-dark mx-auto reveal">Private Events</p>
          <h2 className="reveal mt-4 font-display text-headline-lg text-cream md:text-[40px]">
            Celebrate with us
          </h2>
          <span className="gold-rule centered mx-auto mt-6 block w-[64px]" />
          <p className="reveal mx-auto mt-7 max-w-2xl text-body-lg text-cream-soft">
            Rehearsal dinners, showers, birthdays, business gatherings, celebrations of life
            and holiday parties: we host private events right here at Cambria&rsquo;s. If you&rsquo;re
            interested in hosting one with us, please get in touch.
          </p>
          <div className="reveal mt-8">
            <Button href="/contact" variant="cream">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- CTA BAND (oxblood) ---------- */}
      <section className="bg-oxblood py-20 md:py-24">
        <div className="container-x text-center">
          <h2 className="font-display text-headline-lg text-on-oxblood md:text-[40px]">
            Experience the art of dining
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-body-lg text-cream-soft">
            Whether it&rsquo;s an intimate dinner or a grand celebration, your table is waiting.
          </p>
          <div className="mx-auto mt-10 grid max-w-2xl gap-5 sm:grid-cols-2">
            <a href={company.phoneHref} className="group border border-cream/25 p-7 transition-colors hover:border-gold">
              <Phone size={22} className="mx-auto text-gold-soft" />
              <p className="mt-3 text-label-sm uppercase tracking-[0.2em] text-cream-soft">Dining</p>
              <p className="mt-1 font-display text-headline-md text-cream">{company.phone}</p>
            </a>
            <a href={company.eventsPhoneHref} className="group border border-cream/25 p-7 transition-colors hover:border-gold">
              <CalendarHeart size={22} className="mx-auto text-gold-soft" />
              <p className="mt-3 text-label-sm uppercase tracking-[0.2em] text-cream-soft">Reservations & Catering</p>
              <p className="mt-1 font-display text-headline-md text-cream">{company.eventsPhone}</p>
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="parking-title" className="bg-cream py-14 md:py-20">
        <div className="container-x flex flex-col items-center gap-7 text-center lg:flex-row lg:justify-between lg:gap-14 lg:text-left">
          <div className="max-w-2xl">
            <p className="eyebrow inline-flex items-center gap-2">
              <MapPin size={16} aria-hidden="true" /> {company.address.street} · Wadsworth
            </p>
            <h2 id="parking-title" className="mt-3 font-display text-headline-lg text-ink md:text-[40px]">
              Parking Made Easy
            </h2>
            <p className="mt-4 text-body-lg text-ink-soft">
              Planning your visit? Our free interactive parking map helps you find nearby parking,
              check construction updates, get walking directions and even remember where you parked.
            </p>
          </div>
          <Button href="https://parkwadsworth.com/?destination=cambria" external className="shrink-0">
            Find Parking Near Us
          </Button>
        </div>
      </section>
    </>
  )
}
