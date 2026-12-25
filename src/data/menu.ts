// The in-house menu, word for word, prices as printed.
export type MenuItem = {
  name: string
  price?: string
  desc?: string
  featured?: boolean
}
export type MenuGroup = {
  id: string
  title: string
  note?: string
  items: MenuItem[]
  addOns?: string
}

export const menuGroups: MenuGroup[] = [
  {
    id: 'sharables',
    title: 'Sharables',
    items: [
      {
        name: 'Polpette',
        price: '$15.49',
        desc: 'House meatballs & marinara, mozzarella, fresh basil, grilled bread.',
      },
      {
        name: "Cam's Chicken Wings",
        price: '$12.49',
        desc: 'Six breaded wings tossed in your choice of sauce: Garlic Parmesan or Hot Garlic Parm.',
      },
      {
        name: "Christian's Caponata",
        price: '$14.29',
        desc: 'Eggplant, capers, tomato sauce, onions, roasted red peppers, garlic, grilled bread.',
      },
      {
        name: 'House Rosemary Focaccia',
        price: 'Half 5 | Full 8',
        desc: 'Served with olive oil and house Tuscan seasoning.',
        featured: true,
      },
      {
        name: "Kristin's Hot Hungarian Peppers",
        price: '$13.49',
        desc: 'Italian sausage, mozzarella, ricotta, garlic, parmesan, marinara.',
      },
      {
        name: "Lil' Chef's Fried Pickles",
        price: '$10.99',
        desc: 'Pickle chips, seasoned breadcrumbs, deep fried, ranch.',
      },
      {
        name: "Tamara's Provolone Fritto",
        price: '$12.49',
        desc: 'Provolone, seasoned breadcrumbs, deep fried, house marinara.',
      },
      {
        name: 'Whipped Ricotta',
        price: '$14.49',
        desc: 'Ricotta, lemon, olive oil, sea salt, honey, thyme, blistered tomatoes, grilled bread.',
      },
    ],
  },
  {
    id: 'salads-soups',
    title: 'Salads & Soups',
    items: [
      {
        name: 'Italian Wedding Soup',
        price: 'Cup 4.50 | Bowl 5.75',
      },
      {
        name: 'Antipasto',
        price: '$14.99',
        desc: 'Fresh greens, pepperoni, salami, mozzarella, banana peppers, black olive, red onion, tomato.',
      },
      {
        name: 'Heart of Romaine Caesar',
        price: '$10.29',
        desc: 'Fresh romaine heart, shredded parmesan, croutons, house Caesar.',
      },
      {
        name: 'House Salad',
        price: '$8.29',
        desc: 'Greens, cherry tomato, red onion, pepperoncini, mozzarella.',
      },
    ],
    addOns:
      'Add to any salad: Grilled Chicken +6 · Salmon +8 · Crispy Chicken +5 · Shrimp (5) +7. Dressings: House Creamy Garlic, Lemon Vinaigrette, Italian, Ranch, Blue Cheese, Balsamic, White French.',
  },
  {
    id: 'flatbread',
    title: 'Flatbread',
    note: 'Artisan thin crust with house pizza sauce.',
    items: [
      {
        name: 'Classic',
        price: '$13',
        desc: 'Mozzarella, pepperoni, house seasoning.',
      },
      {
        name: 'Napoli',
        price: '$15',
        desc: 'Burrata, cherry tomato, arugula, grated parmesan, balsamic glaze, house seasoning.',
      },
      {
        name: 'Rome',
        price: '$15',
        desc: 'Mozzarella, mushroom, red onion, black olives, cherry tomato, house seasoning.',
      },
      {
        name: 'Sicily',
        price: '$16',
        desc: 'Mozzarella, Italian sausage, pepperoni, crumbled bacon, house seasoning.',
      },
    ],
  },
  {
    id: 'stromboli',
    title: "Papaw's Stromboli Roll",
    note: 'Hand-rolled dough, wrapped up and baked. Served with house marinara for dipping.',
    items: [
      {
        name: 'The Italian Job',
        price: '$16.99',
        desc: 'Pepperoni, salami, ham, Italian sausage, mozzarella.',
        featured: true,
      },
    ],
  },
  {
    id: 'handhelds',
    title: 'Handhelds & Burgers',
    note: 'Served with chips & a pickle spear. Upgrade to a classic side +3.',
    items: [
      {
        name: 'Caprese Chicken',
        price: '$15.49',
        desc: 'Breaded chicken cutlet, burrata, tomato, pesto, basil, arugula, balsamic, focaccia.',
      },
      {
        name: 'Chicken Parmigiana',
        price: '$15.29',
        desc: 'Breaded chicken cutlet, house marinara, mozzarella, fresh basil, focaccia.',
      },
      {
        name: 'Classic Burger',
        price: '$14.99',
        desc: 'Angus beef patty, lettuce, tomato, onion, brioche bun, choice of American or provolone.',
      },
      {
        name: 'Tuscan Grinder',
        price: '$14.99',
        desc: 'Pepperoni, salami, ham, provolone, spinach, banana peppers, red onion, black olive, Tuscan seasoning, hoagie.',
      },
      {
        name: 'The Balasco, aka "The Godfather"',
        price: '$16.99',
        desc: 'Double angus patties, pepperoni, mozzarella, provolone, banana peppers, arugula, house creamy garlic, herbed focaccia, grilled pepperoncini garnish.',
        featured: true,
      },
      {
        name: "Braden's Panino a la Polpette",
        price: '$15.29',
        desc: 'House meatballs, marinara, provolone, banana peppers, hoagie.',
      },
    ],
  },
  {
    id: 'entrees',
    title: 'Entrees',
    note: 'Add a side house or Caesar salad +3. Sub gluten-free penne +3. Make it spicy, just ask your server.',
    items: [
      {
        name: "Nonna's Lasagna",
        price: '$17.99',
        desc: 'House marinara, Italian sausage, ricotta, house seasoning, mozzarella, parmesan.',
      },
      {
        name: 'Asiago Stuffed Gnocchi Pomodoro',
        price: '$17.99',
        desc: 'Pan seared, house-made pomodoro, fresh basil.',
        featured: true,
      },
      {
        name: 'Cacio e Pepe',
        price: '$13.99',
        desc: 'Spaghetti, parmesan, pepper, garlic.',
      },
      {
        name: 'Caprese Chicken Alfredo',
        price: '$18.29',
        desc: 'Breaded cutlet stuffed with mozzarella & tomatoes, balsamic drizzle, fettuccine.',
      },
      {
        name: 'Cheese Tortellini',
        price: '$15.49',
        desc: 'Choice of marinara or spinach alfredo.',
      },
      {
        name: 'Chicken Piccata',
        price: '$17.29',
        desc: 'Lemon, capers, white wine, butter, pepper, cherry tomatoes, spinach.',
      },
      {
        name: "Erin's Carbonara",
        price: '$16.49',
        desc: 'Pancetta, English peas, garlic, parmesan, cream, black pepper, linguini.',
      },
      {
        name: 'Fettuccine Alfredo Broccoli',
        price: '$16.99',
        desc: 'Parmesan, house seasoning, garlic, cream, pepper, broccoli.',
      },
      {
        name: 'Lemon Parmesan Orzo',
        price: '$14.99',
        desc: 'Lemon, parmesan, cream, broccoli.',
      },
      {
        name: "Mimi's Spaghetti Marinara",
        price: '$12.49',
        desc: 'Spaghetti tossed with house marinara.',
      },
      {
        name: "Pop's Stuffed Shells",
        price: '$16.99',
        desc: 'House ricotta, marinara, mozzarella.',
      },
      {
        name: 'Ravioli of the Week',
        price: '$17.29',
        desc: "Ask your server about this week's featured ravioli.",
        featured: true,
      },
      {
        name: 'Rosemary Lemon Butter Salmon',
        price: '$21.49',
        desc: '6 oz. pan-seared salmon, parmesan risotto.',
      },
      {
        name: 'Shrimp a la Vodka',
        price: '$21.49',
        desc: 'Shrimp, fire-roasted peppers, cherry tomatoes, spinach, creamy vodka sauce, linguini.',
      },
    ],
  },
  {
    id: 'additions',
    title: 'Additions',
    items: [
      { name: 'Grilled Chicken Breast', price: '+6' },
      { name: 'Breaded Chicken Cutlet', price: '+5' },
      { name: 'House Meatballs in Marinara', price: '+5' },
      { name: 'Grilled Shrimp (5)', price: '+7' },
      { name: 'Salmon', price: '+8' },
      { name: 'Eggplant', price: '+5' },
    ],
  },
  {
    id: 'sides',
    title: 'Classic Sides',
    items: [
      { name: 'Broccoli', price: '$3.99' },
      { name: 'Gluten-Free Penne, Marinara or Alfredo', price: '$6.49' },
      { name: 'Fries', price: '$5.29' },
      { name: 'Onion Rings', price: '$5.29' },
      { name: 'Lemon Parmesan Orzo', price: '$5.29' },
      { name: 'Parmesan Risotto', price: '$6.29' },
      { name: 'Meatballs (2)', price: '$5.29' },
      { name: 'Side of Spaghetti Marinara', price: '$4.99' },
      { name: 'Side of Fettuccine Alfredo', price: '$4.99' },
    ],
  },
  {
    id: 'kids',
    title: 'Our Guests 10 & Under',
    note: "Kid's meal includes a kid's beverage.",
    items: [
      {
        name: "Kennedy's Spaghetti & Meatball",
        price: '$7',
        desc: 'Choice of marinara or butter & garlic.',
      },
      {
        name: "Paxton's Chicken Tenders (3)",
        price: '$7',
        desc: 'Choice of fries or broccoli.',
      },
      {
        name: "Kalli's Fettuccine Alfredo",
        price: '$6',
        desc: 'Add grilled chicken +3 | Add meatball +2.',
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    items: [
      {
        name: 'Dolce Tiramisu',
        price: '$8',
        desc: 'Espresso-soaked sponge cake, fluffy mascarpone cream, cocoa powder.',
      },
      {
        name: 'Dolce Vanilla Cheesecake',
        price: '$8',
        desc: 'Choice of plain, chocolate or raspberry drizzle.',
      },
      {
        name: "Chet's Chocolate Chip Cannoli",
        price: '$7',
        desc: 'Three petite cannoli with whipped cream, chocolate drizzle, powdered sugar.',
      },
      {
        name: 'Featured Dessert',
        desc: 'Ask your server for our featured dessert selection.',
      },
    ],
  },
  {
    id: 'beverages',
    title: 'Beverages',
    note: 'Fountain drinks $3.99: Coke, Diet Coke, Cherry Coke, Sprite, Root Beer, Ginger Ale, Lemonade, Southern Sweet Tea, Unsweet Iced Tea, Cranberry Juice, Fruit Punch, Coffee / Decaf.',
    items: [
      { name: 'San Pellegrino Sparkling Water', price: '$5.99', desc: '1 liter.' },
      {
        name: 'San Pellegrino Lemonata',
        price: '$4.29',
        desc: '11.5 oz sparkling.',
      },
    ],
  },
]

