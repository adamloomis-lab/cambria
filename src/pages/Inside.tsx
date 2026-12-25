import type { ReactNode } from "react";
import { money, Btn, Call, DishName, Field, Fork, FormEnd, HolidayHours, Hours, Knife, Out, Pic, Pick, Quote, Trap, item } from "../components/ui";
import { family, faqs, reviews, site } from "../data/site";
import { towns, type Town } from "../data/towns";

export function Parties() {
  return (
    <>
      <section className="party-open">
        <h1>Bring the whole family. We’ll find the chairs.</h1>
        <p className="links"><Btn href="#ask" light>Plan a party</Btn><Call book /></p>
        <Pic name="interior-bar" alt="A big group sharing a long table in the dining room at Cambria’s" sizes="100vw" eager high />
      </section>
      <section className="party-why cloth">
        <div>
          <h2>You handle the guest list</h2>
          <p>Rehearsal dinners, showers, birthdays, office parties and celebrations of life. We set your group up right in our dining room. Tell us the date and the headcount, and we’ll talk through food, drinks and tables.</p>
          <p>Hosting somewhere else? We cater too. Ask us about trays and buffets for your place.</p>
          <p>In a hurry? Call the party line at <Call book />.</p>
        </div>
        <Pic name="patio-sliders" alt="Sliders and fries on a patio table at Cambria’s" sizes="(max-width: 900px) 100vw, 45vw" />
      </section>
      <section className="party-said">
        <h2 className="sr">What party hosts say</h2>
        <Quote r={reviews.lb} /><Quote r={reviews.jamie} />
      </section>
      <section className="ask cloth" id="ask">
        <div className="ask-side">
          <h2>Tell us about it</h2>
          <p>Not sure of the details yet? Send what you know. We’ll get back to you to work out the rest.</p>
          <Pic name="cake-strawberry" alt="A slice of strawberry layer cake with frosting" sizes="(max-width: 900px) 100vw, 40vw" className="ask-pic" />
        </div>
        <form name="catering" method="POST" action="/parties/" data-netlify="true" netlify-honeypot="bot-field" data-form className="paper">
          <input type="hidden" name="form-name" value="catering" /><Trap />
          <Pick name="location" legend="Where’s the party?" options={["At Cambria’s", "At my place", "Not sure yet"]} />
          <Field name="occasion" label="What’s the occasion?" required />
          <Field name="date" label="Date" type="date" half /><Field name="guests" label="How many people" mode="numeric" half required />
          <div className="hall" data-hall aria-hidden="true">
            {Array.from({ length: 6 }, (_, t) => <div key={t} className={t ? "" : "up"}>{Array.from({ length: 10 }, (_, i) => <i key={i} />)}</div>)}
          </div>
          <Field name="name" label="Your name" auto="name" required />
          <Field name="phone" label="Phone" type="tel" auto="tel" half required /><Field name="email" label="Email" type="email" auto="email" half required />
          <Field name="message" label="Anything else we should know" area />
          <FormEnd button="Send it over" done="catering"><h2>Got it, <span data-first>friend</span>.</h2><p>Your party request is on its way to us. We’ll call or email to plan the rest. Need us sooner? Call <Call book />.</p></FormEnd>
        </form>
      </section>
    </>
  );
}

export function About() {
  return (
    <>
      <section className="story-open cloth">
        <h1>Roni always wanted a restaurant.</h1>
        <Pic name="event-space" alt="Tables dressed in white cloths beside a brick wall covered in framed photos" sizes="(max-width: 900px) 100vw, 60vw" eager high />
      </section>
      <section className="story cloth">
        <div className="story-a">
          <h2>First there was a wine bar</h2>
          <p>In 2022, Roni and Sean Kemmerer bought into UnWined, a downtown Wadsworth wine bar. A year or so later it was all theirs, and they had a bigger idea.</p>
          <p>They put in a full kitchen. In March 2024 the doors opened again with a new name over them: Cambria’s Bistro.</p>
        </div>
        <Pic name="ravioli-sausage-bowl" alt="A white bowl of ravioli and sausage in red sauce with grated cheese, on a black tablecloth" sizes="(max-width: 900px) 90vw, 32vw" className="story-pic" />
        <div className="story-b">
          <h2>Then came the recipes</h2>
          <p>The food is what Roni grew up with. So when it came time to write the menu, the family went right on it. That’s why the lasagna belongs to Nonna and the cannoli belongs to Chet.</p>
          <p>There’s still a good bar. Nonna even has a glass with her name on it. Come for a drink if that’s all you want. You’ll smell the garlic and stay.</p>
          <Btn href="/menu/">Meet the menu</Btn>
        </div>
      </section>
      <section className="cast" aria-labelledby="cast-h">
        <h2 id="cast-h">Find them on the menu</h2>
        <ul>{family.map(p => <li key={p.name}><span className="tent script">{p.name}</span><span>{p.name === "Papaw" ? "The Italian Job stromboli" : p.dish.replace(/^\S+(?: Chef)?'s /, "").replace(/"([^"]+)"/g, "“$1”").replace(/'/g, "’")}</span></li>)}</ul>
      </section>
      <section className="local">
        <h2>We shop with the neighbors</h2>
        <ul>
          <li><b>Spices</b> from New World Spice &amp; Tea Traders</li>
          <li><b>Tiramisu</b> from Dolce at the Strand</li>
          <li><b>Beer and wine</b> with local names in the mix</li>
        </ul>
      </section>
      <section className="story-end">
        <Pic name="storefront" alt="Cambria’s Bistro from the sidewalk on Main Street" sizes="100vw" />
        <div><h2>Come meet everybody.</h2><Btn href="/reservations/">Reserve a table</Btn></div>
      </section>
    </>
  );
}

