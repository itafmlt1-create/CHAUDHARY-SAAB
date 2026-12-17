/**
 * CHAUDHARY SAAB Fast Food & BarBQ - Complete Menu & Restaurant Configuration
 */

const RESTAURANT_CONFIG = {
  name: "CHAUDHARY SAAB",
  subtitle: "Fast Food & BarBQ",
  tagline: "Where Every Bite Tells A Story",
  address: "Near Sultan Ghee Mills, Vehari Road, Multan",
  hours: "Daily 4:00 PM â€“ 2:00 AM",
  mapsUrl: "https://maps.app.goo.gl/Jng8s3zpgQHKi8Cx9",
  whatsappNumbers: [
    { label: "0303-2430077", intl: "923032430077", display: "0303-2430077" },
    { label: "0345-8153514", intl: "923458153514", display: "0345-8153514" }
  ],
  extraPhone: { label: "0315-0273225", tel: "+923150273225" }
};

const CATEGORIES = [
  { id: "all", label: "All Menu" },
  { id: "deals1", label: "1 Person Deals" },
  { id: "deals2", label: "2 Person Deals" },
  { id: "family", label: "Special Family Deals" },
  { id: "budget-pizza", label: "Top Budget Pizza" },
  { id: "classic-pizza", label: "Classic Pizza" },
  { id: "premium-pizza", label: "Premium Pizza" },
  { id: "special-pizza", label: "Special 4Ã—1 Pizza" },
  { id: "wings", label: "Wings" },
  { id: "pasta", label: "Pasta" }
];

