// One page per town listed on the site. Miles and roads come from the OpenStreetMap
// routing engine, town centre to 132 Main St.
export type Town = {
  slug: string; name: string; miles: string; route: string; h1: string; lede: string;
  heading: string; body: string[]; picks: string[]; cut: string; title: string; description: string;
};
export const towns: Town[] = [
  {
    slug: "rittman", name: "Rittman", miles: "6",
    route: "Take State Route 57 north, then College Street into downtown Wadsworth.",
    title: "Italian restaurant near Rittman, Ohio",
    description: "Cambria’s Bistro is 6 miles up Route 57 from Rittman. Lasagna, stuffed shells and a full bar on Main Street in Wadsworth.",
    h1: "Rittman, dinner’s up the road.",
    lede: "Six miles up Route 57 and you’re at the table. No highway needed.",
    heading: "Made for a Tuesday",
    body: [
      "Nobody plans a big dinner on a Tuesday. That’s why it’s a good night to come. We open at 4, and you can be home before the dishes would have been done.",
      "Bring the kids. Guests 10 and under have their own menu, and their meals come with a drink.",
    ],
    picks: ["Pop's Stuffed Shells", "Polpette", "Kennedy's Spaghetti & Meatball"],
    cut: "plate-spaghetti",
  },
  {
    slug: "doylestown", name: "Doylestown", miles: "6",
    route: "Take Eastern Road to State Route 94, then head north to Main Street.",
    title: "Italian dinner near Doylestown, Ohio",
    description: "Cambria’s Bistro is about 6 miles from Doylestown by Route 94. Family Italian dinners, wine and cocktails in downtown Wadsworth.",
    h1: "Doylestown, we set a place.",
    lede: "It’s about six miles of back road and Route 94, and it comes out right on our street.",
    heading: "A real date, close to home",
    body: [
      "You don’t have to drive to Akron for a good plate of pasta and a glass of wine. Start with the whipped ricotta and grilled bread. Then get two different pastas and trade halfway through. Everybody does.",
      "Split the cannoli at the end. There are three, so work that out between you.",
    ],
    picks: ["Whipped Ricotta", "Shrimp a la Vodka", "Chet's Chocolate Chip Cannoli"],
    cut: "plate-gnocchi",
  },
  {
    slug: "norton", name: "Norton", miles: "7",
    route: "Take I-76 west to State Route 261, then follow it to High Street and Main.",
    title: "Italian lunch and dinner near Norton, Ohio",
    description: "Cambria’s Bistro is about 7 miles from Norton off I-76. Open for lunch Friday to Sunday and dinner Tuesday to Saturday.",
    h1: "Norton, lunch is on Main.",
    lede: "Hop on 76 for a couple of exits and you’re about seven miles from a proper lunch.",
    heading: "Friday starts at noon",
    body: [
      "We open at noon on Fridays, Saturdays and Sundays. A Tuscan grinder with chips and a pickle is a good way to end a work week early.",
      "If it’s just you, sit at the bar. If it’s the whole office, call ahead so we’re ready for you.",
    ],
    picks: ["Tuscan Grinder", "Napoli", "Italian Wedding Soup"],
    cut: "plate-salad",
  },
  {
    slug: "barberton", name: "Barberton", miles: "10",
    route: "Take Barber Road to I-76 west, then State Route 261 into Wadsworth.",
    title: "Family Italian restaurant near Barberton, Ohio",
    description: "Cambria’s Bistro is under 10 miles from Barberton by I-76. Family portions, a full bar and room for the whole crew in Wadsworth.",
    h1: "Barberton, try our side of town.",
    lede: "You already know good family restaurants. We’re one more, just under ten miles west on 76.",
    heading: "Worth a change from chicken",
    body: [
      "We’d never talk you out of Barberton chicken. But on the nights you want red sauce, Papaw’s stromboli is rolled by hand and comes with marinara for dipping. One guest said it was big enough for three people.",
      "Order a few plates and put them in the middle. That’s how this menu was meant to be eaten.",
    ],
    picks: ["The Italian Job", "Kristin's Hot Hungarian Peppers", "Nonna's Lasagna"],
    cut: "plate-bolognese",
  },
  {
    slug: "medina", name: "Medina", miles: "12",
    route: "Take State Route 57 south, then College Street into downtown Wadsworth.",
    title: "Italian restaurant near Medina, Ohio",
    description: "Cambria’s Bistro is about 12 miles south of Medina on Route 57. Italian family recipes, wine and private parties in Wadsworth.",
    h1: "Medina, there’s another square meal.",
    lede: "You’ve got the square. We’ve got Main Street, about twelve miles down Route 57.",
    heading: "Make an evening of it",
    body: [
      "Come early, park once and walk downtown Wadsworth before dinner. Then settle in with a bottle of wine and something from the entree list. The salmon comes with parmesan risotto, if you’re not in a pasta mood.",
      "Planning a shower or a rehearsal dinner? We host those too, and the drive is easy on out of town guests.",
    ],
    picks: ["Rosemary Lemon Butter Salmon", "Christian's Caponata", "Dolce Tiramisu"],
    cut: "plate-ravioli-cream",
  },
  {
    slug: "seville", name: "Seville", miles: "10",
    route: "Take I-76 east to State Route 57, then College Street into downtown Wadsworth.",
    title: "Sunday Italian dinner near Seville, Ohio",
    description: "Cambria’s Bistro is under 10 miles from Seville by I-76. Sunday dinner from noon to 4 in downtown Wadsworth, no dishes to do.",
    h1: "Seville, come for Sunday dinner.",
    lede: "Under ten miles east on 76. We’ll do the cooking and the dishes.",
    heading: "Noon to 4, like Sunday should be",
    body: [
      "Sunday dinner belongs in the middle of the day. We’re open noon to 4, which is just enough time for a salad, a lasagna and one more story.",
      "Got a bigger family than your dining room can handle? Call the reservations line and tell us how many. We’ll take care of the chairs.",
    ],
    picks: ["Nonna's Lasagna", "Antipasto", "Mimi's Spaghetti Marinara"],
    cut: "plate-cutlet",
  },
];