export function Contact() {
  return (
    <>
      <section className="visit-open cloth">
        <div>
          <h1>132 Main Street. Come on in.</h1>
          <p className="now"><span data-status>Downtown Wadsworth, Ohio</span></p>
          <p className="links"><Btn href={site.directions}>Get directions</Btn><Out className="more" href={site.parking}>See where to park</Out></p>
        </div>
        <div className="place"><Fork /><div className="china"><div className="paper hours-card"><h2>Hours</h2><Hours /><HolidayHours /></div></div><Knife /></div>
      </section>
      <section className="visit-map">
        <div className="map" data-map={site.mapEmbed}>
          <Pic name="storefront" alt="Cambria’s Bistro on Main Street, with its name across a dark awning and red umbrellas out front" sizes="(max-width: 900px) 100vw, 60vw" />
          <button type="button" className="btn btn-light">Show the Google map</button>
        </div>
        <div>
          <h2>Look for our name on the awning</h2>
          <p>Park on Main Street or in a public lot close by. Our parking map shows every lot and walks you to the door.</p>
          <dl>
            <dt>Dining and takeout</dt><dd><Call /></dd>
            <dt>Reservations and parties</dt><dd><Call book /></dd>
          </dl>
        </div>
      </section>
      <section className="faq cloth">
        <h2>Before you head over</h2>
        <div>{faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>
      <section className="ask cloth" id="ask">
        <div className="ask-side"><h2>Drop us a line</h2><p>Questions, compliments, something you left under the table. For tonight’s dinner, calling is quicker: <Call /></p></div>
        <form name="contact" method="POST" action="/contact/" data-netlify="true" netlify-honeypot="bot-field" data-form className="paper">
          <input type="hidden" name="form-name" value="contact" /><Trap />
          <Pick name="subject" legend="What’s it about?" options={["General Question", "Party or event", "Catering", "Feedback"]} />
          <Field name="name" label="Your name" auto="name" required />
          <Field name="phone" label="Phone" type="tel" auto="tel" half /><Field name="email" label="Email" type="email" auto="email" half required />
          <Field name="message" label="Your message" area required />
          <FormEnd button="Send it" done="contact"><h2>Thanks, <span data-first>friend</span>.</h2><p>Your note is on its way to us. If it’s about today, please call <Call />.</p></FormEnd>
        </form>
      </section>
    </>
  );
}

export function Reservations() {
  return (
    <section className="book cloth">
      <div className="book-side">
        <h1>Pull up a chair<span data-comma-name />.</h1>
        <div className="mini" data-mini aria-hidden="true">
          {Array.from({ length: site.maxOnline }, (_, i) => <span key={i} className={i === 2 || i === 7 ? "in" : ""}><i className="chair" /><i className="side" /></span>)}
          <span className="tent script" data-you="Your table">Your table</span>
        </div>
        <p>More than <span data-most>{site.maxOnline}</span> of you? Call <Call book /> or <a href="/parties/">plan a party</a>.</p>
      </div>
      <form className="paper" data-book={site.hub} noValidate={false}>
        <noscript><p>Booking online needs JavaScript. Please call {site.bookPhone} and we’ll set you up.</p></noscript>
        <Trap />
        <fieldset className="pick count"><legend>How many people?</legend>
          <div data-count>{Array.from({ length: site.maxOnline }, (_, i) => <label key={i}><input type="radio" name="party" value={i + 1} defaultChecked={i === 1} /><span>{i + 1}</span></label>)}</div>
        </fieldset>
        <div className="field"><label htmlFor="f-date">What day?</label><input id="f-date" name="date" type="date" required /></div>
        <fieldset className="pick times"><legend>What time?</legend><p data-times-note role="status">Pick a day to see open times.</p><div data-times /></fieldset>
        <Field name="name" label="Your name" auto="name" required />
        <Field name="phone" label="Phone" type="tel" auto="tel" half required /><Field name="email" label="Email" type="email" auto="email" half required />
        <Field name="occasion" label="Celebrating something?" />
        <Field name="notes" label="High chair, allergies, favorite spot" area />
        <p className="small">We confirm every table ourselves, so watch your email for the word “Confirmed.”</p>
        <FormEnd button="Request this table" done="book">
          <h2 data-done-title>Your request is in, <span data-first>friend</span>.</h2>
          <p data-done-text>It isn’t confirmed yet. We’ll look at the book and email you. Once it says “Confirmed,” the table’s yours.</p>
          <p>Changed your mind? Call <Call book />.</p>
        </FormEnd>
      </form>
    </section>
  );
}

export function Employment() {
  return (
    <>
      <section className="work-open">
        <h1>There’s room in the kitchen, too.</h1>
        <p>If you’re kind and you show up, we’d like to meet you. Pick a seat.</p>
        <div className="long crew">
          {[["Server", "Server / Waitstaff"], ["Bartender", "Bartender"], ["Cook", "Line Cook"], ["Dishwasher", "Dishwasher"], ["Host", "Host"], ["You pick", "Anything available"]].map(([n, v]) => (
            <a key={n} className="seat" href="#ask" data-role={v}><i className="chair" aria-hidden="true" /><i className="side" aria-hidden="true" /><span className="tent script">{n}</span></a>
          ))}
        </div>
      </section>
      <section className="ask cloth" id="ask">
        <div className="ask-side"><h2>Tell us about you</h2><p>It takes about two minutes. A resume is nice, but you don’t need one to apply.</p><Pic name="wine-selection" alt="Wine bottles lined up at Cambria’s bar" sizes="(max-width: 900px) 100vw, 40vw" className="ask-pic" /></div>
        <form name="application" method="POST" action="/employment/" encType="multipart/form-data" data-netlify="true" netlify-honeypot="bot-field" data-form className="paper">
          <input type="hidden" name="form-name" value="application" /><Trap />
          <Field name="name" label="Your name" auto="name" required />
          <Field name="phone" label="Phone" type="tel" auto="tel" half required /><Field name="email" label="Email" type="email" auto="email" half required />
          <Pick name="position" legend="What would you like to do?" required options={["Server / Waitstaff", "Bartender", "Line Cook", "Prep Cook", "Dishwasher", "Host", "Anything available"]} />
          <Pick name="availability" legend="How much do you want to work?" required options={["Full-time", "Part-time", "Either"]} />
          <Field name="experience" label="Your experience, and when you could start" area />
          <div className="field"><label htmlFor="f-resume">Resume, PDF or Word (optional)</label><input id="f-resume" name="resume" type="file" accept=".pdf,.doc,.docx" /></div>
          <FormEnd button="Send my application" done="application"><h2>Nice to meet you, <span data-first>friend</span>.</h2><p>Your application is on its way to us. We’ll be in touch if there’s a fit. Questions? Call <Call />.</p></FormEnd>
        </form>
      </section>
    </>
  );
}

export function TownPage({ t }: { t: Town }) {
  return (
    <>
      <section className="town-open cloth">
        <div><h1>{t.h1}</h1><p>{t.lede}</p><p className="links"><Btn href="/reservations/">Reserve a table</Btn><Out className="more" href={site.directions}>Get directions</Out></p></div>
        <div className="menu-plates" aria-hidden="true"><Fork /><Pic name={t.cut} alt="" sizes="(max-width: 760px) 80vw, 42vw" eager high /><Knife /></div>
      </section>
      <section className="town-body cloth">
        <div><h2>{t.heading}</h2>{t.body.map(b => <p key={b}>{b}</p>)}</div>
        <div className="paper">
          <h2>Getting here from {t.name}</h2>
          <p>About {t.miles} miles. {t.route} We’re at {site.street}.</p>
          <Hours />
        </div>
      </section>
      <section className="town-picks">
        <h2>Order these first</h2>
        <ul>{t.picks.map(p => { const i = item(p); return <li key={p}><h3><DishName name={p} /></h3><p>{i.desc?.replace(" | ", ". ").replace(/'/g, "’") ?? "A cup or a bowl. Either one is a good start."}</p><b>{i.price && money(i.price.split("|")[0])}</b></li>; })}</ul>
        <Btn href="/menu/" light>See the whole menu</Btn>
      </section>
      <nav className="town-more cloth" aria-label="Other towns"><p>Coming from somewhere else?</p><ul>{towns.filter(o => o !== t).map(o => <li key={o.slug}><a href={`/near/${o.slug}/`}>{o.name}</a></li>)}</ul></nav>
    </>
  );
}

const Legal = ({ title, children }: { title: string; children: ReactNode }) => (
  <article className="legal cloth"><div className="paper"><h1>{title}</h1><p className="small">Last updated December 25, 2026</p>{children}</div></article>
);
export const Privacy = () => (
  <Legal title="Privacy">
    <p>We’re a family restaurant. We collect what we need to answer you and seat you, and we don’t sell it.</p>
    <h2>What you send us</h2>
    <p>When you book a table, ask about a party, send a note or apply for a job, we get what you typed: your name, phone, email and the details you add, including a resume if you attach one. We use it to reply, to run your reservation and to plan your event.</p>
    <h2>Who handles it</h2>
    <p>Netlify hosts this website and passes along our forms. Reservations and messages land in Cambria’s Hub, the system our staff uses to run the restaurant. Those services only handle your information to do that work. We share it with anyone else only if the law requires it.</p>
    <h2>Counting visits</h2>
    <p>We use a simple visitor counter called Umami, run by our web team. It counts page views, the type of device and the site you came from. It doesn’t use cookies and doesn’t build a profile of you. Our host also keeps short technical logs, including IP addresses, to keep the site safe.</p>
    <h2>Your place card and cookies</h2>
    <p>This site sets no advertising or tracking cookies. If you write your name on the place card, it stays in your browser until you close the tab. If you press “Save it,” your browser keeps the name for next time. Your answer to that question is saved on your device too. Clear your browser data and it’s all gone.</p>
    <h2>Other companies</h2>
    <p>The Google map loads only when you ask for it, and then Google’s own privacy terms apply. The same goes for links to DoorDash, Facebook, Instagram, Yelp, Tripadvisor and the parking map.</p>
    <h2>Children</h2>
    <p>Kids are welcome at the table, but this website isn’t meant to collect anything from children under 13.</p>
    <h2>Your choices</h2>
    <p>Want to see, fix or delete what you sent us? Call <Call /> or use the form on our <a href="/contact/">visit page</a>.</p>
  </Legal>
);
export const Terms = () => (
  <Legal title="Terms">
    <p>These are the rules for using cambriasbistro.com, which is run by Cambria’s Bistro. If you use the site, you agree to them.</p>
    <h2>Menu and prices</h2>
    <p>We try to keep the menu, prices, specials and hours right, but they can change without notice. The menu at the restaurant is the final word. Call <Call /> if you want to check something first.</p>
    <h2>Reservations and parties</h2>
    <p>Sending a request online doesn’t hold a table by itself. Your reservation is set when we confirm it. Party and catering requests are the start of a conversation, and details and prices are agreed with you directly.</p>
    <h2>Using the site</h2>
    <p>Please use it for its purpose and don’t try to break it, copy it or send us spam. The words, logo and photos belong to Cambria’s Bistro or the people who made them, so ask before you reuse them.</p>
    <h2>Links</h2>
    <p>Some links go to other companies, like DoorDash and Google. We don’t run those sites and aren’t responsible for them.</p>
    <h2>The legal bit</h2>
    <p>The site is provided as it is. As far as the law allows, Cambria’s Bistro isn’t liable for losses that come from using it. We may update these terms, and the date at the top shows when we last did.</p>
    <h2>Questions</h2>
    <p>Call <Call /> or stop by {site.street}, {site.city}, {site.state} {site.zip}.</p>
  </Legal>
);
export const Accessibility = () => (
  <Legal title="Accessibility">
    <p>Everybody gets a seat here, and that includes this website. We aim to meet WCAG 2.1 level AA, the standard most often used for the Americans with Disabilities Act.</p>
    <h2>What we do</h2>
    <ul>
      <li>Everything works with a keyboard, and you can always see where you are.</li>
      <li>Text has strong contrast and can be zoomed.</li>
      <li>Photos that carry meaning have descriptions.</li>
      <li>Forms have clear labels and explain what went wrong.</li>
      <li>If your device asks for less motion, the site holds still.</li>
    </ul>
    <h2>At the restaurant</h2>
    <p>Our entrance, seating and restroom are wheelchair accessible. Call ahead if there’s anything we can do to make your visit easier.</p>
    <h2>Something not working?</h2>
    <p>Tell us and we’ll fix it. Call <Call /> or <a href="/contact/">send us a note</a>. We’ll gladly read you the menu or take your reservation over the phone.</p>
  </Legal>
);
export const NotFound = () => (
  <section className="lost cloth">
    <div className="setting"><Fork /><div className="china"><h1>This plate’s empty.</h1></div><Knife /></div>
    <p>The page you wanted isn’t here. The food still is.</p>
    <p className="links"><Btn href="/menu/">See the menu</Btn><a className="more" href="/">Go to the front door</a></p>
  </section>
);
