/* ============================================================
   Kunjikkas Cafe — menu
   Dishes & prices transcribed from the café's own in-store menu
   board (see the two photos in menuCards below, shown zoomable
   on the Menu page so guests can always check the source).

   ▸ All prices are in Dhs (AED).
   ▸ Headline biryani & breakfast prices are read straight from
     the board. Beverage / snack prices are indicative — confirm
     the latest in-store. Edit freely; this is the single source.
   ============================================================ */

export interface MenuItem {
  name: string
  desc?: string
  price: number
  featured?: boolean
  tags?: string[]
}

export interface MenuCategory {
  id: string
  name: string
  malayalam: string
  icon: string
  blurb: string
  items: MenuItem[]
}

export interface MenuCard {
  src: string
  w: number
  h: number
  alt: string
  label: string
}

export const menuNote =
  'All prices in Dhs (AED), transcribed from our in-store menu. Beverage & snack prices are indicative — please confirm the latest in the café.'

export const menuCategories: MenuCategory[] = [
  {
    id: 'biryani',
    name: 'Biryani & Rice',
    malayalam: 'ബിരിയാണി',
    icon: 'CookingPot',
    blurb: 'The reason people cross town. Long-grain rice, whole spices, slow heat.',
    items: [
      { name: 'Chicken Biriyani', desc: 'Layered with spiced chicken, fried onions & ghee.', price: 12, featured: true },
      { name: 'Beef Biriyani', desc: 'Slow-cooked Malabar beef folded through fragrant rice.', price: 15, featured: true },
      { name: 'Mutton Biriyani', desc: 'Tender mutton with whole spices — the weekend favourite.', price: 16, featured: true },
      { name: 'Fish Biriyani', desc: 'Malabar-style fish biryani with a bright, tangy masala.', price: 15 },
      { name: 'Egg Biriyani', desc: 'Fragrant rice with soft-boiled eggs.', price: 10 },
      { name: 'Kaada Biriyani', desc: 'Rich quail biryani for the true connoisseur.', price: 18 },
      { name: 'Motta Set', desc: 'Ghee rice with egg curry — a quick, hearty plate.', price: 10 },
      { name: 'Ghee Rice Combo', desc: 'Aromatic ghee rice with a curry of your choice.', price: 13 },
      { name: 'Pothichoru', desc: 'The classic Malabar parcel meal, wrapped in banana leaf.', price: 12, featured: true },
      { name: 'Biriyani Rice', desc: 'A plate of our seasoned biryani rice.', price: 7 },
    ],
  },
  {
    id: 'specials',
    name: 'Malabar Specials',
    malayalam: 'നാടൻ സ്പെഷ്യൽ',
    icon: 'Sparkles',
    blurb: 'Heritage plates and feast bundles you only find back home.',
    items: [
      { name: 'Beef Palli Curry & Ghee Rice', desc: 'Our signature — fiery, slow-braised beef ‘palli’ curry with ghee rice.', price: 16, featured: true, tags: ['Signature'] },
      { name: 'Chatti Choru — Chicken', desc: 'Clay-pot rice meal, sealed and served bubbling.', price: 17 },
      { name: 'Chatti Choru — Mutton', desc: 'Clay-pot rice meal with melt-tender mutton.', price: 19 },
      { name: 'Pothi Biriyani — Chicken', desc: 'Banana-leaf parcel biryani, steamed to lock in the aroma.', price: 17, tags: ['Wrapped'] },
      { name: 'Pothi Biriyani — Mutton', desc: 'A mutton parcel biryani — a whole feast in a leaf.', price: 19 },
      { name: 'Palli Kettu', desc: 'Traditional Malabar feast bundle — a little of everything.', price: 19, tags: ['Feast'] },
      { name: 'Rathib Kettu', desc: 'Heritage ‘kettu’ platter, made for sharing.', price: 19 },
    ],
  },
  {
    id: 'breakfast',
    name: 'Breakfast',
    malayalam: 'പ്രഭാത ഭക്ഷണം',
    icon: 'Sunrise',
    blurb: 'The most important meal of the day — and the most Malabar.',
    items: [
      { name: 'Set Dosa', desc: 'A soft stack of spongy dosa.', price: 5 },
      { name: 'Masala Dosa', desc: 'Crisp dosa filled with spiced potato.', price: 6 },
      { name: 'Ghee Roast', desc: 'Lacy, golden, ghee-roasted dosa.', price: 5 },
      { name: 'Poori Bhaji', desc: 'Puffed pooris with potato masala.', price: 6 },
      { name: 'Plain Dosa', desc: 'Simple, crisp and golden.', price: 1 },
      { name: 'Idiyappam', desc: 'Steamed string hoppers — soft and delicate.', price: 1 },
      { name: 'Idly Set', desc: 'Steamed rice cakes, light as air.', price: 5 },
      { name: 'Puttu Set', desc: 'Steamed rice-and-coconut puttu.', price: 5 },
      { name: 'Vada Set', desc: 'Crisp, fluffy lentil vadas.', price: 5 },
      { name: 'Nice Pathiri', desc: 'Soft Malabar rice pathiri.', price: 1 },
      { name: 'Masala Uthappam', desc: 'Thick dosa griddled with onions & chilli.', price: 6 },
      { name: 'Kalthappam', desc: 'Spiced rice-and-jaggery griddle cake.', price: 4 },
      { name: 'Wheat Porotta', desc: 'Flaky wheat porotta.', price: 1 },
      { name: 'Vellappam', desc: 'Lacy fermented rice hoppers.', price: 1 },
    ],
  },
  {
    id: 'curries',
    name: 'Breakfast Curries',
    malayalam: 'കറികൾ',
    icon: 'Soup',
    blurb: 'The gravies that turn breakfast into a memory.',
    items: [
      { name: 'Kadala Curry', desc: 'Black chickpeas in roasted-coconut gravy — born for puttu.', price: 4, featured: true },
      { name: 'Egg Curry (Muttakkari)', desc: 'The breakfast classic — eggs in coconut-tomato gravy.', price: 5, featured: true },
      { name: 'Dal Curry', desc: 'Comforting, lightly spiced lentils.', price: 4 },
      { name: 'Mixed Vegetable Curry', desc: 'Seasonal vegetables in mild coconut masala.', price: 4 },
      { name: 'Cherupayar Curry', desc: 'Green-gram curry, simple and wholesome.', price: 4 },
      { name: 'Green Peas Curry', desc: 'Green peas in a fragrant masala.', price: 4 },
      { name: 'Egg Roast', desc: 'Eggs in a thick, caramelised onion masala.', price: 6 },
      { name: 'Egg Burji', desc: 'Spiced scrambled eggs.', price: 5 },
      { name: 'Beef Curry', desc: 'Slow-cooked Malabar beef.', price: 6 },
      { name: 'Chicken Curry', desc: 'Home-style chicken curry.', price: 6 },
      { name: 'Fish Curry', desc: 'Kudampuli-soured Malabar fish curry.', price: 6 },
      { name: 'Keema', desc: 'Spiced minced meat.', price: 6 },
    ],
  },
  {
    id: 'beverages',
    name: 'Fresh Juices & Chai',
    malayalam: 'ജ്യൂസ് & ചായ',
    icon: 'CupSoda',
    blurb: 'Pressed to order. No added preservatives — just fruit, ice and sunshine.',
    items: [
      { name: 'Fresh Orange Juice', price: 7 },
      { name: 'Watermelon Juice', price: 7 },
      { name: 'Pineapple Juice', price: 8 },
      { name: 'Mango Juice', price: 8 },
      { name: 'Green Apple Juice', price: 8 },
      { name: 'Strawberry Juice', price: 9 },
      { name: 'Mixed Fruit Juice', price: 9 },
      { name: 'Fresh Lime / Lemon-Mint', price: 5 },
      { name: 'Karak Chai', desc: 'The Dubai–Malabar staple — strong, sweet, milky.', price: 2, featured: true },
      { name: 'Sulaimani', desc: 'Spiced black tea with a squeeze of lime.', price: 2 },
      { name: 'Milk Tea', price: 2 },
    ],
  },
  {
    id: 'snacks',
    name: 'Tea-time Snacks',
    malayalam: 'കടികൾ',
    icon: 'Cookie',
    blurb: 'What the karak chai has been waiting for.',
    items: [
      { name: 'Samosa', price: 1 },
      { name: 'Pazham Pori', desc: 'Ripe-banana fritters in a crisp batter.', price: 1 },
      { name: 'Parippu Vada', desc: 'Crunchy split-lentil fritters.', price: 1 },
      { name: 'Sukhiyan', desc: 'Sweet green-gram dumplings, fried golden.', price: 1 },
      { name: 'Unnakaya', desc: 'Stuffed ripe-plantain rolls.', price: 3 },
      { name: 'Chicken Roll', desc: 'Spiced chicken wrapped and fried crisp.', price: 3 },
    ],
  },
]

// The café's real menu board — shown zoomable on the Menu page.
export const menuCards: MenuCard[] = [
  {
    src: '/media/menu/menu-breakfast.avif',
    w: 506,
    h: 700,
    alt: 'Kunjikkas Cafe menu board — Breakfast and Breakfast Curry sections',
    label: 'Breakfast & Curries',
  },
  {
    src: '/media/menu/menu-biriyani.avif',
    w: 508,
    h: 700,
    alt: 'Kunjikkas Cafe menu board — Biryani and Malabar specials',
    label: 'Biryani & Specials',
  },
]
