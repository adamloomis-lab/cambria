import type { CSSProperties } from "react";
import { Belt, Btn, Call, DishName, Fork, HolidayHours, Hours, Knife, Logo, Out, Pic, Quote, item } from "../components/ui";
import { coming, family, nights, reviews, site } from "../data/site";

const kids = family.filter(p => p.kid);
const [nonna, ...rest] = family;

// What each photo shows. None of these claim to be a named dish on the menu.
const served = [
  { plate: "plate-ravioli-cream", name: "Ravioli in cream and sun dried tomatoes", line: "Save the bread. You’ll want it for the sauce.", alt: "Ravioli in a cream sauce with sun dried tomatoes, mushrooms and grilled bread" },
  { plate: "plate-cavatelli", name: "Cavatelli with chicken and herbs", line: "Every little curl holds on to the sauce.", alt: "Cavatelli and chicken in a green herb sauce with grilled bread, on a black plate" },
  { plate: "plate-cutlet", name: "Breaded cutlets in red sauce", line: "Crisp edges, soft middle. Share if you must.", alt: "Two breaded cutlets in marinara with parsley and grated cheese" },
  { plate: "plate-salad", name: "Arugula, strawberries and red onion", line: "The green thing on the table that goes first.", alt: "Arugula salad with strawberries, red onion and crumbled cheese" },
  { plate: "plate-bolognese", name: "Noodles under a pile of meat sauce", line: "Bring a big appetite and maybe a second fork.", alt: "Wide noodles under a thick meat sauce with grilled bread" },
];

function Seat({ p, on }: { p: (typeof family)[number]; on?: boolean }) {
  const it = item(p.dish);
  return (
    <button type="button" className={`seat${p.kid ? " kid" : ""}`} aria-pressed={!!on}
      data-seat={JSON.stringify({ n: p.name, d: p.dish.replace(/'/g, "’"), p: it.price, t: (it.desc ?? "").replace(" | ", ". ").replace(/'/g, "’"), l: p.line })}>
      <i className="chair" aria-hidden="true" /><i className="side" aria-hidden="true" />
      <span className="tent script">{p.name}</span>
    </button>
  );
}

