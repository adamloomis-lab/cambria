# Cambria's Bistro: design notes

## Brief
Family owned Italian restaurant and bar at 132 Main St, downtown Wadsworth, Ohio. Most visitors are local and on a phone. The site has to get a table booked, a party asked about, or the menu read. Jobs come fourth.

## Three concepts
| Concept | Anchor | Original | Fit | Buildable | Portable (low is good) |
|---|---|---|---|---|---|
| **The family table, one empty chair** | About 15 dishes carry a relative's name | 5 | 5 | 5 | 1 |
| The brick wall of frames | The real wall of family photos | 3 | 4 | 4 | 3 |
| The black awning | The storefront on Main Street | 2 | 4 | 5 | 4 |

The first wins because it comes straight off their menu. Nobody else has Nonna, Papaw, Chet and Lil' Chef.

## Concept card
- **Idea:** the family is already at the table, and the empty seat is yours.
- **Metaphor:** a white tablecloth seen from above.
- **First screen:** the house plate. Wine band on the rim, the Cambria's logo in the well. The brand comes first (Adam's call); the family shows up at the table further down.
- **Signature:** a place card you write your name on. It follows you to the booking page, and a table lays itself for your party. Second half: a long table where every place card serves that person's dish.
- **Emotion:** invited.
- **Motion verb:** set down. Things lift when you reach for them and land softly.
- **Screenshot:** the crested plate in the middle of everybody else's dinner.

## System
- **Colour:** wine `#4a0e0e` (their brand colour), ink `#170d0c`, linen `#eff1f1`, china white. The only other colour is the food.
- **Type:** Federo for headings, because it has the flared strokes of BISTRO in the logo. Great Vibes for names only, matching the logo script. Commissioner for reading.
- **Shape:** plates are round, paper has 3px corners. Nothing in between.
- **Idle:** the plates sway slowly. Off screen they stop. Under reduced motion nothing moves and everything is visible.
- **Phones:** the long table turns and runs down the page. The served plate stays in sight while the seats scroll under it.

## House rules
- Coming up lists the future only. Every dated row in `src/data/site.ts` has an `until` day and hides itself after it. Events published in Cambria's Hub join the list on their own. Weekly deals show their next date and skip holidays.
- No long dashes in visible copy (the build stops on one), no small labels above headings, short sentences.
- Reviews are word for word. The build stops if a quote doesn't match its review.
- Food photos are the restaurant's own and never captioned as a named family dish, because we can't tell which is which.
- The Google map loads only after a click.
- No name is kept on the device unless the guest says yes.

## Stack
Vite and React at build time only. Every page ships as plain HTML with one 6 KB script. Facts live in `src/data`, hours in `src/lib/hours.ts`.

- `npm run build`, then `npm run preview` (http://127.0.0.1:5231). The preview reads live booking times but never sends a form.
- `npm test` with the preview running clicks through everything, including failed sends.
- `npm run images` after changing a photo in `assets`.

The page reads special days from Cambria's Hub (`/api/site-feed`) and falls back to the dates in `hours.ts`.

## Decisions from the critic rounds (December 25, 2026)
- Page changes: the hero plate (`view-transition-name: plate`) slides to the next page's plate. Off under reduced motion.
- Contact sets the hours on a plate. Employment is a table of open seats, and clicking one picks that job in the form. Our story gives everyone on the menu a place card. Parties pulls up a table per ten guests.
- Plates are squared up to true circles in `scripts/cutouts.mjs`. The yellow tortellini plate is retired because the photo crops both sides.
- The cookie bar shows after some scrolling and hides whenever a form is in view. While it is up, the footer gets extra room so no link sits under it.
- The home top bar hides the logo until the plate's logo scrolls away. The audit tool counts that as one hidden text item. It is deliberate, and the logo returns on scroll.
- There is no private room any more (Adam, December 25, 2026). Parties are set up in the main dining room, so no copy or photo should suggest a separate room.

## Food first (Adam, December 25, 2026)
- The dishes are the star and the family is the supporting cast. Home runs: house plate, turning table, dining room, what's coming up, the long row of plates, then the family table.
- **Turning table** (`.serve`): one sticky stage, five plates on a big turntable. Scroll sets one number (`--s`) and every plate follows it. It rests on each dish. On phones the table turns under the words. Without motion, or on very short screens, it is a plain grid.
- **Dining room** (`.room`): a round crop of the last plate opens up into the whole photo.
- Dish names in the turning table say what the photo shows. They are not menu names, and the copy says some plates are specials.
- Whole plates only. If a photo cuts the rim off, use it as a photo, not a cutout. Never crop the restaurant's sign.
- **Fabric:** black table linen, wine plaster and white linen, woven by `scripts/textures.mjs` (33 KB for all three), with a faint warm lamp on the dark ones.
- Photos drift a little slower than the page. Chairs pull in when the family table arrives.
