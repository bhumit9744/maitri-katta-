// Official Maitri Katta Final Menu Dataset
// Parsed directly from: Final New Menu for Designing & Printing_13th Nov 26 (2).xlsx

export const MENU_SECTION_GROUPS = [
  'START & LIGHT BITES',
  'STARTERS & TANDOOR',
  'CHINESE & ORIENTAL',
  'INDIAN & COASTAL CURRIES',
  'BIRYANI, BREADS & RICE',
  'BEVERAGES & FINALES',
];

export const MENU_SECTIONS = [
  {
    "id": "soups",
    "number": "01",
    "title": "Soups",
    "group": "START & LIGHT BITES",
    "tagline": "Steaming broths and comforting bowls crafted fresh to order.",
    "homeCategory": "starters",
    "count": 19
  },
  {
    "id": "salads-raitas",
    "number": "02",
    "title": "Salads & Raitas",
    "group": "START & LIGHT BITES",
    "tagline": "Crisp garden greens and cooling yoghurt accompaniments.",
    "homeCategory": "starters",
    "count": 10
  },
  {
    "id": "papad",
    "number": "03",
    "title": "Papad & Crispites",
    "group": "START & LIGHT BITES",
    "tagline": "Roasted papads, masala crunch and rumali khakhra.",
    "homeCategory": "starters",
    "count": 7
  },
  {
    "id": "veg-starters",
    "number": "04",
    "title": "Veg Starters",
    "group": "STARTERS & TANDOOR",
    "tagline": "Golden tikkis, cheese melts and crisp vegetarian bites.",
    "homeCategory": "starters",
    "count": 19
  },
  {
    "id": "non-veg-starters",
    "number": "05",
    "title": "Non-Veg Starters",
    "group": "STARTERS & TANDOOR",
    "tagline": "Signature ghee roasts, Koliwada crispies and coastal starters.",
    "homeCategory": "starters",
    "count": 7
  },
  {
    "id": "eggs-starters",
    "number": "06",
    "title": "Egg Specialities",
    "group": "STARTERS & TANDOOR",
    "tagline": "Classic omelettes, spicy egg roast and tandoori styles.",
    "homeCategory": "starters",
    "count": 12
  },
  {
    "id": "fish-starters",
    "number": "07",
    "title": "Seafood & Fish Starters",
    "group": "STARTERS & TANDOOR",
    "tagline": "Fresh catch marinated in coastal spices, seared on tawa or tandoor.",
    "homeCategory": "starters",
    "count": 16
  },
  {
    "id": "tandoor-starters",
    "number": "08",
    "title": "Tandoor Ki Aag Se",
    "group": "STARTERS & TANDOOR",
    "tagline": "Skewered kebabs, tikkas and grand platters over glowing charcoal.",
    "note": "Today's Special Cuts: Chicken Kulfi, Jarlee, Doubling, Sonali, Rozali, Kalmi, Shole",
    "homeCategory": "tandoor",
    "count": 25
  },
  {
    "id": "chinese-starters",
    "number": "09",
    "title": "Chinese Starters",
    "group": "CHINESE & ORIENTAL",
    "tagline": "High-flame Indo-Chinese wok tosses, satays and signature sauces.",
    "homeCategory": "chinese",
    "count": 47
  },
  {
    "id": "rolls-momos",
    "number": "10",
    "title": "Rolls & Momos",
    "group": "CHINESE & ORIENTAL",
    "tagline": "Kathi rolls, crisp spring rolls and steamed pan-fried dumplings.",
    "homeCategory": "chinese",
    "count": 17
  },
  {
    "id": "chinese-main",
    "number": "11",
    "title": "Chinese Rice & Noodles",
    "group": "CHINESE & ORIENTAL",
    "tagline": "Fragrant fried rice, Hakka noodles, Thai curry and Korean bowls.",
    "homeCategory": "chinese",
    "count": 26
  },
  {
    "id": "agri-malvani",
    "number": "12",
    "title": "Agri & Malvani Cuisine",
    "group": "INDIAN & COASTAL CURRIES",
    "tagline": "Stone-ground coconut spice gravies, slow handis and house Lapetas.",
    "homeCategory": "agri",
    "count": 28
  },
  {
    "id": "indian-veg",
    "number": "13",
    "title": "Indian Veg Main Course",
    "group": "INDIAN & COASTAL CURRIES",
    "tagline": "Velvety paneer gravies, homestyle dals and Maharashtrian classics.",
    "homeCategory": "main-course",
    "count": 41
  },
  {
    "id": "indian-non-veg",
    "number": "14",
    "title": "Indian Non-Veg Main Course",
    "group": "INDIAN & COASTAL CURRIES",
    "tagline": "Slow-cooked chicken & Maitri special mutton gravies.",
    "homeCategory": "main-course",
    "count": 40
  },
  {
    "id": "biryani",
    "number": "15",
    "title": "Biryani Ka Khazana",
    "group": "BIRYANI, BREADS & RICE",
    "tagline": "Aromatic saffron dum biryanis, matka pots and Malwani layers.",
    "homeCategory": "biryani",
    "count": 25
  },
  {
    "id": "breads-rice",
    "number": "16",
    "title": "Indian Breads & Rice",
    "group": "BIRYANI, BREADS & RICE",
    "tagline": "Hand-patted bhakris, rice ghavans, tandoori naans and khichdis.",
    "homeCategory": "breads-rice",
    "count": 17
  },
  {
    "id": "soft-beverages",
    "number": "17",
    "title": "Soft Beverages",
    "group": "BEVERAGES & FINALES",
    "tagline": "Fresh lime coolers, traditional buttermilk, lassi and chilled pours.",
    "homeCategory": "mocktails",
    "count": 18
  },
  {
    "id": "mocktails",
    "number": "18",
    "title": "Signature Mocktails",
    "group": "BEVERAGES & FINALES",
    "tagline": "Crafted citrus blends, mojitos and house specials.",
    "homeCategory": "mocktails",
    "count": 14
  },
  {
    "id": "desserts",
    "number": "19",
    "title": "Desserts & Shakes",
    "group": "BEVERAGES & FINALES",
    "tagline": "Sizzling walnut brownies, earthen matka kulfi and thick shakes.",
    "homeCategory": "desserts",
    "count": 18
  }
];

export const MENU_CATEGORIES = [
  {
    "id": "all",
    "label": "Full Menu",
    "icon": "Sparkles"
  },
  {
    "id": "agri",
    "label": "Agri Specials",
    "icon": "Flame"
  },
  {
    "id": "tandoor",
    "label": "Tandoor Ki Aag Se",
    "icon": "UtensilsCrossed"
  },
  {
    "id": "biryani",
    "label": "Biryani & Kepsa",
    "icon": "Soup"
  },
  {
    "id": "starters",
    "label": "Starters & Crispies",
    "icon": "Drumstick"
  },
  {
    "id": "chinese",
    "label": "Chinese Wok",
    "icon": "CookingPot"
  },
  {
    "id": "main-course",
    "label": "Curries & Gravies",
    "icon": "ChefHat"
  },
  {
    "id": "breads-rice",
    "label": "Breads & Rice",
    "icon": "Wheat"
  },
  {
    "id": "mocktails",
    "label": "Mocktails & Drinks",
    "icon": "GlassWater"
  },
  {
    "id": "desserts",
    "label": "Desserts & Shakes",
    "icon": "IceCream"
  }
];

