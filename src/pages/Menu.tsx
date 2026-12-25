import { Belt, Btn, DishName, Fork, Knife, money, Out, Pic } from "../components/ui";
import { menuGroups, type MenuGroup } from "../data/menu";
import { site } from "../data/site";

const soft = (s: string) => s.replace(/'/g, "’").replace(/"([^"]+)"/g, "“$1”");
const price = (p?: string) => (p ? p.split("|").map(money) : []);

function Group({ g }: { g: MenuGroup }) {
  return (
    <section className={`course${g.id === "entrees" ? " wide" : ""}`} id={g.id} aria-labelledby={`${g.id}-h`} data-course>
      <h2 id={`${g.id}-h`}><DishName name={g.title} /></h2>
      {g.note && <p className="course-note">{soft(g.note)}</p>}
      <ul>
        {g.items.map(it => (
          <li key={it.name}>
            <h3><DishName name={it.name} /></h3>
            {it.price && <b>{price(it.price).map(p => <span key={p}>{p}</span>)}</b>}
            {it.desc && <p>{soft(it.desc.replace(" | ", ". "))}</p>}
          </li>
        ))}
      </ul>
      {g.addOns && <p className="course-note">{soft(g.addOns)}</p>}
    </section>
  );
}

const main = menuGroups.findIndex(g => g.id === "entrees");

export function Menu() {
  return (
    <>
      <section className="menu-open cloth">
        <div>
          <h1>Come hungry.</h1>
          <p>The names in script are family. Everything here is meant to be passed around.</p>
          <p data-until="2027-01-20">A new menu lands in mid January. This is what we’re serving until then.</p>
          <p className="links"><Btn href="/reservations/">Reserve a table</Btn><a className="more" href={site.phoneHref}>Call for takeout</a><Out className="more" href={site.doordash}>Order on DoorDash</Out></p>
        </div>
        <div className="menu-plates" aria-hidden="true">
          <Fork /><Pic name="plate-bolognese" alt="" sizes="(max-width: 760px) 80vw, 42vw" eager high /><Knife />
        </div>
      </section>
      <nav className="index" aria-label="Menu sections" data-index>
        <div>{menuGroups.map(g => <a key={g.id} href={`#${g.id}`}>{soft(g.title).replace("Papaw’s Stromboli Roll", "Stromboli").replace("Our Guests 10 & Under", "Kids")}</a>)}</div>
      </nav>
      <div className="courses">
        <div className="pair">{menuGroups.slice(0, main).map(g => <Group key={g.id} g={g} />)}</div>
        <div className="menu-pass"><Belt plates={["cavatelli", "cutlet", "salad", "ravioli-cream", "spaghetti", "ravioli-bolognese"]} /></div>
        <div className="mains"><Pic name="plate-gnocchi" alt="" className="mains-pic" sizes="(max-width: 760px) 50vw, 30vw" /><Group g={menuGroups[main]} /></div>
        <div className="pair">{menuGroups.slice(main + 1).map(g => <Group key={g.id} g={g} />)}</div>
      </div>
      <section className="menu-end">
        <Pic name="wine-selection" alt="Wine bottles lined up at Cambria’s bar" sizes="(max-width: 900px) 100vw, 50vw" />
        <div>
          <h2>Something to drink with that?</h2>
          <p>There’s a full bar, Italian wine and local beer. Ask what’s pouring tonight.</p>
          <p>Prices and dishes can change. If you have an allergy, tell your server before you order.</p>
          <Btn href="/reservations/" light>Save me a seat</Btn>
        </div>
      </section>
    </>
  );
}