export function Home() {
  const first = item(nonna.dish);
  const top = rest.slice(0, 7);
  const bottom = rest.slice(7);
  return (
    <>
      <section className="table-hero cloth">
        <div className="others" aria-hidden="true">
          <Pic name="plate-ravioli-bolognese" alt="" className="pl p1" sizes="(max-width: 760px) 50vw, 32vw" eager />
          <Pic name="plate-gnocchi" alt="" className="pl p2" sizes="(max-width: 760px) 55vw, 32vw" eager />
          <Pic name="plate-peas" alt="" className="pl p3" sizes="(max-width: 760px) 60vw, 34vw" eager high />
          <Pic name="plate-spaghetti" alt="" className="pl p4" sizes="(max-width: 760px) 55vw, 28vw" eager />
        </div>
        <div className="setting">
          <Fork />
          <div className="china crest">
            <h1><Logo /><span className="sr">Cambria’s Bistro. </span><span className="crest-line">Family Italian in downtown Wadsworth</span></h1>
          </div>
          <Knife />
        </div>
        <form className="tent-card" action="/reservations/" method="get" data-card>
          <label htmlFor="card-name">This one’s yours. Put your name on it.</label>
          <input id="card-name" className="script" type="text" maxLength={24} autoComplete="given-name" placeholder="Your name" data-name />
          <div className="card-row">
            <label className="sr" htmlFor="card-party">How many people</label>
            <select id="card-party" name="party" defaultValue="2">
              {Array.from({ length: site.maxOnline }, (_, i) => <option key={i} value={i + 1}>{i ? `${i + 1} people` : "Just me"}</option>)}
            </select>
            <button className="btn" type="submit">Find a table</button>
          </div>
        </form>
        <p className="now"><span data-status>Family Italian on Main Street in downtown Wadsworth</span></p>
      </section>

      <section className="serve" data-serve aria-labelledby="serve-h">
        <div className="serve-stage">
          <h2 className="sr" id="serve-h">A few of our dishes</h2>
          <i className="susan" aria-hidden="true" />
          <ul>
            {served.map((d, i) => (
              <li key={d.plate} className={i ? "" : "on"} style={{ "--n": i } as CSSProperties}>
                <Pic name={d.plate} alt={d.alt} className="serve-pic" sizes="(max-width: 900px) 78vw, 46vw" />
                <div className="say"><h3>{d.name}</h3><p>{d.line}</p></div>
              </li>
            ))}
          </ul>
          <p className="serve-foot"><Btn href="/menu/" light>See the whole menu</Btn></p>
        </div>
      </section>

      <section className="room" aria-labelledby="room-h">
        <div>
          <h2 id="room-h">Come for the pasta.</h2>
          <p>Spaghetti in a creamy, peppery sauce with fresh greens, still hot when it lands in front of you.</p>
          <p>There’s a new ravioli every week, too. Some plates are regulars and some are specials, so ask what’s on tonight.</p>
          <p className="links"><Btn href="/menu/#entrees" light>See the pastas</Btn><a className="more" href="/reservations/">Reserve a table</a></p>
        </div>
        <Pic name="spaghetti-arugula-dining" alt="A black plate of spaghetti with greens on a black tablecloth, with the brick wall and string lights behind it" className="room-pic" sizes="(max-width: 900px) 100vw, 50vw" />
      </section>

      <section className="nights" id="events" aria-labelledby="events-h">
        <div className="nights-pics">
          <Pic name="cocktail-antipasto" alt="A pale green cocktail topped with a skewer of salami, olives, banana pepper and tomato" className="nights-pic" sizes="(max-width: 900px) 100vw, 34vw" />
          <Pic name="cocktail-mule" alt="A cold mule in a copper mug with cucumber and lime" className="nights-pic" sizes="(max-width: 900px) 60vw, 24vw" />
        </div>
        <div>
          <h2 id="events-h">Coming up at Cambria’s</h2>
          <ol className="coming" data-coming>
            {coming.map(c => (
              <li key={c.title} data-until={c.until}>
                <p className="coming-day">{c.big}</p>
                <div>
                  <h3>{c.title}</h3>
                  <p className="coming-when">{c.when}</p>
                  <p>{c.text}</p>
                  {c.link && <a className="more" href={c.link.href}>{c.link.label}</a>}
                </div>
              </li>
            ))}
          </ol>
          <h3 className="weekly">And every week</h3>
          <ol className="night-list">
            {nights.map(n => (
              <li key={n.day} data-night={n.dow}>
                <h4>{n.day}</h4>
                <div><p className="night-name">{n.name}, {n.when}</p><p>{n.text}</p><p className="night-next" data-next /></div>
                <b>{n.price}</b>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pass" aria-labelledby="pass-h">
        <h2 id="pass-h">From our kitchen.</h2>
        <Belt plates={["ravioli-cream", "salad", "cavatelli", "ravioli-bolognese", "spaghetti", "cutlet", "gnocchi", "bolognese"]} />
        <div className="pass-foot">
          <p>Order a few plates, put them in the middle and see who reaches first. Pastas start at $12.49.</p>
          <Btn href="/menu/" light>Pick your favorites</Btn>
        </div>
      </section>

      <section className="family" aria-labelledby="fam">
        <div className="long" data-long>
          <div className="row row-top">{top.map(p => <Seat key={p.name} p={p} />)}</div>
          <div className="head"><Seat p={nonna} on /></div>
          <div className="middle">
            <div className="mid-copy">
              <h2 id="fam">Everybody brought something.</h2>
              <p>Most of our menu is named after family. Tap a place card to see what they put on the table.</p>
            </div>
            <div className="china dish" aria-live="polite" data-dish>
              <div>
                <h3 data-d><DishName name={nonna.dish} /></h3>
                <p data-t>{first.desc}</p>
                <b data-p>{first.price}</b>
              </div>
            </div>
            <div className="mid-side">
              <p className="says" data-l>{nonna.line}</p>
              <Btn href="/menu/">See the whole menu</Btn>
            </div>
          </div>
          <div className="row row-bottom">
            {bottom.map(p => <Seat key={p.name} p={p} />)}
          </div>
          <a className="seat you" href="/reservations/"><i className="chair" aria-hidden="true" /><i className="side" aria-hidden="true" /><span className="tent script" data-you="You">You</span></a>
        </div>
        <p className="sr">{kids.map(k => k.name).join(", ")} order from the 10 and under menu.</p>
      </section>

      <section className="notes cloth" aria-labelledby="notes-h">
        <h2 id="notes-h">What guests say</h2>
        <Quote r={reviews.kevin} className="n1" />
        <Quote r={reviews.jason} className="n2" />
        <Quote r={reviews.sarah} className="n3" />
        <Quote r={reviews.kelly} className="n4" />
        <p className="notes-more"><Out className="more" href="https://www.google.com/maps?cid=10038780829249338767">Read more on Google</Out></p>
      </section>

      <section className="bring" aria-labelledby="bring-h">
        <Pic name="interior-bar" alt="A big group sharing a long table in the dining room at Cambria’s" sizes="100vw" className="bring-pic" />
        <div className="bring-copy">
          <h2 id="bring-h">Bring everyone.</h2>
          <p>Showers, rehearsal dinners, birthdays, the lunch after a funeral. Tell us how many and we’ll set the table.</p>
          <Btn href="/parties/">Plan a party</Btn>
        </div>
      </section>

      <section className="come" aria-labelledby="come-h">
        <Pic name="storefront" alt="The front of Cambria’s Bistro, with a dark awning and red umbrellas on Main Street" sizes="(max-width: 900px) 100vw, 55vw" className="come-pic" />
        <div className="come-copy">
          <h2 id="come-h">Your chair’s still open<span data-comma-name />.</h2>
          <p>We’re at {site.street} in downtown Wadsworth. Park on the street or in one of the public lots nearby.</p>
          <div className="links">
            <Btn href="/reservations/" light>Reserve a table</Btn>
            <Out className="more" href={site.directions}>Get directions</Out>
            <Out className="more" href={site.parking}>See where to park</Out>
          </div>
          <div className="come-hours"><Hours /><HolidayHours /></div>
          <p>Rather call? <Call /></p>
        </div>
      </section>
    </>
  );
}