export const MENU_ITEMS = [
  {
    "id": "clear-soup",
    "name": "Clear Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 150,
    "priceDisplay": "₹150 / ₹160",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 150
      },
      {
        "label": "Non-Veg",
        "price": 160
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "manchow-soup",
    "name": "Manchow Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 170,
    "priceDisplay": "₹170 / ₹190",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 170
      },
      {
        "label": "Non-Veg",
        "price": 190
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "hot-sour-soup",
    "name": "Hot & Sour Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 170,
    "priceDisplay": "₹170 / ₹200",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 170
      },
      {
        "label": "Non-Veg",
        "price": 200
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "mushroom-soup",
    "name": "Mushroom Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 170,
    "priceDisplay": "₹170 / ₹200",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 170
      },
      {
        "label": "Non-Veg",
        "price": 200
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "swee-corn-soup",
    "name": "Swee Corn Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 170,
    "priceDisplay": "₹170 / ₹200",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 170
      },
      {
        "label": "Non-Veg",
        "price": 200
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "lemon-coriander-soup",
    "name": "Lemon Coriander Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 180,
    "priceDisplay": "₹180 / ₹200",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 180
      },
      {
        "label": "Non-Veg",
        "price": 200
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "cream-of-mushroom-soup",
    "name": "Cream of Mushroom Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 180,
    "priceDisplay": "₹180 / ₹200",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 180
      },
      {
        "label": "Non-Veg",
        "price": 200
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "cream-of-sweet-corn-soup",
    "name": "Cream of Sweet Corn Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 180,
    "priceDisplay": "₹180 / ₹200",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 180
      },
      {
        "label": "Non-Veg",
        "price": 200
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "thupka-soup",
    "name": "Thupka Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 200,
    "priceDisplay": "₹200 / ₹230",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 200
      },
      {
        "label": "Non-Veg",
        "price": 230
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "tom-yom-soup",
    "name": "Tom Yom Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 200,
    "priceDisplay": "₹200 / ₹230",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 200
      },
      {
        "label": "Non-Veg",
        "price": 230
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "palak-soup",
    "name": "Palak Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 180,
    "priceDisplay": "₹180",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "talumein-soup",
    "name": "Talumein Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 180,
    "priceDisplay": "₹180 / ₹220",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 180
      },
      {
        "label": "Non-Veg",
        "price": 220
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "beijing-tong",
    "name": "Beijing Tong",
    "sectionId": "soups",
    "category": "starters",
    "price": 180,
    "priceDisplay": "₹180 / ₹200",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 180
      },
      {
        "label": "Non-Veg",
        "price": 200
      }
    ],
    "servingNote": "VEG / NON-VEG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "tomato-soup",
    "name": "Tomato Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 180,
    "priceDisplay": "₹180",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "cream-of-chicken-soup",
    "name": "Cream of Chicken Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 210,
    "priceDisplay": "₹210",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "lung-fung-soup",
    "name": "Lung Fung Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 210,
    "priceDisplay": "₹210",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "mutton-paya-soup",
    "name": "Mutton Paya Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 330,
    "priceDisplay": "₹330",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "crab-meat-soup",
    "name": "Crab Meat Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 220,
    "priceDisplay": "₹220",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "sea-food-soup",
    "name": "Sea Food Soup",
    "sectionId": "soups",
    "category": "starters",
    "price": 280,
    "priceDisplay": "₹280",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "green-salad",
    "name": "Green Salad",
    "sectionId": "salads-raitas",
    "category": "starters",
    "price": 110,
    "priceDisplay": "₹110",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "boiled-chana-salad",
    "name": "Boiled Chana Salad",
    "sectionId": "salads-raitas",
    "category": "starters",
    "price": 195,
    "priceDisplay": "₹195",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "boiled-corn-salad",
    "name": "Boiled Corn Salad",
    "sectionId": "salads-raitas",
    "category": "starters",
    "price": 195,
    "priceDisplay": "₹195",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "dahi-kachumber",
    "name": "Dahi Kachumber",
    "sectionId": "salads-raitas",
    "category": "starters",
    "price": 80,
    "priceDisplay": "₹80",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "tandoori-kachumber",
    "name": "Tandoori Kachumber",
    "sectionId": "salads-raitas",
    "category": "starters",
    "price": 100,
    "priceDisplay": "₹100",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "sprouted-salad",
    "name": "Sprouted Salad",
    "sectionId": "salads-raitas",
    "category": "starters",
    "price": 200,
    "priceDisplay": "₹200",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-russian-salad",
    "name": "Veg Russian Salad",
    "sectionId": "salads-raitas",
    "category": "starters",
    "price": 230,
    "priceDisplay": "₹230",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "chicken-russian-salad",
    "name": "Chicken Russian Salad",
    "sectionId": "salads-raitas",
    "category": "starters",
    "price": 280,
    "priceDisplay": "₹280",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "boondi-raita",
    "name": "Boondi Raita",
    "sectionId": "salads-raitas",
    "category": "starters",
    "price": 100,
    "priceDisplay": "₹100",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "pineapple-raita",
    "name": "Pineapple Raita",
    "sectionId": "salads-raitas",
    "category": "starters",
    "price": 150,
    "priceDisplay": "₹150",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "roasted-papad",
    "name": "Roasted Papad",
    "sectionId": "papad",
    "category": "starters",
    "price": 25,
    "priceDisplay": "₹25",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "fry-papad",
    "name": "Fry Papad",
    "sectionId": "papad",
    "category": "starters",
    "price": 30,
    "priceDisplay": "₹30",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "masala-papad",
    "name": "Masala Papad",
    "sectionId": "papad",
    "category": "starters",
    "price": 70,
    "priceDisplay": "₹70",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "cheese-masala-papad",
    "name": "Cheese Masala Papad",
    "sectionId": "papad",
    "category": "starters",
    "price": 90,
    "priceDisplay": "₹90",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "butter-rumali-kadak",
    "name": "Butter Rumali Kadak",
    "sectionId": "papad",
    "category": "starters",
    "price": 200,
    "priceDisplay": "₹200",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "butter-rumali-masala",
    "name": "Butter Rumali Masala",
    "sectionId": "papad",
    "category": "starters",
    "price": 240,
    "priceDisplay": "₹240",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "butter-rumali-cheese",
    "name": "Butter Rumali Cheese",
    "sectionId": "papad",
    "category": "starters",
    "price": 280,
    "priceDisplay": "₹280",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-hara-bhara-kabab",
    "name": "Veg Hara Bhara Kabab",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 330,
    "priceDisplay": "₹330",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-russian-tikki",
    "name": "Veg Russian Tikki",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "spinach-paneer-thai-roll",
    "name": "Spinach Paneer Thai Roll",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 399,
    "priceDisplay": "₹399",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "beetroot-tikki",
    "name": "Beetroot Tikki",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "spinach-delight",
    "name": "Spinach Delight",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 399,
    "priceDisplay": "₹399",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "cheese-tukdi",
    "name": "Cheese Tukdi",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 399,
    "priceDisplay": "₹399",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "cheese-chaska",
    "name": "Cheese Chaska",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 399,
    "priceDisplay": "₹399",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "cheese-corn-ball",
    "name": "Cheese Corn Ball",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "cheese-pakoda",
    "name": "Cheese Pakoda",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 250,
    "priceDisplay": "₹250",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "cheese-cherry-pineapple",
    "name": "Cheese Cherry Pineapple",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 220,
    "priceDisplay": "₹220",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "cheese-cube",
    "name": "Cheese Cube",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 100,
    "priceDisplay": "₹100",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-pakoda",
    "name": "Paneer Pakoda",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 299,
    "priceDisplay": "₹299",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "chana-garlic-koliwada",
    "name": "Chana Garlic/ Koliwada",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 200,
    "priceDisplay": "₹200 / ₹240",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Garlic",
        "price": 200
      },
      {
        "label": "Koliwada",
        "price": 240
      }
    ],
    "servingNote": "GARLIC / KOLIWADA"
  },
  {
    "id": "garlic-fry",
    "name": "Garlic Fry",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 180,
    "priceDisplay": "₹180",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "kaju-butter-fry",
    "name": "Kaju Butter Fry",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": true,
    "servingNote": "25 PCS"
  },
  {
    "id": "finger-chips",
    "name": "Finger Chips",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 180,
    "priceDisplay": "₹180",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "peri-peri-finger-chips",
    "name": "Peri Peri Finger Chips",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 195,
    "priceDisplay": "₹195",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "cheese-finger-chips",
    "name": "Cheese Finger Chips",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 220,
    "priceDisplay": "₹220",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-ghee-roast",
    "name": "Paneer Ghee Roast",
    "sectionId": "veg-starters",
    "category": "starters",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "chicken-lovestar",
    "name": "Chicken Lovestar",
    "sectionId": "non-veg-starters",
    "category": "starters",
    "price": 399,
    "priceDisplay": "₹399",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/real/dish-chicken-skewers-masala.webp"
  },
  {
    "id": "chicken-koliwada",
    "name": "Chicken Koliwada",
    "sectionId": "non-veg-starters",
    "category": "starters",
    "price": 330,
    "priceDisplay": "₹330",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-finger-mint-sauce",
    "name": "Chicken Finger Mint Sauce",
    "sectionId": "non-veg-starters",
    "category": "starters",
    "price": 399,
    "priceDisplay": "₹399",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "crab-ghee-roast",
    "name": "Crab Ghee Roast",
    "sectionId": "non-veg-starters",
    "category": "starters",
    "price": 790,
    "priceDisplay": "₹790",
    "isAps": false,
    "isVeg": false,
    "servingNote": "APS / MARKET"
  },
  {
    "id": "chicken-ghee-roast",
    "name": "Chicken Ghee Roast",
    "sectionId": "non-veg-starters",
    "category": "starters",
    "price": 480,
    "priceDisplay": "₹480",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "mutton-ghee-roast",
    "name": "Mutton Ghee Roast",
    "sectionId": "non-veg-starters",
    "category": "starters",
    "price": 780,
    "priceDisplay": "₹780",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "prawns-ghee-roast",
    "name": "Prawns Ghee Roast",
    "sectionId": "non-veg-starters",
    "category": "starters",
    "price": 750,
    "priceDisplay": "₹750",
    "isAps": false,
    "isVeg": false,
    "servingNote": "10 PCS",
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "egg-boiled",
    "name": "Egg Boiled",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 60,
    "priceDisplay": "₹60",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "egg-pakoda",
    "name": "Egg Pakoda",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 160,
    "priceDisplay": "₹160",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "boiled-egg-fry",
    "name": "Boiled Egg Fry",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 70,
    "priceDisplay": "₹70",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "egg-half-fry",
    "name": "Egg Half Fry",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 100,
    "priceDisplay": "₹100",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "egg-tawa-fry",
    "name": "Egg Tawa Fry",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 70,
    "priceDisplay": "₹70",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "egg-omlet",
    "name": "Egg Omlet",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 120,
    "priceDisplay": "₹120",
    "isAps": false,
    "isVeg": false,
    "servingNote": "3 EGGS"
  },
  {
    "id": "egg-cheese-omlet",
    "name": "Egg Cheese Omlet",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 130,
    "priceDisplay": "₹130",
    "isAps": false,
    "isVeg": false,
    "servingNote": "3 EGGS"
  },
  {
    "id": "egg-double-omlet",
    "name": "Egg Double Omlet",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 140,
    "priceDisplay": "₹140",
    "isAps": false,
    "isVeg": false,
    "servingNote": "4 EGGS"
  },
  {
    "id": "egg-bhurj",
    "name": "Egg Bhurj",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 140,
    "priceDisplay": "₹140",
    "isAps": false,
    "isVeg": false,
    "servingNote": "3 EGGS"
  },
  {
    "id": "egg-tandoori",
    "name": "Egg Tandoori",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 299,
    "priceDisplay": "₹299",
    "isAps": false,
    "isVeg": false,
    "servingNote": "6 EGGS"
  },
  {
    "id": "egg-65",
    "name": "Egg 65",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 250,
    "priceDisplay": "₹250",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "egg-sonali-kabab",
    "name": "Egg Sonali Kabab",
    "sectionId": "eggs-starters",
    "category": "starters",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "rawas-kurkure",
    "name": "Rawas Kurkure",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": false,
    "servingNote": "APS"
  },
  {
    "id": "prawns-koliwada",
    "name": "Prawns Koliwada",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 700,
    "priceDisplay": "₹700",
    "isAps": false,
    "isVeg": false,
    "servingNote": "APS",
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "surmai-tawa-fry",
    "name": "Surmai Tawa Fry",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE",
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "pomfret-tawa-fry",
    "name": "Pomfret Tawa Fry",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "bombil-tawa-fry",
    "name": "Bombil Tawa Fry",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "prawns-tawa-fry",
    "name": "Prawns Tawa Fry",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE",
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "rawas-tawa-fry",
    "name": "Rawas Tawa Fry",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "jitada-tawa-fry",
    "name": "Jitada Tawa Fry",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "crab-tandoori",
    "name": "Crab Tandoori",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "pomfret-tandoori",
    "name": "Pomfret Tandoori",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "baby-surmai-tandoori",
    "name": "Baby Surmai Tandoori",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE",
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "basa-tikka",
    "name": "Basa Tikka",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "rawas-tikka",
    "name": "Rawas Tikka",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "prawns-golden-tandoori",
    "name": "Prawns Golden Tandoori",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE",
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "jitada-tandoori",
    "name": "Jitada Tandoori",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "fish-platter",
    "name": "Fish Platter",
    "sectionId": "fish-starters",
    "category": "starters",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "veg-crispy",
    "name": "Veg Crispy",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 295,
    "priceDisplay": "₹295",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-manchurian-dry-gravy",
    "name": "Veg Manchurian Dry/Gravy",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 250,
    "priceDisplay": "₹250 / ₹270",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Dry",
        "price": 250
      },
      {
        "label": "Gravy",
        "price": 270
      }
    ],
    "servingNote": "DRY / GRAVY"
  },
  {
    "id": "veg-hot-pan",
    "name": "Veg Hot Pan",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 330,
    "priceDisplay": "₹330",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "honey-chilli-sesame-potato",
    "name": "Honey Chilli Sesame Potato",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 270,
    "priceDisplay": "₹270",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "corn-chilly-crispy-65",
    "name": "Corn Chilly / Crispy / 65",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 260,
    "priceDisplay": "₹260 / ₹280 / ₹260",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Chilly",
        "price": 260
      },
      {
        "label": "Crispy",
        "price": 280
      },
      {
        "label": "65",
        "price": 260
      }
    ],
    "servingNote": "CHILLY / CRISPY / 65"
  },
  {
    "id": "soya-chilly-65",
    "name": "Soya Chilly/65",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 250,
    "priceDisplay": "₹250 / ₹260",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Chilly",
        "price": 250
      },
      {
        "label": "65",
        "price": 260
      }
    ],
    "servingNote": "CHILLY / 65"
  },
  {
    "id": "paneer-chilly-dry-gravy",
    "name": "Paneer Chilly Dry/Gravy",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 350,
    "priceDisplay": "₹350 / ₹370",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Dry",
        "price": 350
      },
      {
        "label": "Gravy",
        "price": 370
      }
    ],
    "servingNote": "DRY / GRAVY"
  },
  {
    "id": "paneer-crispy",
    "name": "Paneer Crispy",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 380,
    "priceDisplay": "₹380",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-hot-garlic",
    "name": "Paneer Hot Garlic",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-65",
    "name": "Paneer 65",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 330,
    "priceDisplay": "₹330",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-hot-pan",
    "name": "Paneer Hot Pan",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 380,
    "priceDisplay": "₹380",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-satay",
    "name": "Paneer Satay",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 370,
    "priceDisplay": "₹370",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-peprica",
    "name": "Paneer Peprica",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 370,
    "priceDisplay": "₹370",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-oyester-chilly-besil",
    "name": "Paneer Oyester Chilly Besil",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 370,
    "priceDisplay": "₹370",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-salt-n-pepper",
    "name": "Paneer Salt N Pepper",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-mushroom-chilly",
    "name": "Paneer Mushroom Chilly",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 330,
    "priceDisplay": "₹330",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "general-tso-s-paneer",
    "name": "General Tso's Paneer",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 380,
    "priceDisplay": "₹380",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-mushroom-hot-pan",
    "name": "Paneer Mushroom Hot Pan",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 380,
    "priceDisplay": "₹380",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-in-choice-of-souces",
    "name": "Paneer In Choice Of Souces",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": true,
    "description": "Black Bean/Black Pepper/Hunan/Coriander/Teriyaki/Housing/oyester/8 to9"
  },
  {
    "id": "paneer-ginger-souce",
    "name": "Paneer Ginger Souce",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "chinatown-orange-paneer",
    "name": "Chinatown Orange Paneer",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-pataya-red-green",
    "name": "Paneer Pataya (Red/ Green)",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "kung-pao-paneer",
    "name": "Kung Pao Paneer",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 400,
    "priceDisplay": "₹400",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "mushroom-chilly-dry-gravy",
    "name": "Mushroom Chilly Dry/gravy",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 330,
    "priceDisplay": "₹330 / ₹350",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Dry",
        "price": 330
      },
      {
        "label": "Gravy",
        "price": 350
      }
    ],
    "servingNote": "DRY / GRAVY"
  },
  {
    "id": "mushroom-cheese-stuff-schezwan",
    "name": "Mushroom Cheese Stuff Schezwan",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 380,
    "priceDisplay": "₹380",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "chicken-lollipop-dry-schezwan",
    "name": "Chicken Lollipop Dry/Schezwan",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 340,
    "priceDisplay": "₹340 / ₹370",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Dry",
        "price": 340
      },
      {
        "label": "Schezwan",
        "price": 370
      }
    ],
    "servingNote": "DRY / SCHEZWAN",
    "image": "/assets/Indulge_in_the_crispy,_tender_.webp"
  },
  {
    "id": "chicken-oriental-wings",
    "name": "Chicken Oriental Wings",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-chilly-dry-gravy",
    "name": "Chicken Chilly Dry/gravy",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 340,
    "priceDisplay": "₹340 / ₹360",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Dry",
        "price": 340
      },
      {
        "label": "Gravy",
        "price": 360
      }
    ],
    "servingNote": "DRY / GRAVY"
  },
  {
    "id": "chicken-crispy",
    "name": "Chicken Crispy",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-manchurian-dry-gravy",
    "name": "Chicken Manchurian Dry/ gravy",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 320,
    "priceDisplay": "₹320 / ₹340",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 320
      },
      {
        "label": "Full",
        "price": 340
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "chicken-hot-garlic",
    "name": "Chicken Hot Garlic",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 380,
    "priceDisplay": "₹380",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-satay",
    "name": "Chicken Satay",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 370,
    "priceDisplay": "₹370",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-hot-pan",
    "name": "Chicken Hot Pan",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-peprica",
    "name": "Chicken Peprica",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "oyester-chilly-besil-chicken",
    "name": "Oyester Chilly Besil Chicken",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "general-tso-s-chicken",
    "name": "General Tso's Chicken",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-pataya-red-green",
    "name": "Chicken Pataya Red/ Green",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chinatown-orange-chicken",
    "name": "Chinatown Orange Chicken",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-chilli-garlic-souce",
    "name": "Chicken Chilli Garlic Souce",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "kung-pao-chicken",
    "name": "Kung Pao Chicken",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-salt-n-pepper",
    "name": "Chicken Salt N' Pepper",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-in-choice-of-souces",
    "name": "Chicken In Choice Of Souces",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 399,
    "priceDisplay": "₹399",
    "isAps": false,
    "isVeg": false,
    "description": "Black Bean/ Black Pepar/ Hunan/Coriander/teriyaki/oyester/housing/8 to 9 souce"
  },
  {
    "id": "egg-chilly-65",
    "name": "Egg Chilly / 65",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 250,
    "priceDisplay": "₹250",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "bassa-chilly-fish-finger",
    "name": "Bassa Chilly / Fish Finger",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "prawns-chilly-65",
    "name": "Prawns Chilly / 65",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 700,
    "priceDisplay": "₹700",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "prawns-in-choice-of-souce",
    "name": "Prawns In Choice Of Souce",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 700,
    "priceDisplay": "₹700",
    "isAps": false,
    "isVeg": false,
    "servingNote": "12 PCS",
    "description": "Hot/garlic/Black Bean/ Coriander/ Hunan/Teriyaki",
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "crab-chilly",
    "name": "Crab Chilly",
    "sectionId": "chinese-starters",
    "category": "chinese",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "kathe-roll",
    "name": "Kathe Roll",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 300,
    "priceDisplay": "₹300 / ₹330 / ₹310",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 300
      },
      {
        "label": "Paneer",
        "price": 330
      },
      {
        "label": "Chicken",
        "price": 310
      }
    ],
    "servingNote": "VEG / PANEER / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "rasila-roll",
    "name": "Rasila Roll",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 280,
    "priceDisplay": "₹280 / ₹330",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 280
      },
      {
        "label": "Chicken",
        "price": 330
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "rimzim-roll",
    "name": "Rimzim Roll",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 260,
    "priceDisplay": "₹260 / ₹310",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 260
      },
      {
        "label": "Chicken",
        "price": 310
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "spring-roll",
    "name": "Spring Roll",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 230,
    "priceDisplay": "₹230 / ₹260 / ₹310",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 230
      },
      {
        "label": "Mushroom",
        "price": 260
      },
      {
        "label": "Chicken",
        "price": 310
      }
    ],
    "servingNote": "VEG / MUSHROOM / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "schezwan-roll",
    "name": "Schezwan Roll",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 230,
    "priceDisplay": "₹230 / ₹325 / ₹230",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 230
      },
      {
        "label": "Chicken",
        "price": 325
      },
      {
        "label": "Egg",
        "price": 230
      }
    ],
    "servingNote": "VEG / CHICKEN / EGG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "tikka-roll",
    "name": "Tikka Roll",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 280,
    "priceDisplay": "₹280 / ₹310",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Paneer",
        "price": 280
      },
      {
        "label": "Chicken",
        "price": 310
      }
    ],
    "servingNote": "PANEER / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "paneer-roll",
    "name": "Paneer Roll",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 270,
    "priceDisplay": "₹270 / ₹290",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Paneer",
        "price": 270
      },
      {
        "label": "Mushroom",
        "price": 290
      }
    ],
    "servingNote": "PANEER / MUSHROOM",
    "hasVegOption": true,
    "hasNonVegOption": false
  },
  {
    "id": "cheese-roll",
    "name": "Cheese Roll",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 295,
    "priceDisplay": "₹295 / ₹330 / ₹250",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Paneer",
        "price": 295
      },
      {
        "label": "Chicken",
        "price": 330
      },
      {
        "label": "Egg",
        "price": 250
      }
    ],
    "servingNote": "PANEER / CHICKEN / EGG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "dragon-roll",
    "name": "Dragon Roll",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 330,
    "priceDisplay": "₹330 / ₹350",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Paneer",
        "price": 330
      },
      {
        "label": "Chicken",
        "price": 350
      }
    ],
    "servingNote": "PANEER / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true,
    "image": "/assets/dragon-chicken.webp"
  },
  {
    "id": "kashmiri-roll",
    "name": "Kashmiri Roll",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 310,
    "priceDisplay": "₹310",
    "isAps": false,
    "isVeg": false,
    "hasVegOption": false,
    "hasNonVegOption": true
  },
  {
    "id": "egg-roll",
    "name": "Egg Roll",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 220,
    "priceDisplay": "₹220",
    "isAps": false,
    "isVeg": false,
    "hasVegOption": false,
    "hasNonVegOption": true
  },
  {
    "id": "veg-momo",
    "name": "Veg Momo",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 160,
    "priceDisplay": "₹160",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-pan-fry-momo",
    "name": "Veg Pan Fry Momo",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 170,
    "priceDisplay": "₹170",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-cheese-momo",
    "name": "Paneer Cheese Momo",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 180,
    "priceDisplay": "₹180",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "chicken-momo",
    "name": "Chicken Momo",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 189,
    "priceDisplay": "₹189",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-pan-fry-momo",
    "name": "Chicken Pan Fry Momo",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 199,
    "priceDisplay": "₹199",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "prawns-dumpling",
    "name": "Prawns Dumpling",
    "sectionId": "rolls-momos",
    "category": "chinese",
    "price": 290,
    "priceDisplay": "₹290",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "fried-rice-schezwan",
    "name": "Fried Rice/Schezwan",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 230,
    "priceDisplay": "₹230 – ₹460",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg Classic",
        "price": 230
      },
      {
        "label": "Veg Schezwan",
        "price": 250
      },
      {
        "label": "Paneer Classic",
        "price": 280
      },
      {
        "label": "Paneer Schezwan",
        "price": 300
      },
      {
        "label": "Chicken Classic",
        "price": 280
      },
      {
        "label": "Chicken Schezwan",
        "price": 300
      },
      {
        "label": "Prawns",
        "price": 460
      },
      {
        "label": "Egg Classic",
        "price": 240
      },
      {
        "label": "Egg Schezwan",
        "price": 260
      }
    ],
    "servingNote": "VEG / PANEER / CHICKEN / PRAWNS / EGG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "singapur-rice",
    "name": "Singapur Rice",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 290,
    "priceDisplay": "₹290 – ₹340",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 290
      },
      {
        "label": "Chicken",
        "price": 340
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "hong-kong-rice",
    "name": "Hong Kong Rice",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 290,
    "priceDisplay": "₹290 – ₹340",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 290
      },
      {
        "label": "Chicken",
        "price": 340
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "combination-rice-schezwan",
    "name": "Combination Rice/Schezwan",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 290,
    "priceDisplay": "₹290 – ₹360",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg Classic",
        "price": 290
      },
      {
        "label": "Veg Schezwan",
        "price": 310
      },
      {
        "label": "Chicken Classic",
        "price": 340
      },
      {
        "label": "Chicken Schezwan",
        "price": 360
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "manchurian-rice",
    "name": "Manchurian Rice",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 290,
    "priceDisplay": "₹290 – ₹350",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 290
      },
      {
        "label": "Chicken",
        "price": 350
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "triple-rice-schezwan",
    "name": "Triple Rice/Schezwan",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 300,
    "priceDisplay": "₹300 – ₹390",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg Classic",
        "price": 300
      },
      {
        "label": "Veg Schezwan",
        "price": 320
      },
      {
        "label": "Chicken Classic",
        "price": 370
      },
      {
        "label": "Chicken Schezwan",
        "price": 390
      },
      {
        "label": "Egg",
        "price": 310
      }
    ],
    "servingNote": "VEG / CHICKEN / EGG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "brown-garlic-rice",
    "name": "Brown Garlic Rice",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 250,
    "priceDisplay": "₹250 – ₹300",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 250
      },
      {
        "label": "Chicken",
        "price": 300
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "kimchi-rice-bowl",
    "name": "Kimchi Rice Bowl",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": false,
    "hasVegOption": false,
    "hasNonVegOption": true
  },
  {
    "id": "five-spices-rice",
    "name": "Five Spices Rice",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 280,
    "priceDisplay": "₹280 – ₹350",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 280
      },
      {
        "label": "Chicken",
        "price": 350
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "chicken-thai-basil-rice",
    "name": "Chicken Thai Basil Rice",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": false,
    "hasVegOption": false,
    "hasNonVegOption": true
  },
  {
    "id": "mushroom-rice",
    "name": "Mushroom Rice",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 270,
    "priceDisplay": "₹270",
    "isAps": false,
    "isVeg": true,
    "hasVegOption": true,
    "hasNonVegOption": false
  },
  {
    "id": "chilly-rice",
    "name": "Chilly Rice",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 250,
    "priceDisplay": "₹250",
    "isAps": false,
    "isVeg": true,
    "hasVegOption": true,
    "hasNonVegOption": false
  },
  {
    "id": "chopper-rice",
    "name": "Chopper Rice",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 320,
    "priceDisplay": "₹320 – ₹390",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 320
      },
      {
        "label": "Chicken",
        "price": 390
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "young-chow-rice",
    "name": "Young Chow Rice",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 340,
    "priceDisplay": "₹340 – ₹390",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 340
      },
      {
        "label": "Paneer",
        "price": 390
      },
      {
        "label": "Chicken",
        "price": 390
      }
    ],
    "servingNote": "VEG / PANEER / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "korean-rice-with-gravy",
    "name": "Korean Rice with gravy",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 350,
    "priceDisplay": "₹350 – ₹430",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 350
      },
      {
        "label": "Chicken",
        "price": 430
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "thai-curry-rice",
    "name": "Thai Curry Rice",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 480,
    "priceDisplay": "₹480 – ₹550",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 480
      },
      {
        "label": "Chicken",
        "price": 550
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "hakka-noodles-schezwan",
    "name": "Hakka Noodles/Schezwan",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 230,
    "priceDisplay": "₹230 – ₹300",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg Classic",
        "price": 230
      },
      {
        "label": "Veg Schezwan",
        "price": 260
      },
      {
        "label": "Chicken Classic",
        "price": 270
      },
      {
        "label": "Chicken Schezwan",
        "price": 300
      },
      {
        "label": "Egg",
        "price": 240
      }
    ],
    "servingNote": "VEG / CHICKEN / EGG",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "manchurian-noodles",
    "name": "Manchurian Noodles",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 295,
    "priceDisplay": "₹295 – ₹330",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 295
      },
      {
        "label": "Paneer",
        "price": 330
      },
      {
        "label": "Chicken",
        "price": 310
      }
    ],
    "servingNote": "VEG / PANEER / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "singapur-noodles",
    "name": "Singapur Noodles",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 310,
    "priceDisplay": "₹310 – ₹340",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 310
      },
      {
        "label": "Chicken",
        "price": 340
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "hong-kong-noodles",
    "name": "Hong Kong Noodles",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 310,
    "priceDisplay": "₹310 – ₹340",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 310
      },
      {
        "label": "Chicken",
        "price": 340
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "triple-noodles",
    "name": "Triple Noodles",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 310,
    "priceDisplay": "₹310 – ₹350",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 310
      },
      {
        "label": "Chicken",
        "price": 350
      }
    ],
    "servingNote": "VEG / CHICKEN",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "chicken-five-spices-noodles",
    "name": "Chicken Five Spices Noodles",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": false,
    "hasVegOption": false,
    "hasNonVegOption": true
  },
  {
    "id": "chilly-noodles",
    "name": "Chilly Noodles",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 250,
    "priceDisplay": "₹250 – ₹450",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 250
      },
      {
        "label": "Chicken",
        "price": 290
      },
      {
        "label": "Prawns",
        "price": 450
      }
    ],
    "servingNote": "VEG / CHICKEN / PRAWNS",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "garlic-noodles",
    "name": "Garlic Noodles",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 250,
    "priceDisplay": "₹250 – ₹450",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 250
      },
      {
        "label": "Chicken",
        "price": 330
      },
      {
        "label": "Prawns",
        "price": 450
      }
    ],
    "servingNote": "VEG / CHICKEN / PRAWNS",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "thai-basil-noodles",
    "name": "Thai Basil Noodles",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 260,
    "priceDisplay": "₹260 – ₹460",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 260
      },
      {
        "label": "Paneer",
        "price": 320
      },
      {
        "label": "Prawns",
        "price": 460
      }
    ],
    "servingNote": "VEG / PANEER / PRAWNS",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "korean-noodles-with-gravy",
    "name": "Korean Noodles with gravy",
    "sectionId": "chinese-main",
    "category": "chinese",
    "price": 350,
    "priceDisplay": "₹350 – ₹550",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Veg",
        "price": 350
      },
      {
        "label": "Chicken",
        "price": 430
      },
      {
        "label": "Prawns",
        "price": 550
      }
    ],
    "servingNote": "VEG / CHICKEN / PRAWNS",
    "hasVegOption": true,
    "hasNonVegOption": true
  },
  {
    "id": "paneer-tikka-pahadi-banjara-kalimiri-malai-achari-lasooni",
    "name": "Paneer Tikka/Pahadi/Banjara/Kalimiri/Malai/Achari/Lasooni",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/paneer-tikka.webp"
  },
  {
    "id": "paneer-mushroom-tikka",
    "name": "Paneer Mushroom Tikka",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/paneer-tikka.webp"
  },
  {
    "id": "paneer-cheese-kabab",
    "name": "Paneer Cheese kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 430,
    "priceDisplay": "₹430",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/paneer-tikka.webp"
  },
  {
    "id": "paneer-tandoor-spacial",
    "name": "Paneer Tandoor Spacial",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/paneer-tikka.webp"
  },
  {
    "id": "mushroom-tikka",
    "name": "Mushroom Tikka",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "mushroom-multani",
    "name": "Mushroom Multani",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 430,
    "priceDisplay": "₹430",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "mushroom-gol-tikki",
    "name": "Mushroom Gol Tikki",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 440,
    "priceDisplay": "₹440",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-seek-kabab",
    "name": "Veg Seek Kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/chicken-seekh-kebab.webp"
  },
  {
    "id": "maitri-spacial-veg-plater-h-f",
    "name": "Maitri Spacial Veg Plater H/F",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 1199,
    "priceDisplay": "₹1199 / ₹1999",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Half",
        "price": 1199
      },
      {
        "label": "Full",
        "price": 1999
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "chicken-tikka-pahadi-banjara-kalimiri-malai-achari-lasooni",
    "name": "Chicken Tikka/Pahadi/Banjara/Kalimiri/Malai/Achari/Lasooni",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-seek-kabab",
    "name": "Chicken Seek Kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/dishes/chicken-seekh-kebab.webp"
  },
  {
    "id": "chicken-reshmi-kabab",
    "name": "Chicken Reshmi Kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-shikari-kabab",
    "name": "Chicken Shikari Kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-finger-cut-kabab",
    "name": "Chicken Finger Cut Kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 410,
    "priceDisplay": "₹410",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-bhuna-kabab",
    "name": "Chicken Bhuna kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 430,
    "priceDisplay": "₹430",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-lazeez-kabab",
    "name": "Chicken Lazeez Kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 430,
    "priceDisplay": "₹430",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-nawabi-kabab",
    "name": "Chicken Nawabi Kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 430,
    "priceDisplay": "₹430",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-mataka-kabab",
    "name": "Chicken Mataka Kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 430,
    "priceDisplay": "₹430",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-boti-kabab",
    "name": "Chicken Boti Kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 430,
    "priceDisplay": "₹430",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-peri-peri-kabab",
    "name": "Chicken Peri Peri kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 430,
    "priceDisplay": "₹430",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-alishan-kabab",
    "name": "Chicken Alishan Kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-rasila-tikka",
    "name": "Chicken Rasila Tikka",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-zatar-tikka",
    "name": "Chicken Zatar Tikka",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-dil-khush-kabab",
    "name": "Chicken Dil Khush Kabab",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "maitri-spacial-non-veg-plater-h-f",
    "name": "Maitri Spacial Non Veg Plater H/F",
    "sectionId": "tandoor-starters",
    "category": "tandoor",
    "price": 1199,
    "priceDisplay": "₹1199 / ₹1999",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 1199
      },
      {
        "label": "Full",
        "price": 1999
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "agri-handi-h-f",
    "name": "Agri Handi (H/F)",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 460,
    "priceDisplay": "₹460 / ₹820",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 460
      },
      {
        "label": "Full",
        "price": 820
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "agri-chicken-sukha-masala-tawa",
    "name": "Agri Chicken Sukha/masala/Tawa",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 310,
    "priceDisplay": "₹310 / ₹320 / ₹350",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Sukha",
        "price": 310
      },
      {
        "label": "Masala",
        "price": 320
      },
      {
        "label": "Tawa",
        "price": 350
      }
    ],
    "servingNote": "SUKHA / MASALA / TAWA"
  },
  {
    "id": "agri-chicken-masala-boneless",
    "name": "Agri Chicken Masala Boneless",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "agri-chicken-lapeta",
    "name": "Agri Chicken Lapeta",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 480,
    "priceDisplay": "₹480",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "agri-chicken-lapeta-boneless",
    "name": "Agri Chicken Lapeta Boneless",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 500,
    "priceDisplay": "₹500",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "agri-mutton-handi-h-f",
    "name": "Agri Mutton Handi H/F",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 930,
    "priceDisplay": "₹930 / ₹1780",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 930
      },
      {
        "label": "Full",
        "price": 1780
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "agri-mutton-sukha-masala-tawa",
    "name": "Agri Mutton Sukha/Masala/Tawa",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 610,
    "priceDisplay": "₹610 / ₹630 / ₹700",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Sukha",
        "price": 610
      },
      {
        "label": "Masala",
        "price": 630
      },
      {
        "label": "Tawa",
        "price": 700
      }
    ],
    "servingNote": "SUKHA / MASALA / TAWA"
  },
  {
    "id": "agri-mutton-lapeta",
    "name": "Agri Mutton Lapeta",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 950,
    "priceDisplay": "₹950",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/mutton-lapeta.webp"
  },
  {
    "id": "liver-petha-oil-fry",
    "name": "Liver Petha Oil Fry",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 240,
    "priceDisplay": "₹240",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "agri-liver-petha-masala-lapeta",
    "name": "Agri Liver Petha Masala/Lapeta",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 280,
    "priceDisplay": "₹280 / ₹290",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Masala",
        "price": 280
      },
      {
        "label": "Lapeta",
        "price": 290
      }
    ],
    "servingNote": "MASALA / LAPETA"
  },
  {
    "id": "agri-egg-curry-masala",
    "name": "Agri Egg Curry/Masala",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 230,
    "priceDisplay": "₹230",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "agri-egg-lapeta",
    "name": "Agri Egg Lapeta",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 270,
    "priceDisplay": "₹270",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "agri-prawns-curry-masala-lapeta",
    "name": "Agri Prawns Curry/Masala/Lapeta",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE",
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "agri-surmai-curry-masala",
    "name": "Agri Surmai Curry/Masala",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE",
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "agri-pomfret-curry-masala",
    "name": "Agri Pomfret Curry/Masala",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "agri-rawas-curry-masala",
    "name": "Agri Rawas Curry/Masala",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "agri-jitada-curry-masala",
    "name": "Agri Jitada Curry/Masala",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "agri-crab-curry-masala",
    "name": "Agri Crab Curry/Masala",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE"
  },
  {
    "id": "malvani-chicken-handi-h-f",
    "name": "Malvani Chicken Handi H/F",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 550,
    "priceDisplay": "₹550 / ₹890",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 550
      },
      {
        "label": "Full",
        "price": 890
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "malvani-chicken-sukha-masala-tawa",
    "name": "Malvani Chicken Sukha/Masala/Tawa",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 410,
    "priceDisplay": "₹410 / ₹430 / ₹480",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Sukha",
        "price": 410
      },
      {
        "label": "Masala",
        "price": 430
      },
      {
        "label": "Tawa",
        "price": 480
      }
    ],
    "servingNote": "SUKHA / MASALA / TAWA"
  },
  {
    "id": "malvani-chicken-lapeta",
    "name": "Malvani Chicken Lapeta",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 550,
    "priceDisplay": "₹550",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "malvani-mutton-handi-h-f",
    "name": "Malvani Mutton Handi H/F",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 1060,
    "priceDisplay": "₹1060 / ₹1950",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 1060
      },
      {
        "label": "Full",
        "price": 1950
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "malvani-mutton-sukha-masala-tawa",
    "name": "Malvani Mutton Sukha/Masala/Tawa",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 680,
    "priceDisplay": "₹680 / ₹700 / ₹760",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Sukha",
        "price": 680
      },
      {
        "label": "Masala",
        "price": 700
      },
      {
        "label": "Tawa",
        "price": 760
      }
    ],
    "servingNote": "SUKHA / MASALA / TAWA"
  },
  {
    "id": "malvani-mutton-lapeta",
    "name": "Malvani Mutton Lapeta",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 1050,
    "priceDisplay": "₹1050",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/mutton-lapeta.webp"
  },
  {
    "id": "malvani-prwns-curry-masala-lapeta",
    "name": "Malvani Prwns Curry/Masala/Lapeta",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE",
    "description": "Rs. 50 extra than Agri Masala/Curry Price"
  },
  {
    "id": "malvani-surmai-curry-masala",
    "name": "Malvani Surmai Curry/Masala",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE",
    "description": "Rs. 50 extra than Agri Masala/Curry Price",
    "image": "/assets/real/dish-surmai-manchurian.webp"
  },
  {
    "id": "malvani-pomfret-curry-masala",
    "name": "Malvani Pomfret Curry/Masala",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE",
    "description": "Rs. 50 extra than Agri Masala/Curry Price"
  },
  {
    "id": "malvani-crab-masala",
    "name": "Malvani Crab Masala",
    "sectionId": "agri-malvani",
    "category": "agri",
    "price": 0,
    "priceDisplay": "APS",
    "isAps": true,
    "isVeg": false,
    "servingNote": "AS PER SIZE",
    "description": "Rs. 50 extra than Agri Masala/Curry Price"
  },
  {
    "id": "veg-kolhapuri-mix-veg",
    "name": "Veg Kolhapuri/ Mix Veg",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 270,
    "priceDisplay": "₹270",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-kheema-masala",
    "name": "Veg Kheema Masala",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 280,
    "priceDisplay": "₹280",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-kadai",
    "name": "Veg Kadai",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 320,
    "priceDisplay": "₹320",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-bhuna-masala",
    "name": "Veg Bhuna Masala",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 330,
    "priceDisplay": "₹330",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-maratha",
    "name": "Veg Maratha",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 330,
    "priceDisplay": "₹330",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-patiyala",
    "name": "Veg Patiyala",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 340,
    "priceDisplay": "₹340",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-kofta",
    "name": "Veg Kofta",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-chilli-milli",
    "name": "Veg Chilli Milli",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-handi",
    "name": "Veg Handi",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-dewani-handi",
    "name": "Veg Dewani Handi",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "kaju-masala",
    "name": "Kaju Masala",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "chana-masala",
    "name": "Chana Masala",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 240,
    "priceDisplay": "₹240",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "shev-bhaji",
    "name": "Shev Bhaji",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 220,
    "priceDisplay": "₹220",
    "isAps": false,
    "isVeg": true,
    "description": "Agri - 240"
  },
  {
    "id": "dal-fry-tadka",
    "name": "Dal Fry/Tadka",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 180,
    "priceDisplay": "₹180 / ₹200",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Dal Fry",
        "price": 180
      },
      {
        "label": "Dal Tadka",
        "price": 200
      }
    ],
    "servingNote": "DAL FRY / DAL TADKA"
  },
  {
    "id": "dal-kolhapuri",
    "name": "Dal Kolhapuri",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 200,
    "priceDisplay": "₹200",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-jalfrazi",
    "name": "Veg Jalfrazi",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 330,
    "priceDisplay": "₹330",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-jaipuri",
    "name": "Veg Jaipuri",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "mushroom-malvani",
    "name": "Mushroom Malvani",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-malvani",
    "name": "Veg Malvani",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 380,
    "priceDisplay": "₹380",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-sultani",
    "name": "Paneer Sultani",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 410,
    "priceDisplay": "₹410",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "navratan-korma",
    "name": "Navratan Korma",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-badshah",
    "name": "Paneer Badshah",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-3-in-1",
    "name": "Veg 3 In 1",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 680,
    "priceDisplay": "₹680",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-palak",
    "name": "Paneer Palak",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 290,
    "priceDisplay": "₹290",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-muttor-masala",
    "name": "Paneer Muttor Masala",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 300,
    "priceDisplay": "₹300",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-kolhapuri",
    "name": "Paneer Kolhapuri",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 320,
    "priceDisplay": "₹320",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-bhurji",
    "name": "Paneer Bhurji",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-mushroom-masala",
    "name": "Paneer Mushroom Masala",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-mushroom-lapeta",
    "name": "Paneer Mushroom Lapeta",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 370,
    "priceDisplay": "₹370",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-kadai",
    "name": "Paneer Kadai",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 370,
    "priceDisplay": "₹370",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-chatpata-masala",
    "name": "Paneer Chatpata Masala",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 370,
    "priceDisplay": "₹370",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-kaju-masala",
    "name": "Paneer Kaju Masala",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 380,
    "priceDisplay": "₹380",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-korma",
    "name": "Paneer Korma",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 380,
    "priceDisplay": "₹380",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-amritsari",
    "name": "Paneer Amritsari",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 399,
    "priceDisplay": "₹399",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-lajawab",
    "name": "Paneer Lajawab",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 399,
    "priceDisplay": "₹399",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-lazeez",
    "name": "Paneer Lazeez",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 399,
    "priceDisplay": "₹399",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-khurchan",
    "name": "Paneer Khurchan",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 399,
    "priceDisplay": "₹399",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-dewani-handi",
    "name": "Paneer dewani Handi",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 430,
    "priceDisplay": "₹430",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-handi",
    "name": "Paneer Handi",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneeer-labbabdar",
    "name": "Paneeer Labbabdar",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 480,
    "priceDisplay": "₹480",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "paneer-rajwadi",
    "name": "Paneer Rajwadi",
    "sectionId": "indian-veg",
    "category": "main-course",
    "price": 470,
    "priceDisplay": "₹470",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "chicken-sukha-masala-tawa",
    "name": "Chicken Sukha/Masala/Tawa",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 310,
    "priceDisplay": "₹310 / ₹320 / ₹350",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Sukha",
        "price": 310
      },
      {
        "label": "Masala",
        "price": 320
      },
      {
        "label": "Tawa",
        "price": 350
      }
    ],
    "servingNote": "SUKHA / MASALA / TAWA"
  },
  {
    "id": "chicken-lapeta",
    "name": "Chicken Lapeta",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 480,
    "priceDisplay": "₹480",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "dhaba-style-chicken",
    "name": "Dhaba Style Chicken",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 550,
    "priceDisplay": "₹550",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-kolhapuri",
    "name": "Chicken Kolhapuri",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-kadai",
    "name": "Chicken Kadai",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 380,
    "priceDisplay": "₹380",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-do-pyaza",
    "name": "Chicken Do Pyaza",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 380,
    "priceDisplay": "₹380",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-tikka-masala",
    "name": "Chicken Tikka Masala",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-bhuna-masala",
    "name": "Chicken Bhuna Masala",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-patiyala",
    "name": "Chicken Patiyala",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 410,
    "priceDisplay": "₹410",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-nurjani",
    "name": "Chicken Nurjani",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 410,
    "priceDisplay": "₹410",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-angara-masala",
    "name": "Chicken Angara Masala",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 430,
    "priceDisplay": "₹430",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-mughlai",
    "name": "Chicken Mughlai",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 430,
    "priceDisplay": "₹430",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-shahi-patiyala",
    "name": "Chicken Shahi Patiyala",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 440,
    "priceDisplay": "₹440",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-afgani",
    "name": "Chicken Afgani",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-peshawari",
    "name": "Chicken Peshawari",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 470,
    "priceDisplay": "₹470",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-korma",
    "name": "Chicken Korma",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 470,
    "priceDisplay": "₹470",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-maharaja",
    "name": "Chicken Maharaja",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 500,
    "priceDisplay": "₹500",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-lababdar",
    "name": "Chicken Lababdar",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 545,
    "priceDisplay": "₹545",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-aftabi",
    "name": "Chicken Aftabi",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 560,
    "priceDisplay": "₹560",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-shikampuri",
    "name": "Chicken Shikampuri",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 650,
    "priceDisplay": "₹650",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "chicken-handi-h-f",
    "name": "Chicken Handi H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 460,
    "priceDisplay": "₹460 / ₹820",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 460
      },
      {
        "label": "Full",
        "price": 820
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "chicken-handi-boneless-h-f",
    "name": "CHicken Handi Boneless H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 500,
    "priceDisplay": "₹500 / ₹850",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 500
      },
      {
        "label": "Full",
        "price": 850
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "chicken-rogan-juice-h-f",
    "name": "Chicken Rogan Juice H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 500,
    "priceDisplay": "₹500 / ₹850",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 500
      },
      {
        "label": "Full",
        "price": 850
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "butter-chicken-h-f",
    "name": "Butter Chicken H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 490,
    "priceDisplay": "₹490 / ₹840",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 490
      },
      {
        "label": "Full",
        "price": 840
      }
    ],
    "servingNote": "HALF / FULL",
    "image": "/assets/dishes/butter-chicken.webp"
  },
  {
    "id": "chicken-mataka-h-f",
    "name": "Chicken Mataka H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 550,
    "priceDisplay": "₹550 / ₹810",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 550
      },
      {
        "label": "Full",
        "price": 810
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "chicken-rara-h-f",
    "name": "Chicken Rara H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 560,
    "priceDisplay": "₹560 / ₹910",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 560
      },
      {
        "label": "Full",
        "price": 910
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "chicken-kepsa",
    "name": "Chicken Kepsa H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 800,
    "priceDisplay": "₹800 / ₹1400",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 800
      },
      {
        "label": "Full",
        "price": 1400
      }
    ],
    "servingNote": "HALF / FULL",
    "image": "/assets/real/dish-chicken-kepsa-tray.webp"
  },
  {
    "id": "murgh-musallam-h-f",
    "name": "Murgh Musallam H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 800,
    "priceDisplay": "₹800 / ₹1500",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 800
      },
      {
        "label": "Full",
        "price": 1500
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "mutton-sukha-masala-tawa",
    "name": "Mutton Sukha/Masala/Tawa",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 570,
    "priceDisplay": "₹570 / ₹580 / ₹680",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Sukha",
        "price": 570
      },
      {
        "label": "Masala",
        "price": 580
      },
      {
        "label": "Tawa",
        "price": 680
      }
    ],
    "servingNote": "SUKHA / MASALA / TAWA"
  },
  {
    "id": "mutton-lapeta",
    "name": "Mutton Lapeta",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 950,
    "priceDisplay": "₹950",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/mutton-lapeta.webp"
  },
  {
    "id": "mutton-bhuna-masala",
    "name": "Mutton Bhuna Masala",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 640,
    "priceDisplay": "₹640",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "mutton-do-pyaza",
    "name": "Mutton Do Pyaza",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 650,
    "priceDisplay": "₹650",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "mutton-korma",
    "name": "Mutton Korma",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 780,
    "priceDisplay": "₹780",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "mutton-peshawari",
    "name": "Mutton Peshawari",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 780,
    "priceDisplay": "₹780",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "dhaba-style-mutton",
    "name": "Dhaba Style Mutton",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 830,
    "priceDisplay": "₹830",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "mutton-lababdar",
    "name": "Mutton Lababdar",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 990,
    "priceDisplay": "₹990",
    "isAps": false,
    "isVeg": false
  },
  {
    "id": "mutton-rogan-juice-h-f",
    "name": "Mutton Rogan Juice H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 950,
    "priceDisplay": "₹950 / ₹1780",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 950
      },
      {
        "label": "Full",
        "price": 1780
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "mutton-handi-h-f",
    "name": "Mutton Handi H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 930,
    "priceDisplay": "₹930 / ₹1750",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 930
      },
      {
        "label": "Full",
        "price": 1750
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "mutton-mataka-h-f",
    "name": "Mutton Mataka H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 950,
    "priceDisplay": "₹950 / ₹1780",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 950
      },
      {
        "label": "Full",
        "price": 1780
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "mutton-rara-h-f",
    "name": "Mutton Rara H/F",
    "sectionId": "indian-non-veg",
    "category": "main-course",
    "price": 950,
    "priceDisplay": "₹950 / ₹1780",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 950
      },
      {
        "label": "Full",
        "price": 1780
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "veg-pulao",
    "name": "Veg Pulao",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 260,
    "priceDisplay": "₹260",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-biryani-dum",
    "name": "Veg Biryani/ Dum",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 290,
    "priceDisplay": "₹290 / ₹300",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Regular",
        "price": 290
      },
      {
        "label": "Dum",
        "price": 300
      }
    ],
    "servingNote": "REGULAR / DUM",
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "kashmiri-pulao",
    "name": "Kashmiri Pulao",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 300,
    "priceDisplay": "₹300",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "veg-hydrabadi-biryani",
    "name": "Veg Hydrabadi Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 320,
    "priceDisplay": "₹320",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "veg-mataka-biryani",
    "name": "Veg Mataka Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "paneer-biryani-dum",
    "name": "Paneer Biryani / Dum",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 380,
    "priceDisplay": "₹380 / ₹390",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Regular",
        "price": 380
      },
      {
        "label": "Dum",
        "price": 390
      }
    ],
    "servingNote": "REGULAR / DUM",
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "mushroom-biryani",
    "name": "Mushroom Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "khudar-biryani-h-f",
    "name": "Khudar Biryani H/F",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 730,
    "priceDisplay": "₹730 / ₹1180",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Half",
        "price": 730
      },
      {
        "label": "Full",
        "price": 1180
      }
    ],
    "servingNote": "HALF / FULL",
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "chicken-biryani-dum",
    "name": "Chicken Biryani /Dum",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 350,
    "priceDisplay": "₹350 / ₹360",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Regular",
        "price": 350
      },
      {
        "label": "Dum",
        "price": 360
      }
    ],
    "servingNote": "REGULAR / DUM",
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "chicken-tandoor-biryani",
    "name": "Chicken Tandoor Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 350,
    "priceDisplay": "₹350",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "chicken-tikka-biryani",
    "name": "Chicken Tikka Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 360,
    "priceDisplay": "₹360",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "chicken-boneless-biryani",
    "name": "Chicken Boneless Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 370,
    "priceDisplay": "₹370",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "chicken-hydrabadi-biryani",
    "name": "Chicken Hydrabadi Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 390,
    "priceDisplay": "₹390",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "chicken-mataka-biryani",
    "name": "Chicken Mataka Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 450,
    "priceDisplay": "₹450",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "egg-biryani-dum",
    "name": "Egg Biryani /Dum",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 270,
    "priceDisplay": "₹270 / ₹280",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Regular",
        "price": 270
      },
      {
        "label": "Dum",
        "price": 280
      }
    ],
    "servingNote": "REGULAR / DUM",
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "mutton-biryani-dum",
    "name": "Mutton Biryani /Dum",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 650,
    "priceDisplay": "₹650 / ₹660",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Regular",
        "price": 650
      },
      {
        "label": "Dum",
        "price": 660
      }
    ],
    "servingNote": "REGULAR / DUM",
    "image": "/assets/dishes/mutton-dum-biryani.webp"
  },
  {
    "id": "mutton-hydrabadi-biryani",
    "name": "Mutton Hydrabadi Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 680,
    "priceDisplay": "₹680",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/dishes/mutton-dum-biryani.webp"
  },
  {
    "id": "mutton-mataka-biryani",
    "name": "Mutton Mataka Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 700,
    "priceDisplay": "₹700",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/dishes/mutton-dum-biryani.webp"
  },
  {
    "id": "prawns-biryani-dum",
    "name": "Prawns Biryani / Dum",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 700,
    "priceDisplay": "₹700 / ₹710",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Regular",
        "price": 700
      },
      {
        "label": "Dum",
        "price": 710
      }
    ],
    "servingNote": "REGULAR / DUM",
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "prawns-mataka-biryani",
    "name": "Prawns Mataka Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 750,
    "priceDisplay": "₹750",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "dezaz-biryani-h-f",
    "name": "Dezaz Biryani H/F",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 800,
    "priceDisplay": "₹800 / ₹1450",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 800
      },
      {
        "label": "Full",
        "price": 1450
      }
    ],
    "servingNote": "HALF / FULL",
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "laham-biryani-h-f",
    "name": "Laham Biryani H/F",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 1050,
    "priceDisplay": "₹1050 / ₹1900",
    "isAps": false,
    "isVeg": false,
    "options": [
      {
        "label": "Half",
        "price": 1050
      },
      {
        "label": "Full",
        "price": 1900
      }
    ],
    "servingNote": "HALF / FULL",
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "malwani-chicken-biryani",
    "name": "Malwani Chicken Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 480,
    "priceDisplay": "₹480",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "malwani-veg-biryani",
    "name": "Malwani Veg Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 410,
    "priceDisplay": "₹410",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "malwani-mutton-biryani",
    "name": "Malwani Mutton Biryani",
    "sectionId": "biryani",
    "category": "biryani",
    "price": 830,
    "priceDisplay": "₹830",
    "isAps": false,
    "isVeg": false,
    "image": "/assets/dishes/mutton-dum-biryani.webp"
  },
  {
    "id": "bhakri-ghavan",
    "name": "Bhakri / Ghavan",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 25,
    "priceDisplay": "₹25",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/jowar-bhakri.webp"
  },
  {
    "id": "tandoori-roti-butter",
    "name": "Tandoori Roti / Butter",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 30,
    "priceDisplay": "₹30 / ₹35",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Plain",
        "price": 30
      },
      {
        "label": "Butter",
        "price": 35
      }
    ],
    "servingNote": "PLAIN / BUTTER",
    "image": "/assets/dishes/tandoori-roti.webp"
  },
  {
    "id": "maida-roti-butter",
    "name": "Maida Roti / Butter",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 35,
    "priceDisplay": "₹35 / ₹40",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Plain",
        "price": 35
      },
      {
        "label": "Butter",
        "price": 40
      }
    ],
    "servingNote": "PLAIN / BUTTER",
    "image": "/assets/dishes/tandoori-roti.webp"
  },
  {
    "id": "tandoori-naan-butter",
    "name": "Tandoori Naan /Butter",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 50,
    "priceDisplay": "₹50 / ₹60",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Plain",
        "price": 50
      },
      {
        "label": "Butter",
        "price": 60
      }
    ],
    "servingNote": "PLAIN / BUTTER",
    "image": "/assets/dishes/garlic-naan.webp"
  },
  {
    "id": "garlic-naan-butter",
    "name": "Garlic Naan / Butter",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 90,
    "priceDisplay": "₹90 / ₹100",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Plain",
        "price": 90
      },
      {
        "label": "Butter",
        "price": 100
      }
    ],
    "servingNote": "PLAIN / BUTTER",
    "image": "/assets/dishes/garlic-naan.webp"
  },
  {
    "id": "cheese-garlic-naan-butter",
    "name": "Cheese Garlic Naan / Butter",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 110,
    "priceDisplay": "₹110 / ₹130",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Plain",
        "price": 110
      },
      {
        "label": "Butter",
        "price": 130
      }
    ],
    "servingNote": "PLAIN / BUTTER",
    "image": "/assets/dishes/garlic-naan.webp"
  },
  {
    "id": "lachha-paratha-butter",
    "name": "Lachha Paratha / Butter",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 80,
    "priceDisplay": "₹80 / ₹90",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Plain",
        "price": 80
      },
      {
        "label": "Butter",
        "price": 90
      }
    ],
    "servingNote": "PLAIN / BUTTER",
    "image": "/assets/dishes/tandoori-roti.webp"
  },
  {
    "id": "tandoori-kulcha-butter",
    "name": "Tandoori Kulcha / Butter",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 55,
    "priceDisplay": "₹55 / ₹65",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Plain",
        "price": 55
      },
      {
        "label": "Butter",
        "price": 65
      }
    ],
    "servingNote": "PLAIN / BUTTER"
  },
  {
    "id": "missi-roti-butter",
    "name": "Missi Roti / Butter",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 60,
    "priceDisplay": "₹60 / ₹65",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Plain",
        "price": 60
      },
      {
        "label": "Butter",
        "price": 65
      }
    ],
    "servingNote": "PLAIN / BUTTER",
    "image": "/assets/dishes/tandoori-roti.webp"
  },
  {
    "id": "aloo-paratha",
    "name": "Aloo Paratha",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 130,
    "priceDisplay": "₹130",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/tandoori-roti.webp"
  },
  {
    "id": "paneer-paratha",
    "name": "Paneer Paratha",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 150,
    "priceDisplay": "₹150",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/tandoori-roti.webp"
  },
  {
    "id": "veg-stuff-paratha",
    "name": "Veg Stuff Paratha",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 150,
    "priceDisplay": "₹150",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/tandoori-roti.webp"
  },
  {
    "id": "steam-rice-h-f",
    "name": "Steam Rice H/F",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 110,
    "priceDisplay": "₹110 / ₹160",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Half",
        "price": 110
      },
      {
        "label": "Full",
        "price": 160
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "jeera-rice-h-f",
    "name": "Jeera Rice H/F",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 120,
    "priceDisplay": "₹120 / ₹190",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Half",
        "price": 120
      },
      {
        "label": "Full",
        "price": 190
      }
    ],
    "servingNote": "HALF / FULL"
  },
  {
    "id": "biryani-rice",
    "name": "Biryani Rice",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 250,
    "priceDisplay": "₹250",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/dezaz-biryani.webp"
  },
  {
    "id": "dal-khichdi-tadka",
    "name": "Dal Khichdi / Tadka",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 230,
    "priceDisplay": "₹230 / ₹250",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Plain",
        "price": 230
      },
      {
        "label": "Tadka",
        "price": 250
      }
    ],
    "servingNote": "PLAIN / TADKA"
  },
  {
    "id": "palak-khichdi-tadka",
    "name": "Palak Khichdi /Tadka",
    "sectionId": "breads-rice",
    "category": "breads-rice",
    "price": 250,
    "priceDisplay": "₹250 / ₹260",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Plain",
        "price": 250
      },
      {
        "label": "Tadka",
        "price": 260
      }
    ],
    "servingNote": "PLAIN / TADKA"
  },
  {
    "id": "mineral-water",
    "name": "Mineral Water",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 20,
    "priceDisplay": "₹20",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "fresh-lime-soda-water",
    "name": "Fresh Lime Soda / Water",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 59,
    "priceDisplay": "₹59 / ₹79",
    "isAps": false,
    "isVeg": true,
    "options": [
      {
        "label": "Water",
        "price": 59
      },
      {
        "label": "Soda",
        "price": 79
      }
    ],
    "servingNote": "WATER / SODA"
  },
  {
    "id": "thums-up",
    "name": "Thums Up",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 50,
    "priceDisplay": "₹50",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "thums-up-250-ml",
    "name": "Thums Up 250 ml",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 30,
    "priceDisplay": "₹30",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "sprite",
    "name": "Sprite",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 50,
    "priceDisplay": "₹50",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "sprite-250-ml",
    "name": "Sprite 250 ml",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 30,
    "priceDisplay": "₹30",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "sprite-lemon-mint-250-ml",
    "name": "Sprite Lemon Mint 250 ml",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 35,
    "priceDisplay": "₹35",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "soda",
    "name": "Soda",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 30,
    "priceDisplay": "₹30",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "maaza",
    "name": "Maaza",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 50,
    "priceDisplay": "₹50",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "limca-250-ml",
    "name": "Limca 250 ml",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 30,
    "priceDisplay": "₹30",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "mirinda-300-ml",
    "name": "Mirinda 300 ml",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 30,
    "priceDisplay": "₹30",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "fanta-250-ml",
    "name": "Fanta 250 ml",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 30,
    "priceDisplay": "₹30",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "gingar-ale",
    "name": "Gingar Ale",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 80,
    "priceDisplay": "₹80",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "tonic-water",
    "name": "Tonic Water",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 80,
    "priceDisplay": "₹80",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "diet-coke",
    "name": "Diet Coke",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 60,
    "priceDisplay": "₹60",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "red-bull",
    "name": "Red Bull",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 150,
    "priceDisplay": "₹150",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "butter-milk",
    "name": "Butter Milk",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 50,
    "priceDisplay": "₹50",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "lassi",
    "name": "Lassi",
    "sectionId": "soft-beverages",
    "category": "mocktails",
    "price": 60,
    "priceDisplay": "₹60",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "mojito-mint-orange-litchhi-watermelon-seasonal",
    "name": "MOJITO Mint / Orange / Litchhi / Watermelon (Seasonal)",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 200,
    "priceDisplay": "₹200",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/virgin-mojito.webp"
  },
  {
    "id": "on-the-beach",
    "name": "On The Beach",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 200,
    "priceDisplay": "₹200",
    "isAps": false,
    "isVeg": true,
    "description": "Orange /Pinepple/Passion fruit/ Soda / Sprite"
  },
  {
    "id": "mexican-sunset",
    "name": "Mexican Sunset",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 200,
    "priceDisplay": "₹200",
    "isAps": false,
    "isVeg": true,
    "description": "Pinepple / Orange/ Triple Sec/ Soda/Sprite"
  },
  {
    "id": "purple-rain",
    "name": "Purple Rain",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 200,
    "priceDisplay": "₹200",
    "isAps": false,
    "isVeg": true,
    "description": "Orange / Cranberry/ Blue Curacao / Soda/Sprite"
  },
  {
    "id": "biue-lagoon",
    "name": "Biue Lagoon",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 200,
    "priceDisplay": "₹200",
    "isAps": false,
    "isVeg": true,
    "description": "blue Curacao/Soda/Sprite/ Sour Mix",
    "image": "/assets/dishes/blue-lagoon.webp"
  },
  {
    "id": "apple-tini",
    "name": "Apple Tini",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 230,
    "priceDisplay": "₹230",
    "isAps": false,
    "isVeg": true,
    "description": "Green Mix With Sour Mix"
  },
  {
    "id": "the-professor",
    "name": "The Professor",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 230,
    "priceDisplay": "₹230",
    "isAps": false,
    "isVeg": true,
    "description": "Caramel Mixed With Apple JUice/Lime & Fresh Mint"
  },
  {
    "id": "orange-peach-snap",
    "name": "Orange Peach Snap",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 200,
    "priceDisplay": "₹200",
    "isAps": false,
    "isVeg": true,
    "description": "Orange Mix With Peach And Lime Top Up With Soda"
  },
  {
    "id": "bubble-gum-martini",
    "name": "Bubble Gum Martini",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 230,
    "priceDisplay": "₹230",
    "isAps": false,
    "isVeg": true,
    "description": "Bubble Gum With Sour Mix Top Up With Soda"
  },
  {
    "id": "pink-lady",
    "name": "Pink Lady",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 230,
    "priceDisplay": "₹230",
    "isAps": false,
    "isVeg": true,
    "description": "Strawbeery Crush / Mixed With Orange Juice Top Up With Soda/Sprite"
  },
  {
    "id": "the-caribbean",
    "name": "The Caribbean",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 230,
    "priceDisplay": "₹230",
    "isAps": false,
    "isVeg": true,
    "description": "Pinepple Mix With Black Current  And Sour Mix"
  },
  {
    "id": "blue-sea",
    "name": "Blue Sea",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 230,
    "priceDisplay": "₹230",
    "isAps": false,
    "isVeg": true,
    "description": "Pinepple Mix With Blue Curacao Top UP WIth Soda"
  },
  {
    "id": "cinderella",
    "name": "Cinderella",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 230,
    "priceDisplay": "₹230",
    "isAps": false,
    "isVeg": true,
    "description": "Pinepple Mix With Cranberry And Top With Soda / Sprite"
  },
  {
    "id": "pinacolada",
    "name": "Pinacolada",
    "sectionId": "mocktails",
    "category": "mocktails",
    "price": 249,
    "priceDisplay": "₹249",
    "isAps": false,
    "isVeg": true,
    "description": "Pinepple Mix With Cream And Coconut Syrup"
  },
  {
    "id": "dubble-chocolet-cone",
    "name": "Dubble Chocolet Cone",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 45,
    "priceDisplay": "₹45",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "butterscotch-cone",
    "name": "Butterscotch Cone",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 50,
    "priceDisplay": "₹50",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "oreo-cone",
    "name": "Oreo Cone",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 79,
    "priceDisplay": "₹79",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "mataka-kulfi",
    "name": "Mataka Kulfi",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 70,
    "priceDisplay": "₹70",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/matka-kulfi.webp"
  },
  {
    "id": "casata",
    "name": "Casata",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 70,
    "priceDisplay": "₹70",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "cup-vanila-butterscotch-strawberry",
    "name": "Cup Vanila/ Butterscotch/ Strawberry",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 30,
    "priceDisplay": "₹30",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "caramel-custerd",
    "name": "Caramel Custerd",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 120,
    "priceDisplay": "₹120",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "sizzling-brownie",
    "name": "Sizzling Brownie",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 250,
    "priceDisplay": "₹250",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/sizzling-brownie.webp"
  },
  {
    "id": "gulab-jamun",
    "name": "Gulab Jamun",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 80,
    "priceDisplay": "₹80",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/gulab-jamun-icecream.webp"
  },
  {
    "id": "triple-sunday",
    "name": "Triple Sunday",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 249,
    "priceDisplay": "₹249",
    "isAps": false,
    "isVeg": true
  },
  {
    "id": "vanila-shake",
    "name": "Vanila Shake",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 249,
    "priceDisplay": "₹249",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/cold-coffee.webp"
  },
  {
    "id": "chocolet-shake",
    "name": "Chocolet Shake",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 249,
    "priceDisplay": "₹249",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/cold-coffee.webp"
  },
  {
    "id": "strawberry-shake",
    "name": "Strawberry Shake",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 249,
    "priceDisplay": "₹249",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/cold-coffee.webp"
  },
  {
    "id": "oreo-shake",
    "name": "Oreo Shake",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 249,
    "priceDisplay": "₹249",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/cold-coffee.webp"
  },
  {
    "id": "strawberry-banana-shake",
    "name": "Strawberry Banana Shake",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 259,
    "priceDisplay": "₹259",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/cold-coffee.webp"
  },
  {
    "id": "butterscotch-shake",
    "name": "Butterscotch Shake",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 259,
    "priceDisplay": "₹259",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/cold-coffee.webp"
  },
  {
    "id": "cold-coffee",
    "name": "Cold Coffee",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 120,
    "priceDisplay": "₹120",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/cold-coffee.webp"
  },
  {
    "id": "cold-coffee-with-ice-cream",
    "name": "Cold Coffee With Ice Cream",
    "sectionId": "desserts",
    "category": "desserts",
    "price": 150,
    "priceDisplay": "₹150",
    "isAps": false,
    "isVeg": true,
    "image": "/assets/dishes/cold-coffee.webp"
  }
];