const MENU_ITEMS = [
  // ================= TOP BUDGET PIZZA =================
  {
    id: "bp-fajita",
    name: "Chicken Fajita",
    category: "budget-pizza",
    categoryLabel: "Top Budget Pizza",
    image: "assets/food/pizza-classic.jpg",
    description: "Tender marinated fajita chicken strips, crisp bell peppers, onions, and melted mozzarella on golden crust.",
    ingredients: "Fajita spiced chicken, onions, capsicum, pizza sauce, mozzarella cheese.",
    howMade: "Hand-stretched fresh dough baked hot until blistered and golden.",
    bestWith: "Garlic Dip Sauce & Chilled Drink",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    badge: "Budget Pick",
    variants: [
      { label: "Small", price: 350 },
      { label: "Medium", price: 550 },
      { label: "Large", price: 800 }
    ]
  },
  {
    id: "bp-tikka",
    name: "Chicken Tikka",
    category: "budget-pizza",
    categoryLabel: "Top Budget Pizza",
    image: "assets/food/pizza-classic.jpg",
    description: "Classic Pakistani-style smoky chicken tikka chunks layered with red onions and rich bubbling cheese.",
    ingredients: "Smoky tikka chicken, red onion rings, tangy tomato base, mozzarella.",
    howMade: "Stone-baked with traditional tikka seasoning for bold desi aroma.",
    bestWith: "Ovenbaked Wings & Cold Drink",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    badge: "Popular",
    variants: [
      { label: "Small", price: 350 },
      { label: "Medium", price: 550 },
      { label: "Large", price: 800 }
    ]
  },
  {
    id: "bp-euro",
    name: "Euro Delight",
    category: "budget-pizza",
    categoryLabel: "Top Budget Pizza",
    image: "assets/food/pizza-malai-special.jpg",
    description: "Savory Euro-style seasoned chicken with sweet corn, olives, herbs, and creamy double cheese.",
    ingredients: "Herb chicken, sweet corn, black olives, oregano, mozzarella cheese.",
    howMade: "Baked gently to keep the herb-cream cheese melt smooth and rich.",
    bestWith: "Flemming Pasta",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Mild",
    variants: [
      { label: "Small", price: 350 },
      { label: "Medium", price: 550 },
      { label: "Large", price: 800 }
    ]
  },
  {
    id: "bp-sicilian",
    name: "Chicken Sicilian",
    category: "budget-pizza",
    categoryLabel: "Top Budget Pizza",
    image: "assets/food/pizza-classic.jpg",
    description: "Zesty Sicilian herb-marinated chicken topped with jalapenos, olives, tomatoes, and rich cheese.",
    ingredients: "Sicilian spiced chicken, jalapenos, olives, signature herb sauce, cheese.",
    howMade: "Oven-baked crisp with aromatic Italian-Pakistani fusion herbs.",
    bestWith: "Hot & Spicy Wings",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    variants: [
      { label: "Small", price: 350 },
      { label: "Medium", price: 550 },
      { label: "Large", price: 800 }
    ]
  },

  // ================= CLASSIC PIZZA =================
  {
    id: "cp-veggie",
    name: "Veggie Lover's",
    category: "classic-pizza",
    categoryLabel: "Classic Pizza",
    image: "assets/food/pizza-classic.jpg",
    description: "Garden-fresh capsicum, sweet corn, mushrooms, onions, tomatoes, and olives under golden mozzarella.",
    ingredients: "Bell peppers, onions, mushrooms, black olives, sweet corn, mozzarella.",
    howMade: "Crisp hand-tossed base loaded with fresh crunchy vegetables.",
    bestWith: "Creamy Pasta",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Mild",
    isVeg: true,
    variants: [
      { label: "Small", price: 500 },
      { label: "Medium", price: 750 },
      { label: "Large", price: 1000 }
    ]
  },
  {
    id: "cp-jalapeno",
    name: "Jalapeno Pizza",
    category: "classic-pizza",
    categoryLabel: "Classic Pizza",
    image: "assets/food/pizza-classic.jpg",
    description: "Fiery pickled jalapeno slices paired with spiced chicken and creamy melted cheese for spice lovers.",
    ingredients: "Spiced chicken, pickled jalapenos, red onions, mozzarella, cheddar.",
    howMade: "Baked hot so the tangy heat of jalapenos infuses every slice.",
    bestWith: "Garlic Dip Sauce",
    spiceOptions: ["Medium", "Hot & Spicy"],
    defaultSpice: "Hot & Spicy",
    variants: [
      { label: "Small", price: 500 },
      { label: "Medium", price: 750 },
      { label: "Large", price: 1000 }
    ]
  },
  {
    id: "cp-fajita-sicilian",
    name: "Chicken Fajita Sicilian",
    category: "classic-pizza",
    categoryLabel: "Classic Pizza",
    image: "assets/food/pizza-classic.jpg",
    description: "The best of smoky fajita chicken meets zesty Sicilian herbs, jalapenos, and extra cheese.",
    ingredients: "Fajita chicken, Sicilian herbs, capsicum, jalapenos, mozzarella.",
    howMade: "Double-layered toppings baked on golden signature dough.",
    bestWith: "Bar.B.Q Wings",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    variants: [
      { label: "Small", price: 500 },
      { label: "Medium", price: 750 },
      { label: "Large", price: 1000 }
    ]
  },
  {
    id: "cp-achari",
    name: "Achari Pizza",
    category: "classic-pizza",
    categoryLabel: "Classic Pizza",
    image: "assets/food/pizza-malai-special.jpg",
    description: "Tangy Pakistani achari-masala chicken topped with onions, green chilies, and rich mozzarella.",
    ingredients: "Achari spiced chicken, onions, tomatoes, pickling spices, cheese.",
    howMade: "Marinated in authentic achari spice blend before oven roasting.",
    bestWith: "Chilled Cold Drink",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    variants: [
      { label: "Small", price: 500 },
      { label: "Medium", price: 750 },
      { label: "Large", price: 1000 }
    ]
  },
  {
    id: "cp-bonefire",
    name: "Bonefire Pizza",
    category: "classic-pizza",
    categoryLabel: "Classic Pizza",
    image: "assets/food/pizza-premium.jpg",
    description: "Smoky char-grilled chicken with fiery red chili flakes, jalapenos, and smoky BBQ drizzle.",
    ingredients: "Smoky grilled chicken, chili flakes, jalapenos, BBQ glaze, mozzarella.",
    howMade: "High-heat baked for a smoky campfire-style finish.",
    bestWith: "Garlic Mayo Dip",
    spiceOptions: ["Medium", "Hot & Spicy"],
    defaultSpice: "Hot & Spicy",
    badge: "Spicy Hit",
    variants: [
      { label: "Small", price: 500 },
      { label: "Medium", price: 750 },
      { label: "Large", price: 1000 }
    ]
  },
  {
    id: "cp-shawarma",
    name: "Shawarma Pizza",
    category: "classic-pizza",
    categoryLabel: "Classic Pizza",
    image: "assets/food/pizza-malai-special.jpg",
    description: "Authentic garlic-tahini shawarma chicken, pickled veggies, and melted mozzarella on crisp dough.",
    ingredients: "Roasted shawarma chicken, garlic sauce swirl, pickles, olives, cheese.",
    howMade: "Finished with a signature creamy shawarma garlic drizzle.",
    bestWith: "Crispy Fries",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    variants: [
      { label: "Small", price: 500 },
      { label: "Medium", price: 750 },
      { label: "Large", price: 1000 }
    ]
  },
  {
    id: "cp-paratha",
    name: "Paratha Pizza",
    category: "classic-pizza",
    categoryLabel: "Classic Pizza",
    image: "assets/food/pizza-premium.jpg",
    description: "Flaky, crispy layered paratha-style crust stuffed and topped with spiced chicken & bubbling cheese.",
    ingredients: "Flaky paratha crust, spiced chicken tikka, onions, special sauce, cheese.",
    howMade: "Crisped golden like a traditional paratha with full pizza toppings.",
    bestWith: "6pc Fried Wings",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    badge: "Desi Favorite",
    variants: [
      { label: "Small", price: 500 },
      { label: "Medium", price: 750 },
      { label: "Large", price: 1000 }
    ]
  },
  {
    id: "cp-supreme",
    name: "Supreme Pizza",
    category: "classic-pizza",
    categoryLabel: "Classic Pizza",
    image: "assets/food/pizza-classic.jpg",
    description: "Loaded all-rounder combining spiced chicken, sausages, mushrooms, olives, peppers, and mozzarella.",
    ingredients: "Spiced chicken, chicken sausage, mushrooms, capsicum, olives, cheese.",
    howMade: "Generously topped edge-to-edge for maximum flavor in every bite.",
    bestWith: "Flemming Pasta",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    badge: "Classic Hit",
    variants: [
      { label: "Small", price: 500 },
      { label: "Medium", price: 750 },
      { label: "Large", price: 1000 }
    ]
  },
  {
    id: "cp-malai-boti",
    name: "Malai Boti Pizza",
    category: "classic-pizza",
    categoryLabel: "Classic Pizza",
    image: "assets/food/pizza-malai-special.jpg",
    description: "Succulent cream-marinated charcoal malai boti chicken cubes with sweet onions and silky mozzarella.",
    ingredients: "Creamy malai boti chicken, white cream sauce, onions, mozzarella.",
    howMade: "Tender boti marinated in cream & white pepper, baked to perfection.",
    bestWith: "Bar.B.Q Wings",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Mild",
    badge: "Bestseller",
    variants: [
      { label: "Small", price: 500 },
      { label: "Medium", price: 750 },
      { label: "Large", price: 1000 }
    ]
  },

  // ================= PREMIUM PIZZA =================
  {
    id: "pp-chaudhary",
    name: "Chaudhary's Special Pizza",
    category: "premium-pizza",
    categoryLabel: "Premium Pizza",
    image: "assets/food/pizza-premium.jpg",
    description: "Our signature house masterpiece packed with dual-marinated chicken, kabab bites, olives, mushrooms & secret sauce.",
    ingredients: "Signature chicken, kabab chunks, mushrooms, olives, special sauce, double cheese.",
    howMade: "Crafted with Chaudhary Saab's secret spice blend and extra cheese pull.",
    bestWith: "Chaudhary's Special Pasta",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    badge: "Chef's Signature",
    variants: [
      { label: "Medium", price: 900 },
      { label: "Large", price: 1300 }
    ]
  },
  {
    id: "pp-crunchy",
    name: "Crunchy Pizza",
    category: "premium-pizza",
    categoryLabel: "Premium Pizza",
    image: "assets/food/pizza-premium.jpg",
    description: "Topped with crispy golden zinger chicken bites, creamy burger sauce drizzle, and melted cheddar-mozzarella.",
    ingredients: "Crispy fried chicken chunks, jalapenos, creamy mayo glaze, dual cheese.",
    howMade: "Baked cheesy base finished with freshly fried crunchy chicken pieces.",
    bestWith: "Chilled Drink",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    badge: "Crunchy Favorite",
    variants: [
      { label: "Medium", price: 900 },
      { label: "Large", price: 1300 }
    ]
  },
  {
    id: "pp-behari",
    name: "Behari Kabab Pizza",
    category: "premium-pizza",
    categoryLabel: "Premium Pizza",
    image: "assets/food/pizza-premium.jpg",
    description: "Smoky Bihari-spiced tender chicken strips, red onions, green chilies, and bubbling mozzarella.",
    ingredients: "Smoky Behari kabab strips, onions, roasted spices, mozzarella.",
    howMade: "Infused with authentic smoky Behari masala and baked golden.",
    bestWith: "Garlic Dip Sauce",
    spiceOptions: ["Medium", "Hot & Spicy"],
    defaultSpice: "Hot & Spicy",
    variants: [
      { label: "Medium", price: 900 },
      { label: "Large", price: 1300 }
    ]
  },
  {
    id: "pp-multani",
    name: "Special Multani Pizza",
    category: "premium-pizza",
    categoryLabel: "Premium Pizza",
    image: "assets/food/pizza-malai-special.jpg",
    description: "A proud Multan special blending rich smoky BBQ chicken, desi herbs, cheese, and tangy house sauce.",
    ingredients: "Multani spiced BBQ chicken, capsicum, onions, olives, double cheese.",
    howMade: "Inspired by Multan's bold street-grill flavors on artisan dough.",
    bestWith: "Hot & Spicy Wings",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    badge: "Multan Special",
    variants: [
      { label: "Medium", price: 900 },
      { label: "Large", price: 1300 }
    ]
  },
  {
    id: "pp-seekh",
    name: "Seekh Kabab Pizza",
    category: "premium-pizza",
    categoryLabel: "Premium Pizza",
    image: "assets/food/pizza-premium.jpg",
    description: "Juicy char-grilled seekh kabab slices, smoky onions, capsicum, and rich cheese over tangy pizza sauce.",
    ingredients: "Grilled seekh kabab slices, onions, green chilies, mozzarella.",
    howMade: "BarBQ seekh kababs sliced fresh over melted cheese before roasting.",
    bestWith: "Bar.B.Q Wings",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    variants: [
      { label: "Medium", price: 900 },
      { label: "Large", price: 1300 }
    ]
  },
  {
    id: "pp-crown",
    name: "Crown Crust Pizza",
    category: "premium-pizza",
    categoryLabel: "Premium Pizza",
    image: "assets/food/pizza-premium.jpg",
    description: "Royal crown-shaped crust stuffed with kabab & molten cheese pockets, topped with smoky chicken & jalapenos.",
    ingredients: "Cheese & kabab stuffed crown crust, tikka chicken, olives, special dip.",
    howMade: "Hand-sculpted crown pockets filled with kabab and cheddar.",
    bestWith: "1.5 Ltr Drink",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    badge: "Bestseller",
    variants: [
      { label: "Medium", price: 900 },
      { label: "Large", price: 1300 }
    ]
  },
  {
    id: "pp-mughlai",
    name: "Mughlai Pizza",
    category: "premium-pizza",
    categoryLabel: "Premium Pizza",
    image: "assets/food/pizza-malai-special.jpg",
    description: "Rich Mughlai creamy garlic-herb sauce, tender spiced chicken, mushrooms, and aromatic cheese.",
    ingredients: "Mughlai white sauce, spiced chicken, mushrooms, oregano, mozzarella.",
    howMade: "Slow-simmered Mughlai creamy base baked to golden richness.",
    bestWith: "Creamy Pasta",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Mild",
    variants: [
      { label: "Medium", price: 900 },
      { label: "Large", price: 1300 }
    ]
  },
  {
    id: "pp-extreme",
    name: "Extreme Pizza",
    category: "premium-pizza",
    categoryLabel: "Premium Pizza",
    image: "assets/food/pizza-premium.jpg",
    description: "Extreme double-meat, double-cheese overload with spicy chicken, sausages, jalapenos, and smoky sauce.",
    ingredients: "Double chicken, kabab chunks, sausages, jalapenos, extra mozzarella.",
    howMade: "Loaded heavy from center to crust for ultimate appetite satisfaction.",
    bestWith: "12pc Hot & Spicy Wings",
    spiceOptions: ["Medium", "Hot & Spicy"],
    defaultSpice: "Hot & Spicy",
    variants: [
      { label: "Medium", price: 900 },
      { label: "Large", price: 1300 }
    ]
  },
  {
    id: "pp-perri",
    name: "Perri Perri Pizza",
    category: "premium-pizza",
    categoryLabel: "Premium Pizza",
    image: "assets/food/pizza-classic.jpg",
    description: "Zesty flame-grilled Peri-Peri chicken drizzled with tangy chili-garlic peri sauce and molten cheese.",
    ingredients: "Peri-Peri marinated chicken, bell peppers, red onions, peri drizzle, cheese.",
    howMade: "Finished post-bake with fiery citrus-garlic Peri-Peri glaze.",
    bestWith: "Ovenbaked Wings",
    spiceOptions: ["Medium", "Hot & Spicy"],
    defaultSpice: "Hot & Spicy",
    variants: [
      { label: "Medium", price: 900 },
      { label: "Large", price: 1300 }
    ]
  },

  // ================= SPECIAL PIZZA =================
  {
    id: "sp-4x1",
    name: "4 Ã— 1 Special Pizza (Any 4 Flavours)",
    category: "special-pizza",
    categoryLabel: "Special Pizza",
    image: "assets/food/pizza-4x1.jpg",
    description: "Can't pick one flavour? Enjoy ANY FOUR Pizza Flavours on one giant extra-large sharing pizza!",
    ingredients: "Your choice of 4 flavours (e.g. Malai Boti, Crown, Fajita, Behari Kabab) + double cheese.",
    howMade: "Quartered and topped separately so every slice group stays distinct.",
    bestWith: "Family Gatherings & Friends",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    badge: "4 Flavours in 1",
    allowCustomNote: true,
    notePlaceholder: "Write your 4 favourite flavours (e.g. Malai Boti, Tikka, Fajita, Behari)",
    variants: [
      { label: "Medium", price: 1200 },
      { label: "Large", price: 1600 }
    ]
  },

  // ================= WINGS =================
  {
    id: "wg-fried",
    name: "Crispy Wings",
    category: "wings",
    categoryLabel: "Wings",
    image: "assets/food/wings-platter.jpg",
    description: "Golden crunch-coated tender chicken wings seasoned with house spices, served with creamy dip.",
    ingredients: "Fresh chicken wings, crispy seasoned batter, garlic mayo dip.",
    howMade: "Double-dredged and fried golden crisp while keeping meat juicy.",
    bestWith: "Top Budget or Classic Pizza",
    spiceOptions: ["Mild", "Medium"],
    defaultSpice: "Medium",
    variants: [
      { label: "6 Pcs", price: 300 },
      { label: "12 Pcs", price: 550 }
    ]
  },
  {
    id: "wg-oven",
    name: "Ovenbaked Wings",
    category: "wings",
    categoryLabel: "Wings",
    image: "assets/food/wings-platter.jpg",
    description: "Succulent herb-roasted chicken wings baked in the oven for a lighter, smoky caramelized finish.",
    ingredients: "Marinated chicken wings, garlic herbs, butter glaze, dip sauce.",
    howMade: "Slow oven-baked until tender and lightly charred on the edges.",
    bestWith: "Creamy Pasta",
    spiceOptions: ["Mild", "Medium"],
    defaultSpice: "Mild",
    variants: [
      { label: "6 Pcs", price: 300 },
      { label: "12 Pcs", price: 550 }
    ]
  },
  {
    id: "wg-bbq",
    name: "Bar.B.Q Wings",
    category: "wings",
    categoryLabel: "Wings",
    image: "assets/food/wings-platter.jpg",
    description: "Juicy wings tossed in smoky hickory Bar.B.Q glaze with a sweet-savory char and sesame sprinkle.",
    ingredients: "Chicken wings, smoky BBQ glaze, sesame seeds, ranch/garlic dip.",
    howMade: "Baked & glazed twice in rich Bar.B.Q sauce for sticky perfection.",
    bestWith: "Malai Boti Pizza",
    spiceOptions: ["Mild", "Medium"],
    defaultSpice: "Medium",
    badge: "Fan Favorite",
    variants: [
      { label: "6 Pcs", price: 350 },
      { label: "12 Pcs", price: 600 }
    ]
  },
  {
    id: "wg-spicy",
    name: "Hot & Spicy Wings",
    category: "wings",
    categoryLabel: "Wings",
    image: "assets/food/wings-platter.jpg",
    description: "Fiery chili-garlic glazed wings delivering bold heat and crunch, cooled down with creamy dip.",
    ingredients: "Chicken wings, fiery hot chili glaze, crushed chilies, garlic dip.",
    howMade: "Crispy wings tossed hot in spicy Chaudhary special sauce.",
    bestWith: "Chilled Cold Drink",
    spiceOptions: ["Medium", "Hot & Spicy"],
    defaultSpice: "Hot & Spicy",
    badge: "Fiery",
    variants: [
      { label: "6 Pcs", price: 350 },
      { label: "12 Pcs", price: 600 }
    ]
  },

  // ================= PASTA =================
  {
    id: "ps-flemming",
    name: "Flemming Pasta",
    category: "pasta",
    categoryLabel: "Pasta",
    image: "assets/food/pasta-baked.jpg",
    description: "Our #1 signature baked pasta! Penne pasta in rich spicy cream sauce, chicken chunks, topped with bubbling golden mozzarella.",
    ingredients: "Penne pasta, spiced chicken, creamy flemming sauce, olives, baked mozzarella.",
    howMade: "Oven-broiled in casserole tray until cheese bubbles golden brown.",
    bestWith: "Garlic Dip & Cold Drink",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    badge: "Bestseller",
    variants: [
      { label: "Half", price: 300 },
      { label: "Full", price: 550 }
    ]
  },
  {
    id: "ps-chaudhary",
    name: "Chaudhary's Special Pasta",
    category: "pasta",
    categoryLabel: "Pasta",
    image: "assets/food/pasta-baked.jpg",
    description: "House special loaded oven-baked pasta with double chicken, mushrooms, sweet corn, and smoky cheese crust.",
    ingredients: "Pasta, dual-spiced chicken, mushrooms, sweet corn, special cream sauce, cheese.",
    howMade: "Signature Chaudhary Saab recipe baked fresh to order.",
    bestWith: "Crispy Wings",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    badge: "Chef's Pick",
    variants: [
      { label: "Half", price: 320 },
      { label: "Full", price: 600 }
    ]
  },
  {
    id: "ps-crispy",
    name: "Crispy Pasta",
    category: "pasta",
    categoryLabel: "Pasta",
    image: "assets/food/pasta-baked.jpg",
    description: "Creamy cheese-baked pasta crowned with crunchy golden zinger chicken strips and herb seasoning.",
    ingredients: "Creamy penne, crunchy fried chicken strips, jalapenos, cheddar & mozzarella.",
    howMade: "Baked creamy pasta topped with crisp golden fried chicken.",
    bestWith: "Cold Drink",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    variants: [
      { label: "Half", price: 370 },
      { label: "Full", price: 700 }
    ]
  },
  {
    id: "ps-creamy",
    name: "Creamy Pasta",
    category: "pasta",
    categoryLabel: "Pasta",
    image: "assets/food/pasta-baked.jpg",
    description: "Velvety garlic-parmesan cream sauce tossed with tender chicken, herbs, and melted mozzarella.",
    ingredients: "Penne pasta, white cream sauce, butter garlic, chicken, mozzarella.",
    howMade: "Simmered smooth in fresh cream and finished under the broiler.",
    bestWith: "Ovenbaked Wings",
    spiceOptions: ["Mild", "Medium"],
    defaultSpice: "Mild",
    variants: [
      { label: "Half", price: 370 },
      { label: "Full", price: 700 }
    ]
  },
  {
    id: "ps-bbq",
    name: "BBQ Pasta",
    category: "pasta",
    categoryLabel: "Pasta",
    image: "assets/food/pasta-baked.jpg",
    description: "Smoky Bar.B.Q chicken chunks folded into creamy penne pasta with melted cheese and smoky glaze.",
    ingredients: "Penne pasta, smoky BBQ chicken, cream sauce, olives, mozzarella.",
    howMade: "Baked with smoky Bar.B.Q seasoning and rich melted cheese.",
    bestWith: "Bar.B.Q Wings",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    variants: [
      { label: "Half", price: 370 },
      { label: "Full", price: 700 }
    ]
  },
  {
    id: "ps-special-loaded",
    name: "Special Loaded Pasta",
    category: "pasta",
    categoryLabel: "Pasta",
    image: "assets/food/pasta-baked.jpg",
    description: "Extra-rich gourmet pasta loaded with extra chicken, sausages, jalapenos, mushrooms & double melted cheese.",
    ingredients: "Penne, double chicken, mushrooms, sausages, jalapenos, extra mozzarella.",
    howMade: "Generously layered and oven-baked for a full hearty feast.",
    bestWith: "Chilled Drink",
    spiceOptions: ["Mild", "Medium", "Hot & Spicy"],
    defaultSpice: "Medium",
    variants: [
      { label: "Half", price: 400 },
      { label: "Full", price: 750 }
    ]
  },

  // ================= 1 PERSON DEALS =================
  {
    id: "deal-1",
    name: "Deal -1 (Patty Burger Combo)",
    category: "deals1",
    categoryLabel: "1 Person Deals",
    image: "assets/food/burger-deal.jpg",
    description: "1 Chicken Patty Burger + Regular Fries + 350ml Drink.",
    ingredients: "1Ã— Chicken Patty Burger, 1Ã— Regular Crispy Fries, 1Ã— 350ml Chilled Drink.",
    howMade: "Freshly grilled patty burger served hot with crispy fries.",
    bestWith: "Quick Solo Lunch or Late Night Bite",
    badge: "Value Deal",
    variants: [{ label: "1 Person Deal", price: 300 }]
  },
  {
    id: "deal-2",
    name: "Deal -2 (Zinger Burger Combo)",
    category: "deals1",
    categoryLabel: "1 Person Deals",
    image: "assets/food/burger-deal.jpg",
    description: "1 Zinger Burger + Regular Fries + 350ml Drink.",
    ingredients: "1Ã— Crispy Zinger Burger, 1Ã— Regular Fries, 1Ã— 350ml Drink.",
    howMade: "Crunchy golden zinger fillet with lettuce & signature mayo.",
    bestWith: "Extra Dip Sauce",
    badge: "Bestseller",
    variants: [{ label: "1 Person Deal", price: 380 }]
  },
  {
    id: "deal-3",
    name: "Deal -3 (Half Pasta Combo)",
    category: "deals1",
    categoryLabel: "1 Person Deals",
    image: "assets/food/pasta-baked.jpg",
    description: "1 Half Flemming Pasta + 350ml Drink.",
    ingredients: "1Ã— Half Oven-Baked Flemming Pasta, 1Ã— 350ml Chilled Drink.",
    howMade: "Cheesy baked pasta served piping hot straight from the oven.",
    bestWith: "Solo Cheese Lovers",
    variants: [{ label: "1 Person Deal", price: 350 }]
  },
  {
    id: "deal-4",
    name: "Deal -4 (Twister Roll Combo)",
    category: "deals1",
    categoryLabel: "1 Person Deals",
    image: "assets/food/shawarma-roll.jpg",
    description: "1 Twister Roll + 350ml Drink.",
    ingredients: "1Ã— Crispy Chicken Twister Roll, 1Ã— 350ml Chilled Drink.",
    howMade: "Crunchy fried chicken strips, lettuce, garlic sauce wrapped warm.",
    bestWith: "Quick Evening Snack",
    variants: [{ label: "1 Person Deal", price: 450 }]
  },
  {
    id: "deal-5",
    name: "Deal -5 (Small Pizza Combo)",
    category: "deals1",
    categoryLabel: "1 Person Deals",
    image: "assets/food/pizza-classic.jpg",
    description: "1 Small Classic Pizza + Dip Sauce + 350ml Drink.",
    ingredients: "1Ã— Small Classic Pizza (your choice of flavour), 1Ã— Dip Sauce, 1Ã— 350ml Drink.",
    howMade: "Fresh hand-tossed small pizza with creamy dip.",
    bestWith: "Solo Pizza Craving",
    allowCustomNote: true,
    notePlaceholder: "Specify Classic Pizza flavour (e.g. Malai Boti, Supreme, Achari)",
    variants: [{ label: "1 Person Deal", price: 550 }]
  },

  // ================= 2 PERSON DEALS =================
  {
    id: "deal-6",
    name: "Deal -6 (Shawarma Duo)",
    category: "deals2",
    categoryLabel: "2 Person Deals",
    image: "assets/food/shawarma-roll.jpg",
    description: "2 Large Shawarma + 350ml Drink.",
    ingredients: "2Ã— Large Chicken Shawarma Wraps, 1Ã— 350ml Drink.",
    howMade: "Loaded grilled chicken shawarmas wrapped with garlic tahini & pickles.",
    bestWith: "Friends Combo",
    variants: [{ label: "2 Person Deal", price: 350 }]
  },
  {
    id: "deal-7",
    name: "Deal -7 (2 Patty Burgers Combo)",
    category: "deals2",
    categoryLabel: "2 Person Deals",
    image: "assets/food/burger-deal.jpg",
    description: "2 Chicken Patty Burger + Regular Fries + 350ml Drink.",
    ingredients: "2Ã— Chicken Patty Burgers, 1Ã— Regular Fries, 1Ã— 350ml Drink.",
    howMade: "Two juicy patty burgers paired with golden fries.",
    bestWith: "Duo Meal",
    variants: [{ label: "2 Person Deal", price: 500 }]
  },
  {
    id: "deal-8",
    name: "Deal -8 (2 Zinger Burgers Combo)",
    category: "deals2",
    categoryLabel: "2 Person Deals",
    image: "assets/food/burger-deal.jpg",
    description: "2 Zinger Burger + Regular Fries + 350ml Drink.",
    ingredients: "2Ã— Crispy Zinger Burgers, 1Ã— Regular Fries, 1Ã— 350ml Drink.",
    howMade: "Double crunch zinger burgers freshly fried to order.",
    bestWith: "Most Popular Duo",
    badge: "Hot Deal",
    variants: [{ label: "2 Person Deal", price: 620 }]
  },
  {
    id: "deal-9",
    name: "Deal -9 (Full Pasta Combo)",
    category: "deals2",
    categoryLabel: "2 Person Deals",
    image: "assets/food/pasta-baked.jpg",
    description: "1 Full Flemming Pasta + 350ml Drink.",
    ingredients: "1Ã— Full Tray Oven-Baked Flemming Pasta, 1Ã— 350ml Drink.",
    howMade: "Generous full-size bubbling mozzarella pasta tray for two.",
    bestWith: "Sharing Pasta",
    variants: [{ label: "2 Person Deal", price: 620 }]
  },
  {
    id: "deal-10",
    name: "Deal -10 (Platter & Loaded Fries)",
    category: "deals2",
    categoryLabel: "2 Person Deals",
    image: "assets/food/platter-loaded-fries.jpg",
    description: "Shawarma Platter + Loaded Fries + 500ml Drink.",
    ingredients: "1Ã— Chicken Shawarma Platter with pita & sauces, 1Ã— Cheesy Loaded Fries, 1Ã— 500ml Drink.",
    howMade: "Char-grilled shawarma platter served with molten cheese loaded fries.",
    bestWith: "Hearty Sharing",
    badge: "Chef's Deal",
    variants: [{ label: "2 Person Deal", price: 720 }]
  },

  // ================= SPECIAL FAMILY DEALS =================
  {
    id: "deal-11",
    name: "Deal -11 (Pizza & Loaded Fries)",
    category: "family",
    categoryLabel: "Special Family Deals",
    image: "assets/food/platter-loaded-fries.jpg",
    description: "1 Medium Pizza + 1 Loaded Fries + 1 Ltr. Drink.",
    ingredients: "1Ã— Medium Pizza, 1Ã— Cheesy Loaded Fries, 1Ã— 1 Ltr Chilled Drink.",
    howMade: "Fresh medium pizza paired with saucy loaded fries.",
    bestWith: "Small Family / 3 Persons",
    allowCustomNote: true,
    notePlaceholder: "Preferred pizza flavour (optional)",
    variants: [{ label: "Family Deal", price: 1050 }]
  },
  {
    id: "deal-12",
    name: "Deal -12 (Pizza & Pasta Feast)",
    category: "family",
    categoryLabel: "Special Family Deals",
    image: "assets/food/pasta-baked.jpg",
    description: "1 Medium Pizza + 1 Flemming Pasta + 1 Ltr. Drink.",
    ingredients: "1Ã— Medium Pizza, 1Ã— Flemming Pasta, 1Ã— 1 Ltr Chilled Drink.",
    howMade: "Oven-fresh pizza and baked cheesy pasta combo.",
    bestWith: "3â€“4 Persons",
    allowCustomNote: true,
    notePlaceholder: "Preferred pizza flavour (optional)",
    variants: [{ label: "Family Deal", price: 1100 }]
  },
  {
    id: "deal-13",
    name: "Deal -13 (Large Pizza Pack)",
    category: "family",
    categoryLabel: "Special Family Deals",
    image: "assets/food/pizza-classic.jpg",
    description: "1 Large Pizza + Dip Sauce + 1 Ltr. Drink.",
    ingredients: "1Ã— Large Pizza, 1Ã— Dip Sauce, 1Ã— 1 Ltr Drink.",
    howMade: "Classic large sharing pizza with creamy dip.",
    bestWith: "3â€“4 Persons",
    allowCustomNote: true,
    notePlaceholder: "Preferred pizza flavour (optional)",
    variants: [{ label: "Family Deal", price: 1100 }]
  },
  {
    id: "deal-14",
    name: "Deal -14 (Dual Pizza Pack)",
    category: "family",
    categoryLabel: "Special Family Deals",
    image: "assets/food/pizza-malai-special.jpg",
    description: "1 Medium Pizza + 1 Small Pizza + Dip Sauce + 1 Ltr. Drink.",
    ingredients: "1Ã— Medium Pizza, 1Ã— Small Pizza, 1Ã— Dip Sauce, 1Ã— 1 Ltr Drink.",
    howMade: "Two freshly baked pizzas with different flavours if desired.",
    bestWith: "4 Persons",
    allowCustomNote: true,
    notePlaceholder: "Specify Medium & Small pizza flavours",
    variants: [{ label: "Family Deal", price: 1300 }]
  },
  {
    id: "deal-15",
    name: "Deal -15 (Zinger & Pizza Party)",
    category: "family",
    categoryLabel: "Special Family Deals",
    image: "assets/food/family-feast.jpg",
    description: "3 Zinger Burgers + 1 Medium Pizza + Dip Sauce + 1.5 Ltr. Drink.",
    ingredients: "3Ã— Zinger Burgers, 1Ã— Medium Pizza, 1Ã— Dip Sauce, 1Ã— 1.5 Ltr Drink.",
    howMade: "Crispy zingers + steaming medium pizza for group cravings.",
    bestWith: "4â€“5 Friends / Family",
    badge: "Group Hit",
    allowCustomNote: true,
    notePlaceholder: "Preferred pizza flavour (optional)",
    variants: [{ label: "Family Deal", price: 1620 }]
  },
  {
    id: "deal-16",
    name: "Deal -16 (Large + Medium Pizza)",
    category: "family",
    categoryLabel: "Special Family Deals",
    image: "assets/food/family-feast.jpg",
    description: "1 Large Pizza + 1 Medium Pizza + Dip Sauce + 1.5 Ltr. Drink.",
    ingredients: "1Ã— Large Pizza, 1Ã— Medium Pizza, 1Ã— Dip Sauce, 1Ã— 1.5 Ltr Drink.",
    howMade: "Dual-size pizza feast hot from the stone oven.",
    bestWith: "5â€“6 Persons",
    allowCustomNote: true,
    notePlaceholder: "Specify Large & Medium pizza flavours",
    variants: [{ label: "Family Deal", price: 1800 }]
  },
  {
    id: "deal-17",
    name: "Deal -17 (Double Large Pizza)",
    category: "family",
    categoryLabel: "Special Family Deals",
    image: "assets/food/pizza-4x1.jpg",
    description: "2 Large Pizzas + Dip Sauce + 1.5 Ltr. Drink.",
    ingredients: "2Ã— Large Pizzas, 1Ã— Dip Sauce, 1Ã— 1.5 Ltr Drink.",
    howMade: "Two big sharing pizzas baked fresh with double cheese.",
    bestWith: "6+ Persons",
    allowCustomNote: true,
    notePlaceholder: "Specify 2 Large pizza flavours",
    variants: [{ label: "Family Deal", price: 2100 }]
  },
  {
    id: "deal-18",
    name: "Deal -18 (Grand Combo Pack)",
    category: "family",
    categoryLabel: "Special Family Deals",
    image: "assets/food/family-feast.jpg",
    description: "1 Large Pizza + 1 Medium Pizza + Dip Sauce + 6pc Wings + Half Pasta + 2 Ltr. Drink.",
    ingredients: "1Ã— Large Pizza, 1Ã— Medium Pizza, Dip Sauce, 6pc Wings, Half Pasta, 2 Ltr Drink.",
    howMade: "Everything on the table: pizzas, crispy wings, and baked pasta!",
    bestWith: "Family Dinner (6â€“7 Persons)",
    badge: "Mega Value",
    allowCustomNote: true,
    notePlaceholder: "Preferred pizza flavours & wings type",
    variants: [{ label: "Family Deal", price: 2400 }]
  },
  {
    id: "deal-19",
    name: "Deal -19 (Royal Family Feast)",
    category: "family",
    categoryLabel: "Special Family Deals",
    image: "assets/food/family-feast.jpg",
    description: "2 Large Pizzas + Dip Sauce + 1 Full Flemming Pasta + 6pc Wings + 2 Ltr. Drink.",
    ingredients: "2Ã— Large Pizzas, Dip Sauce, 1Ã— Full Flemming Pasta, 6pc Wings, 2 Ltr Drink.",
    howMade: "Our biggest celebratory spread for families and parties.",
    bestWith: "Parties & Gatherings (8+ Persons)",
    badge: "Ultimate Feast",
    allowCustomNote: true,
    notePlaceholder: "Preferred pizza flavours & wings type",
    variants: [{ label: "Family Deal", price: 2800 }]
  }
];

const QUICK_ADD_IDS = ["wg-fried", "wg-bbq", "ps-flemming", "deal-1", "deal-2", "deal-6"];

