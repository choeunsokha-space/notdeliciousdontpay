export const initialMenuItems = [
  {
    id: 1,
    name: "TEA ANG",
    khmer: "ទាអាំងពិសេស",
    category: "Dinner",
    price: 30000,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Pork Rice",
    khmer: "បាយសាច់ជ្រូកអាំង ទឹកត្រីផ្អែម",
    category: "Breakfast",
    price: 10000,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Beef Noodle Soup",
    khmer: "គុយទាវសាច់គោពិសេស",
    category: "Breakfast",
    price: 12000,
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Chicken Fried Rice",
    khmer: "បាយឆាសាច់មាន់ស្រែ",
    category: "Lunch",
    price: 13000,
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Khmer Sour Soup",
    khmer: "សម្លម្ជូរគ្រឿងសាច់គោ",
    category: "Lunch",
    price: 15000,
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Steamed Fish",
    khmer: "ត្រីចំហុយក្រូចឆ្មា",
    category: "Dinner",
    price: 25000,
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    name: "Milk Coffee",
    khmer: "កាហ្វេទឹកដោះគោទឹកកក",
    category: "Drinks",
    price: 7000,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "Fresh Orange Juice",
    khmer: "ទឹកក្រូចច្របាច់ស្រស់",
    category: "Drinks",
    price: 8000,
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=700&q=80"
  }
];
const defaultIngredients = {
  1: ["សាច់ទា", "ខ្ទឹមស", "ទឹកឃ្មុំ", "គ្រឿងទេស"],
  2: ["សាច់ជ្រូក", "បាយស", "ត្រសក់", "ទឹកត្រីផ្អែម"],
  3: ["គុយទាវ", "សាច់គោ", "ឆ្អឹងស៊ុប", "ខ្ទឹមស", "ជី"],
  4: ["បាយ", "សាច់មាន់", "ស៊ុត", "ការ៉ុត", "ខ្ទឹមស"],
  5: ["សាច់គោ", "ម្ជូរ", "គល់ស្លឹកគ្រៃ", "រំដេង", "បន្លែ"],
  6: ["ត្រីស្រស់", "ក្រូចឆ្មា", "ខ្ទឹមស", "ជី", "ម្ទេស"],
  7: ["កាហ្វេ", "ទឹកដោះគោ", "ស្ករ", "ទឹកកក"],
  8: ["ក្រូចស្រស់", "ទឹកកក", "ស្ករ (តាមចំណូលចិត្ត)"]
};
initialMenuItems.forEach(item => {
  item.ingredients = defaultIngredients[item.id] || [];
});
export const translations = {
  en: {
    tagline: "Consume with confidence",
    nav_home: "Home",
    nav_menu: "Menu",
    nav_about: "About Us",
    nav_contact: "Contact",
    nav_login: "ចូលគណនី / បង្កើតគណនី",
    hero_tag: "Delicious taste• Warm Atmosphere Good• service",
    hero_title: "Not delicious Don't pay Restaurant",
    hero_desc: "We will serve delicious food, refreshing drinks, and provide excellent service to you all — if it’s not delicious, you don’t have to pay!",
    btn_explore: "Explore Menu",
    btn_order: "Order Now",
    open_now: "Open Now",
    our_menu: "Our Menu",
    featured_dishes: "Featured Dishes",
    featured_desc: "Our recommended delicious selections",
    add_to_cart: "Add to Cart",
    search_placeholder: "Search menu...",
    view_detail: "View Details",
    no_food: "No food items found.",
    categories: { All: "All", Breakfast: "Breakfast", Lunch: "Lunch", Dinner: "Dinner", Drinks: "Drinks" },
    hour_a: "Breakfast",
    hour_b: "Lunch",
    hour_c: "Dinner",
    hour_d: "Drinks",
    cap_q: "Our Story",
    cap_w: "Good Food Starts with Heart",
    cap_e: "At",
    cap_r: "Not Delicious Don't Pay",
    cap_t: ",we believe that food is more than just satisfying a craving—it is a way to create meaningful moments with family and friends. Furthermore, we guarantee that you will be 100% satisfied with the taste of our food.",
    con: "Contact us"
  },
  km: {
    tagline: "ទទួលទានដោយទំនុកចិត្ត",
    nav_home: "ទំព័រដើម",
    nav_menu: "ម៉ឺនុយអាហារ",
    nav_about: "អំពីយើង",
    nav_contact: "ទំនាក់ទំនង",
    nav_login: "ចូលគណនី / បង្កើតគណនី",
    hero_tag: "រសជាតិឆ្ងាញ់• បរិយាកាសកក់ក្តៅ•​ សេវាកម្មល្អ",
    hero_title: "ភោជនីយដ្ឋាន មិនឆ្ងាញ់មិនយកលុយ",
    hero_desc: "ពួកយើងនិងបម្រើអាហារឆ្ងាញ់ៗ និងភេសជ្ជៈស្រស់ៗនិងសេវាកម្មល្អសម្រាប់អ្នកទាំងអស់គ្នា — មិនឆ្ងាញ់មិនយកលុយ",
    btn_explore: "មើលម៉ឺនុយ",
    btn_order: "កុម្ម៉ង់ឥឡូវនេះ",
    open_now: "បើកដំណើរការ",
    our_menu: "ម៉ឺនុយរបស់យើង",
    featured_dishes: "មុខម្ហូបពិសេសប្រចាំហាង",
    featured_desc: "ជម្រើសមុខម្ហូបដ៏ឈ្ងុយឆ្ងាញ់ដែលយើងសូមណែនាំ",
    add_to_cart: "ដាក់ចូលកន្ត្រក",
    search_placeholder: "ស្វែងរកមុខម្ហូប...",
    view_detail: "មើលព័ត៌មានលម្អិត",
    no_food: "មិនមានមុខម្ហូបទេ។",
    categories: { All: "ទាំងអស់", Breakfast: "អាហារពេលព្រឹក", Lunch: "អាហារថ្ងៃត្រង់", Dinner: "អាហារពេលល្ងាច", Drinks: "ភេសជ្ជៈ" },
    hour_a: "អាហារពេលព្រឹក",
    hour_b: "អាហារពេលថ្ងៃ",
    hour_c: "អាហារពេលល្ងាច",
    hour_d: "ភេសជ្ជៈ",
    cap_q: "រឿងរ៉ាវរបស់យើង",
    cap_w: "អាហារដ៏ល្អ ចាប់ផ្តើមចេញពីបេះដូង",
    cap_e: "នៅ",
    cap_r: "ភោជនីយដ្ឋាន មិនឆ្ងាញ់ មិនបាច់បង់លុយ",
    cap_t: "យើងជឿជាក់ថា អាហារមិនមែនគ្រាន់តែជាការបំពេញចំណង់ចង់ញ៉ាំប៉ុណ្ណោះទេ ប៉ុន្តែវាគឺជាមធ្យោបាយមួយដើម្បីបង្កើតពេលវេលាដ៏មានអត្ថន័យជាមួយក្រុមគ្រួសារ និងមិត្តភក្តិ។ លើសពីនេះទៅទៀត យើងធានាថាអ្នកនឹងពេញចិត្ត ១០០% ទៅលើរសជាតិអាហាររបស់យើង។",
    con: "ទំនាក់ទំនង ពួកយេីង"
  }
};
