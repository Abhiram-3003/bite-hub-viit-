/* =========================================================
   BITE HUB — VIIT CAMPUS FOOD ORDERING
   Complete Vanilla JavaScript Application
   Preserves all original items, prices & descriptions
   ========================================================= */

(() => {
  'use strict';

  /* ---------------- 1. CANONICAL DATA ---------------- */
  const CANTEENS = [
    {
      id: 'stationery',
      slot: 0,
      number: 'CANTEEN 01',
      name: 'Stationery & Xerox (Vignan Store)',
      shortName: 'Vignan Store',
      tagline: 'VIGNAN STORE · XEROX & UNIFORMS',
      description: '1st Year B.Tech drawing kit (₹2,715 total), notebooks, pens, Xerox/printouts & snacks.',
      bannerDesc: 'Official Vignan Store — Stationery, Xerox, Uniforms, 1st Year B.Tech 2026-27 engineering drawing kit (total ₹2,715), snacks & WhatsApp printing.',
      location: 'Academic Block Ground Floor · Vignan Store (Counter 01)',
      hours: '8:30 AM – 6:30 PM',
      prepTime: '~3–5 mins',
      rating: '4.6',
      open: true,
      featured: false,
      groupedSections: true,
      printPhone: '9502497578',
      priceRange: '₹2 – ₹1,400',
      icon: '📚',
      image: 'images/vignan-store-counter.jpg',
      gallery: [
        {
          src: 'images/vignan-store-counter.jpg',
          title: 'Vignan Store — Stationery, Xerox & Uniforms',
          subtitle: 'Live store counter with stationery essentials & snacks',
          contain: false
        },
        {
          src: 'images/vignan-store-rates.jpg',
          title: 'Official Rate List & Printout WhatsApp',
          subtitle: '1st Year B.Tech 2026-27 Kit (Total ₹2,715) · Prints: 9502497578',
          contain: true
        }
      ],
      categories: [
        { id: 'all', label: '✦ All Sections' },
        { id: 'engineering', label: '📐 B.Tech Kit & Drawing' },
        { id: 'stationery', label: '📚 Stationery & Xerox' },
        { id: 'snacks', label: '🍟 Snacks' }
      ],
      sectionMeta: {
        engineering: {
          icon: '📐',
          title: '1st Year B.Tech 2026-27 Drawing & Engineering Tools',
          subtitle: 'Complete 18-item store list total: ₹2,715 (includes stationery essentials below)',
          accent: 'accent-engineering'
        },
        stationery: {
          icon: '📚',
          title: 'Books, Pens, Xerox & Printouts',
          subtitle: 'Everyday classroom essentials · Send print files on WhatsApp: 9502497578',
          accent: ''
        },
        snacks: {
          icon: '🍟',
          title: 'Snacks & Quick Bites',
          subtitle: 'Crunchy snacks available right at the Vignan Store counter',
          accent: ''
        }
      }
    },
    {
      id: 'meals',
      slot: 1,
      number: 'CANTEEN 02',
      name: 'Meals & Shakes (Annapurna)',
      shortName: 'Meals & Shakes',
      tagline: 'ANNAPURNA CANTEEN · VIIT',
      description: 'Tiffins, full meals, Chinese starters, noodles, fresh juices, mocktails, milkshakes & hot beverages.',
      bannerDesc: 'Official Vignan’s Annapurna Canteen menu — featuring South Indian tiffins, meals & curries, fast food starters, a dedicated Juices & Shakes section, and a separate Hot Beverages section.',
      location: 'Central Student Plaza · Annapurna Canteen (Counter 02)',
      hours: '8:00 AM – 7:30 PM',
      prepTime: '~8–12 mins',
      rating: '4.8',
      open: true,
      featured: true,
      groupedSections: true,
      priceRange: '₹10 – ₹120',
      icon: '🍱',
      image: 'images/annapurna-exterior.jpg',
      gallery: [
        {
          src: 'images/annapurna-exterior.jpg',
          title: 'Vignan Annapurna Canteen',
          subtitle: 'Main campus building at VIIT',
          contain: false
        },
        {
          src: 'images/annapurna-menu.jpg',
          title: 'Main Menu Board',
          subtitle: 'Tiffins, Meals, Rice, Noodles, Tea, Coffee & Badam Milk',
          contain: true
        },
        {
          src: 'images/annapurna-juices.jpg',
          title: 'Juices, Mocktails & Shakes Poster',
          subtitle: 'Any Juice ₹30 · Any Mocktail ₹50 · Any Milkshake ₹60',
          contain: true
        },
        {
          src: 'images/annapurna-starters.jpg',
          title: 'Fast Food Starters Board',
          subtitle: 'Chilli Chicken, Chicken 65, Manchuria & Chilli Paneer',
          contain: true
        },
        {
          src: 'images/annapurna-fastfood.jpg',
          title: 'Annapurna Fast Food Center',
          subtitle: 'Fresh Chinese food & starters counter',
          contain: false
        }
      ],
      categories: [
        { id: 'all', label: '✦ All Sections' },
        { id: 'meals', label: '🍱 Meals & Rice' },
        { id: 'tiffins', label: '🥞 Tiffins' },
        { id: 'starters', label: '🔥 Starters' },
        { id: 'noodles', label: '🍜 Noodles' },
        { id: 'juices', label: '🧃 Juices & Shakes' },
        { id: 'hot', label: '☕ Hot Section' }
      ],
      sectionMeta: {
        meals: { icon: '🍱', title: 'Meals, Fried Rice & Curries', subtitle: 'Wholesome lunch plates, biriyani, fried rice & curries', accent: '' },
        tiffins: { icon: '🥞', title: 'Tiffins & Breakfast', subtitle: 'Idly, dosas, bonda, puri, utappam, chapathi & parota', accent: '' },
        starters: { icon: '🔥', title: 'Fast Food Starters', subtitle: 'Crispy Indo-Chinese starters from the Fast Food Center', accent: '' },
        noodles: { icon: '🍜', title: 'Noodles', subtitle: 'Hot wok-tossed veg, egg & chicken noodles', accent: '' },
        juices: { icon: '🧃', title: 'Juices, Mocktails & Shakes Section', subtitle: 'Any Juice ₹30 · Any Mocktail ₹50 · Any Milkshake ₹60 & house shakes', accent: 'accent-juices' },
        hot: { icon: '☕', title: 'Hot Section (Tea, Coffee & Badam Milk)', subtitle: 'Freshly brewed hot drinks to energize your campus breaks', accent: 'accent-hot' }
      }
    },
    {
      id: 'biryani',
      slot: 2,
      number: 'CANTEEN 03',
      name: 'Biryani Point (Food Bite)',
      shortName: 'Food Bite',
      tagline: 'VIGNAN FOOD BITE',
      description: 'Dum & fry biryanis, fried rice, Manchurian, noodles, rolls, and chilled ice creams & kulfi.',
      bannerDesc: 'Official Vignan Food Bite menu — Lunch specials from 12:00 PM (biryanis, fried rice, starters) plus noodles, rolls & ice creams from 2:30 PM.',
      location: 'Main Food Court · Vignan Food Bite (Counter 03)',
      hours: 'Lunch 12:00 PM · Evening Specials 2:30 PM',
      prepTime: '~6–10 mins',
      rating: '4.9',
      open: true,
      featured: false,
      priceRange: '₹20 – ₹220',
      icon: '🍛',
      image: 'images/food-bite-counter.jpg',
      gallery: [
        {
          src: 'images/food-bite-counter.jpg',
          title: 'Biryani Point (Food Bite) Counter',
          subtitle: 'Live counter at Vignan’s Institute of Information Technology',
          contain: false
        },
        {
          src: 'images/food-bite-menu.jpg',
          title: 'Original Food Bite Menu Board',
          subtitle: 'Lunch 12:00 PM · Noodles & Rolls 2:30 PM · Ice Creams & Kulfi',
          contain: true
        }
      ],
      categories: [
        { id: 'all', label: '✦ All Items' },
        { id: 'biryani', label: '🍛 Biryani' },
        { id: 'rice', label: '🍚 Fried Rice' },
        { id: 'starters', label: '🔥 Starters' },
        { id: 'noodles', label: '🍜 Noodles' },
        { id: 'rolls', label: '🌯 Rolls' },
        { id: 'icecreams', label: '🍦 Ice Creams & Kulfi' }
      ]
    }
  ];

  // Canonical menu items — Canteen 01 & 02 preserved; Canteen 03 updated from Vignan Food Bite board
  const ITEMS = [
    // -------- CANTEEN 03: BIRYANI POINT (FOOD BITE) — LUNCH 12:00 PM --------
    {
      id: 1, name: 'Dum Biryani', price: 160, cat: 'biryani', canteenCat: 'biryani',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'LUNCH 12:00 PM',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Classic slow-cooked aromatic dum biryani from Vignan Food Bite.',
      img: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 2, name: 'Fry Biryani', price: 180, cat: 'biryani', canteenCat: 'biryani',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'LUNCH 12:00 PM',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Spiced fry-piece chicken served over fragrant biryani rice.',
      img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 3, name: 'Lolly Pop Biryani', price: 180, cat: 'biryani', canteenCat: 'biryani',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'SPICY PICK',
      popular: false, veg: false, isFood: true, inStock: true,
      desc: 'Crispy chicken lollipop paired with flavourful dum rice.',
      img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 4, name: 'Bone Less Biryani', price: 220, cat: 'biryani', canteenCat: 'biryani',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'MUST TRY',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Rich, flavour-packed boneless chicken biryani.',
      img: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 15, name: 'Veg Fried Rice', price: 70, cat: 'rice', canteenCat: 'rice',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'LUNCH 12:00 PM',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Wok-tossed aromatic rice with crisp mixed vegetables.',
      img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 16, name: 'Egg Fried Rice', price: 80, cat: 'rice', canteenCat: 'rice',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'LUNCH 12:00 PM',
      popular: false, veg: false, isFood: true, inStock: true,
      desc: 'Street-style fried rice tossed with scrambled egg & spices.',
      img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 17, name: 'Chicken Fried Rice', price: 100, cat: 'rice', canteenCat: 'rice',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'POPULAR',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Hot wok-tossed rice with juicy chicken pieces & sauces.',
      img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 18, name: 'Veg Manchurian Fried Rice', price: 100, cat: 'rice', canteenCat: 'rice',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'VEG SPECIAL',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Fried rice loaded with tangy veg Manchurian balls.',
      img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 19, name: 'Chili Chicken', price: 120, cat: 'starters', canteenCat: 'starters',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'SPICY STARTER',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Crispy chicken tossed in fiery garlic-chilli glaze.',
      img: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 20, name: 'Chicken Manchurian', price: 120, cat: 'starters', canteenCat: 'starters',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'STARTER HIT',
      popular: false, veg: false, isFood: true, inStock: true,
      desc: 'Golden chicken bites glazed in savoury Indo-Chinese sauce.',
      img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=85'
    },

    // -------- CANTEEN 03: BIRYANI POINT (FOOD BITE) — 2:30 PM SPECIALS --------
    {
      id: 21, name: 'Veg Noodles', price: 40, cat: 'noodles', canteenCat: 'noodles',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'FROM 2:30 PM',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Pocket-friendly veg noodles tossed hot on the wok.',
      img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 22, name: 'Egg Noodles', price: 50, cat: 'noodles', canteenCat: 'noodles',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'FROM 2:30 PM',
      popular: false, veg: false, isFood: true, inStock: true,
      desc: 'Savory noodles stir-fried with egg and campus spices.',
      img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 23, name: 'Chicken Noodles', price: 70, cat: 'noodles', canteenCat: 'noodles',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'POPULAR · 2:30 PM',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Classic Indo-Chinese chicken noodles served steaming hot.',
      img: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 24, name: 'Veg Manchurian Noodles', price: 70, cat: 'noodles', canteenCat: 'noodles',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'FROM 2:30 PM',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Spicy noodles topped with crispy veg Manchurian.',
      img: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 25, name: 'Veg Manchurian', price: 60, cat: 'starters', canteenCat: 'starters',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'FROM 2:30 PM',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Crispy vegetable balls tossed in tangy garlic soy sauce.',
      img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 26, name: 'Egg Roll', price: 50, cat: 'rolls', canteenCat: 'rolls',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'QUICK ROLL',
      popular: false, veg: false, isFood: true, inStock: true,
      desc: 'Flaky paratha wrap stuffed with spiced egg & crunchy onions.',
      img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 27, name: 'Chicken Roll', price: 70, cat: 'rolls', canteenCat: 'rolls',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'BESTSELLER ROLL',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Loaded chicken tikka wrap with tangy sauce & crisp veggies.',
      img: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=700&q=85'
    },

    // -------- CANTEEN 03: BIRYANI POINT (FOOD BITE) — ICE CREAMS & KULFI --------
    {
      id: 28, name: 'Kulfi', price: 25, cat: 'icecreams', canteenCat: 'icecreams',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'CHILLED TREAT',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Traditional creamy Indian kulfi on a stick.',
      img: 'https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 29, name: 'Vanilla Ice Cream', price: 30, cat: 'icecreams', canteenCat: 'icecreams',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'CLASSIC',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Smooth and chilled classic vanilla scoop.',
      img: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 30, name: 'Pista Ice Cream', price: 40, cat: 'icecreams', canteenCat: 'icecreams',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'ICE CREAM',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Creamy pistachio ice cream with nutty sweetness.',
      img: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 31, name: 'Chocolate Ice Cream', price: 50, cat: 'icecreams', canteenCat: 'icecreams',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'SWEET PICK',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Rich, velvety chocolate ice cream for hot afternoons.',
      img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 32, name: 'Black Currant Ice Cream', price: 40, cat: 'icecreams', canteenCat: 'icecreams',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'FRUITY',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Tangy-sweet black currant swirl ice cream.',
      img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 33, name: 'Butter Scotch Ice Cream', price: 40, cat: 'icecreams', canteenCat: 'icecreams',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'CRUNCHY',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Buttery caramel ice cream with crunchy praline bits.',
      img: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 34, name: 'Kulfi Chocolate', price: 20, cat: 'icecreams', canteenCat: 'icecreams',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'BUDGET COOLER',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Chilled chocolate-flavoured kulfi stick.',
      img: 'https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 35, name: 'Kulfi Butter Scotch', price: 20, cat: 'icecreams', canteenCat: 'icecreams',
      canteenId: 'biryani', shop: 'Biryani Point (Food Bite)', tag: 'BUDGET COOLER',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Mini chilled butter scotch kulfi treat.',
      img: 'https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=700&q=85'
    },

    // -------- CANTEEN 02: MEALS & SHAKES (VIGNAN ANNAPURNA CANTEEN) --------
    // — Meals, Rice, Curries & Omelette —
    {
      id: 5, name: 'Meals', price: 60, cat: 'meals', canteenCat: 'meals',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'DAILY COMFORT',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Filling everyday South Indian campus meals at Annapurna Canteen.',
      img: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 36, name: 'Veg Biriyani', price: 60, cat: 'biryani', canteenCat: 'meals',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'BUDGET PICK',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Fragrant vegetable biriyani served fresh from Vignan’s Canteen.',
      img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 37, name: 'Veg Fried Rice', price: 70, cat: 'rice', canteenCat: 'meals',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'VEG PICK',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Wok-tossed veg fried rice with crisp vegetables and sauces.',
      img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 38, name: 'Egg Fried Rice', price: 80, cat: 'rice', canteenCat: 'meals',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'CAMPUS HIT',
      popular: false, veg: false, isFood: true, inStock: true,
      desc: 'Hot fried rice tossed with scrambled eggs and aromatic spices.',
      img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 6, name: 'Chicken Fried Rice', price: 100, cat: 'rice', canteenCat: 'meals',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'POPULAR',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Wok-tossed rice with chicken and veggies.',
      img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 39, name: 'Egg Curry', price: 25, cat: 'meals', canteenCat: 'meals',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'SIDE CURRY',
      popular: false, veg: false, isFood: true, inStock: true,
      desc: 'Homestyle spiced egg curry, perfect with meals, chapathi or rice.',
      img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 40, name: 'Chicken Curry', price: 60, cat: 'meals', canteenCat: 'meals',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'SPICY CURRY',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Rich Andhra-style chicken curry ideal with parota or meals.',
      img: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 41, name: 'Omelette', price: 20, cat: 'meals', canteenCat: 'meals',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'QUICK BITE',
      popular: false, veg: false, isFood: true, inStock: true,
      desc: 'Freshly cooked onion & green chilli masala omelette.',
      img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=85'
    },

    // — Tiffins & Breakfast —
    {
      id: 42, name: 'Idly', price: 25, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'TIFFIN',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Soft steamed idlies served with coconut chutney & sambar.',
      img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 43, name: 'Sambar Idly', price: 30, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'TIFFIN',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Warm idlies soaked in flavourful tangy South Indian sambar.',
      img: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 44, name: 'Punugu', price: 30, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'ANDHRA CLASSIC',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Crispy golden Andhra punugulu with spicy chutney.',
      img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 45, name: 'Mysore Bonda', price: 30, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'TIFFIN',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Fluffy, crisp golden Mysore bondas with fresh chutney.',
      img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 46, name: 'Vada', price: 30, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'TIFFIN',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Crunchy medu vadas served hot with chutney and sambar.',
      img: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 47, name: 'Plain Dosa', price: 25, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'TIFFIN',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Golden crisp plain dosa with chutney & sambar.',
      img: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 48, name: 'Onion Dosa', price: 35, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'TIFFIN',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Crispy dosa topped with spiced finely chopped onions.',
      img: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 49, name: 'Masala Dosa', price: 35, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'BESTSELLER',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Crispy dosa stuffed with spiced potato masala.',
      img: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 50, name: 'Egg Dosa', price: 40, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'HIGH PROTEIN',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Tawa-roasted dosa layered with spiced egg and pepper.',
      img: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 51, name: 'Puri', price: 30, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'TIFFIN',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Puffy golden puris served with warm potato curry.',
      img: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 52, name: 'Utappam', price: 30, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'TIFFIN',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Soft thick South Indian utappam with chutney & sambar.',
      img: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 53, name: 'Onion Utappam', price: 30, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'TIFFIN',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Soft utappam generously topped with roasted onions.',
      img: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 54, name: 'Chapathi', price: 40, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'SOFT FLATBREAD',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Warm whole-wheat chapathi served with curry.',
      img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 55, name: 'Parota', price: 40, cat: 'tiffins', canteenCat: 'tiffins',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'FLAKY PICK',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Flaky layered tawa parota served hot with curry.',
      img: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=85'
    },

    // — Fast Food Starters —
    {
      id: 56, name: 'Chilli Chicken', price: 120, cat: 'starters', canteenCat: 'starters',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'FAST FOOD',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Fiery Indo-Chinese chilli chicken from Annapurna Fast Food Center.',
      img: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 57, name: 'Chicken 65', price: 120, cat: 'starters', canteenCat: 'starters',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'SPICY HIT',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Crispy deep-fried spicy Chicken 65 with curry leaves.',
      img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 58, name: 'Chicken Manchuria', price: 120, cat: 'starters', canteenCat: 'starters',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'FAST FOOD',
      popular: false, veg: false, isFood: true, inStock: true,
      desc: 'Golden chicken bites tossed in tangy Manchurian sauce.',
      img: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 59, name: 'Veg Manchuria', price: 60, cat: 'starters', canteenCat: 'starters',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'BUDGET STARTER',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Crispy vegetable Manchuria tossed in spicy garlic sauce.',
      img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 60, name: 'Chilli Paneer', price: 120, cat: 'starters', canteenCat: 'starters',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'VEG SPECIAL',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Soft paneer cubes tossed with peppers, garlic & chilli sauce.',
      img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=85'
    },

    // — Noodles —
    {
      id: 7, name: 'Veg Noodles', price: 40, cat: 'noodles', canteenCat: 'noodles',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'QUICK BITE',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Classic noodles tossed with fresh crunchy vegetables.',
      img: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 61, name: 'Egg Noodles', price: 50, cat: 'noodles', canteenCat: 'noodles',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'EVENING PICK',
      popular: false, veg: false, isFood: true, inStock: true,
      desc: 'Hot noodles wok-tossed with egg and street-style spices.',
      img: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 62, name: 'Chicken Noodles', price: 70, cat: 'noodles', canteenCat: 'noodles',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'POPULAR',
      popular: true, veg: false, isFood: true, inStock: true,
      desc: 'Loaded Indo-Chinese chicken noodles served steaming hot.',
      img: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=700&q=85'
    },

    // — SEPARATE SECTION: JUICES, MOCKTAILS & SHAKES —
    {
      id: 63, name: 'Any Juice', price: 30, cat: 'juices', canteenCat: 'juices',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'FRESH JUICE',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Chilled seasonal fresh fruit juice — pick your favourite flavour at the counter.',
      img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 64, name: 'Any Mocktail', price: 50, cat: 'juices', canteenCat: 'juices',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'MOCKTAIL',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Refreshing mint, citrus & berry mocktail cooler.',
      img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 65, name: 'Any Milkshake', price: 60, cat: 'juices', canteenCat: 'juices',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'MILKSHAKE',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Thick, chilled creamy milkshake in your choice of flavour.',
      img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 8, name: 'Chocolate Shake', price: 70, cat: 'juices', canteenCat: 'juices',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'SWEET TREAT',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Creamy chocolate goodness.',
      img: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 9, name: 'Mango Shake', price: 60, cat: 'juices', canteenCat: 'juices',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'FRUITY',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'A chilled mango favourite.',
      img: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 10, name: 'Vanilla Shake', price: 60, cat: 'juices', canteenCat: 'juices',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'CLASSIC',
      popular: false, veg: true, isFood: true, inStock: true,
      desc: 'Smooth, cool and creamy.',
      img: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=700&q=85'
    },

    // — SEPARATE SECTION: HOT BEVERAGES —
    {
      id: 66, name: 'Tea', price: 10, cat: 'hot', canteenCat: 'hot',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'HOT DRINK',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Piping hot campus chai to power you through lectures.',
      img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 67, name: 'Coffee', price: 15, cat: 'hot', canteenCat: 'hot',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'HOT DRINK',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Hot, frothy South Indian-style campus filter coffee.',
      img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 68, name: 'Badam Milk', price: 25, cat: 'hot', canteenCat: 'hot',
      canteenId: 'meals', shop: 'Meals & Shakes (Annapurna)', tag: 'HOT SPECIAL',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'Warm saffron-kissed almond milk topped with nutty sweetness.',
      img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=85'
    },
    // -------- CANTEEN 01: STATIONERY & XEROX (VIGNAN STORE) --------
    // — 1st Year B.Tech 2026-27 Engineering & Drawing Kit —
    {
      id: 69, name: 'Casio Scientific Calculator', price: 1400, cat: 'stationery', canteenCat: 'engineering',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'B.TECH ESSENTIAL',
      popular: true, veg: true, isFood: false, inStock: true,
      desc: 'Official Casio scientific calculator for 1st Year B.Tech exams & labs.',
      img: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 70, name: 'Mini Drafter', price: 550, cat: 'stationery', canteenCat: 'engineering',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'DRAWING KIT',
      popular: true, veg: true, isFood: false, inStock: true,
      desc: 'Engineering drawing mini drafter with clamp & scale.',
      img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 71, name: 'Set Square', price: 70, cat: 'stationery', canteenCat: 'engineering',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'DRAWING KIT',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: 'Precision clear set square pair for engineering drawing sheets.',
      img: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 72, name: 'Drawing Chart Box', price: 130, cat: 'stationery', canteenCat: 'engineering',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'DRAWING KIT',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: 'Protective cylindrical tube/box to carry rolled drawing sheets.',
      img: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 73, name: 'Drawing Clips', price: 35, cat: 'stationery', canteenCat: 'engineering',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'DRAWING KIT',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: 'Sturdy metal clips to secure drawing sheets on the board.',
      img: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 74, name: 'Compass', price: 25, cat: 'stationery', canteenCat: 'engineering',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'DRAWING KIT',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: 'Smooth geometry compass for accurate arcs & circles.',
      img: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 75, name: 'Pro Circle', price: 25, cat: 'stationery', canteenCat: 'engineering',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'DRAWING KIT',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: 'Multi-size circle & angle template stencil for drafting.',
      img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 76, name: 'Protractor', price: 6, cat: 'stationery', canteenCat: 'engineering',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'DRAWING KIT',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: 'Clear 180° protractor for angle measurement.',
      img: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 77, name: 'Long Scale', price: 15, cat: 'stationery', canteenCat: 'engineering',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'DRAWING KIT',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: '30 cm transparent long ruler scale.',
      img: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 78, name: 'Drawing Sheets (5 Pack)', price: 50, cat: 'stationery', canteenCat: 'engineering',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'PACK OF 5',
      popular: true, veg: true, isFood: false, inStock: true,
      desc: 'Set of 5 thick engineering drawing sheets.',
      img: 'https://images.unsplash.com/photo-1568205612837-0179d6e5a2a0?auto=format&fit=crop&w=700&q=85'
    },

    // — Everyday Stationery, Books & Xerox —
    {
      id: 79, name: 'Pen Pencil', price: 10, cat: 'stationery', canteenCat: 'stationery',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'EVERYDAY PICK',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: '0.5mm / 0.7mm mechanical clutch pen pencil.',
      img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 80, name: 'Leads (Mechanical Pencil)', price: 5, cat: 'stationery', canteenCat: 'stationery',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'REFILL',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: 'Fine graphite lead refill pack for mechanical pen pencils.',
      img: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 81, name: 'Eraser', price: 3, cat: 'stationery', canteenCat: 'stationery',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'EVERYDAY PICK',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: 'Soft dust-free eraser for clean drawing & notes.',
      img: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 82, name: 'Sharpener', price: 3, cat: 'stationery', canteenCat: 'stationery',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'EVERYDAY PICK',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: 'Compact blade sharpener for drawing & writing pencils.',
      img: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 83, name: 'Pencils Set (H, 2H, 2B, HB)', price: 28, cat: 'stationery', canteenCat: 'stationery',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'DRAWING SET',
      popular: true, veg: true, isFood: false, inStock: true,
      desc: 'Graded engineering drawing pencil set: H, 2H, 2B & HB.',
      img: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 11, name: 'Notebook', price: 50, cat: 'stationery', canteenCat: 'stationery',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'STUDENT ESSENTIAL',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: 'Ready for your next big idea.',
      img: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 84, name: 'Record Books (3 Pack)', price: 300, cat: 'stationery', canteenCat: 'stationery',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'LAB ESSENTIAL',
      popular: true, veg: true, isFood: false, inStock: true,
      desc: 'Set of 3 official VIIT lab record books.',
      img: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 12, name: 'Pen', price: 10, cat: 'stationery', canteenCat: 'stationery',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'EVERYDAY PICK',
      popular: false, veg: true, isFood: false, inStock: true,
      desc: 'A smooth everyday writing pen.',
      img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 13, name: 'Xerox / Printout', price: 2, cat: 'stationery', canteenCat: 'stationery',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'WA: 9502497578',
      popular: true, veg: true, isFood: false, inStock: true,
      desc: 'Black & white print per page. Send PDFs on WhatsApp: 9502497578.',
      img: 'https://images.unsplash.com/photo-1568205612837-0179d6e5a2a0?auto=format&fit=crop&w=700&q=85'
    },
    {
      id: 14, name: 'Masala Chips', price: 20, cat: 'snacks', canteenCat: 'snacks',
      canteenId: 'stationery', shop: 'Stationery & Xerox (Vignan Store)', tag: 'CRUNCH TIME',
      popular: true, veg: true, isFood: true, inStock: true,
      desc: 'A crunchy snack between classes.',
      img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85'
    }
  ];

  const ORDER_STAGES = [
    { key: 'placed', label: 'Order Placed', icon: '📝' },
    { key: 'accepted', label: 'Order Accepted', icon: '✅' },
    { key: 'preparing', label: 'Preparing', icon: '👨‍🍳' },
    { key: 'ready', label: 'Ready for Pickup', icon: '🔔' },
    { key: 'collected', label: 'Collected', icon: '🎉' }
  ];

  const STORAGE_KEYS = {
    cart: 'bitehub_cart_v2',
    student: 'bitehub_student_v2',
    orders: 'bitehub_orders_v2'
  };

  /* ---------------- 2. STATE ---------------- */
  const state = {
    view: 'home',
    activeCanteenId: null,
    homeCat: 'all',
    homeFilter: 'all',
    canteenCat: 'all',
    canteenFilter: 'all',
    cart: loadJSON(STORAGE_KEYS.cart, {}),
    student: loadJSON(STORAGE_KEYS.student, null),
    orders: loadJSON(STORAGE_KEYS.orders, []),
    pendingSwitchItemId: null,
    activePassOrder: null,
    autoPlayTimers: {}
  };

  /* ---------------- 3. HELPERS ---------------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const rupee = (n) => '₹' + Number(n).toLocaleString('en-IN');

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function getCanteen(id) {
    return CANTEENS.find((c) => c.id === id) || null;
  }

  function getItem(id) {
    return ITEMS.find((x) => x.id === Number(id)) || null;
  }

  function getCartCanteenId() {
    const firstId = Object.keys(state.cart)[0];
    if (!firstId) return null;
    const item = getItem(firstId);
    return item ? item.canteenId : null;
  }

  function getCartCount() {
    return Object.values(state.cart).reduce((sum, qty) => sum + Number(qty || 0), 0);
  }

  function getCartTotal() {
    return Object.entries(state.cart).reduce((sum, [id, qty]) => {
      const item = getItem(id);
      return item ? sum + item.price * qty : sum;
    }, 0);
  }

  // Pretty SVG fallback image generator for missing/offline photos
  function buildFallbackSVG(title = 'BITE HUB', icon = '🍽️') {
    const safeTitle = esc(String(title).slice(0, 22));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FF8A4C"/>
          <stop offset="100%" stop-color="#E95420"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#g)"/>
      <circle cx="520" cy="80" r="110" fill="rgba(255,255,255,0.12)"/>
      <circle cx="80" cy="340" r="130" fill="rgba(255,255,255,0.10)"/>
      <text x="300" y="185" text-anchor="middle" font-size="88">${icon}</text>
      <text x="300" y="258" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="28" fill="#FFFFFF">${safeTitle}</text>
      <text x="300" y="290" text-anchor="middle" font-family="Poppins, sans-serif" font-size="14" fill="rgba(255,255,255,0.85)">BITE HUB · VIIT CAMPUS</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function applyFallback(imgEl) {
    if (!imgEl || imgEl.dataset.fallbackApplied) return;
    imgEl.dataset.fallbackApplied = '1';
    const title = imgEl.dataset.fallbackTitle || imgEl.alt || 'BITE HUB';
    const icon = imgEl.dataset.fallbackIcon || '🍽️';
    imgEl.src = buildFallbackSVG(title, icon);
  }

  // Global error handler for any broken image (capture phase because img errors don't bubble)
  document.addEventListener('error', (e) => {
    if (e.target && e.target.tagName === 'IMG') {
      applyFallback(e.target);
    }
  }, true);

  function showToast(message, type = 'info') {
    const stack = $('#toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    const icon = type === 'success' ? '✓' : type === 'warn' ? '!' : '🍊';
    el.innerHTML = `<span>${icon}</span><span>${esc(message)}</span>`;
    stack.appendChild(el);
    setTimeout(() => {
      el.classList.add('leaving');
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  function toggleModal(id, show = true) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle('show', show);
    document.body.style.overflow = show || $('#drawer').classList.contains('open') ? 'hidden' : '';
  }

  function toggleCartDrawer(show = true) {
    const drawer = $('#drawer');
    const shade = $('#shade');
    drawer.classList.toggle('open', show);
    shade.classList.toggle('show', show);
    const anyModal = $$('.modal-wrap.show').length > 0;
    document.body.style.overflow = show || anyModal ? 'hidden' : '';
  }

  function toggleMobileMenu(force) {
    const nav = $('#mobileNav');
    const btn = $('#menuToggle');
    const open = typeof force === 'boolean' ? force : !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }

  /* ---------------- 4. NAVIGATION / VIEWS ---------------- */
  function setView(viewName, options = {}) {
    state.view = viewName;
    $$('.view').forEach((v) => v.classList.toggle('active', v.dataset.view === viewName));

    // Update nav active states
    $$('.nav-link, .mobile-nav-link').forEach((link) => {
      const target = link.dataset.nav;
      const isActive =
        (viewName === 'home' && target === 'home' && !options.scrollTo) ||
        (viewName === 'canteen' && target === 'canteens') ||
        (viewName === 'orders' && target === 'orders') ||
        (viewName === 'profile' && target === 'profile') ||
        (viewName === 'home' && options.scrollTo === 'canteens' && target === 'canteens');
      link.classList.toggle('active', isActive);
    });

    toggleMobileMenu(false);

    if (viewName === 'orders') renderOrders();
    if (viewName === 'profile') renderProfile();

    if (options.scrollTo) {
      setTimeout(() => {
        const targetEl = document.getElementById(options.scrollTo);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    observeReveals();
  }

  function openCanteen(canteenId) {
    const canteen = getCanteen(canteenId);
    if (!canteen) return;
    state.activeCanteenId = canteenId;
    state.canteenCat = 'all';
    state.canteenFilter = 'all';
    const searchInput = $('#canteenSearch');
    if (searchInput) searchInput.value = '';
    $('#clearCanteenSearch')?.classList.add('hidden');
    $$('#canteenFilterChips .chip').forEach((c) => c.classList.toggle('selected', c.dataset.cfilter === 'all'));

    renderCanteenPage(canteen);
    setView('canteen');
  }

  /* ---------------- 5. THREE OVERLAPPING CANTEEN PANELS ---------------- */
  function renderCanteenPanels() {
    const stage = $('#canteenPanelsStage');
    if (!stage) return;

    stage.innerHTML = CANTEENS.map((c) => {
      const itemCount = ITEMS.filter((i) => i.canteenId === c.id).length;
      return `
        <button
          type="button"
          class="canteen-panel"
          data-canteen-id="${c.id}"
          data-slot="${c.slot}"
          aria-label="Open ${esc(c.number)} ${esc(c.name)} menu"
        >
          <img
            class="panel-img"
            src="${c.image}"
            alt="${esc(c.name)}"
            loading="lazy"
            data-fallback-title="${esc(c.name)}"
            data-fallback-icon="${c.icon}"
          >
          <div class="panel-overlay"></div>
          <div class="panel-shine"></div>
          <div class="panel-content">
            <div class="panel-top">
              <span class="panel-num">${esc(c.number)}</span>
              ${c.featured
                ? '<span class="panel-featured-tag">★ MOST POPULAR</span>'
                : `<span class="panel-open-pill">${c.open ? 'OPEN' : 'CLOSED'}</span>`}
            </div>
            <div class="panel-bottom">
              <span class="panel-tagline">${esc(c.tagline)}</span>
              <h3>${esc(c.name)}</h3>
              <p class="panel-desc">${esc(c.description)}</p>
              <div class="panel-meta-row">
                <span class="panel-meta">⏱ ${esc(c.prepTime)}</span>
                <span class="panel-meta">🍽 ${itemCount} items</span>
                <span class="panel-meta">★ ${esc(c.rating)}</span>
              </div>
              <div class="panel-cta">
                <span>Explore Menu (${esc(c.priceRange)})</span>
                <span class="panel-cta-arrow">→</span>
              </div>
            </div>
          </div>
        </button>
      `;
    }).join('');

    // 3D Focus / Recede hover & keyboard interaction
    const panels = $$('.canteen-panel');
    const activate = (panel) => {
      stage.classList.add('has-active');
      panels.forEach((p) => p.classList.toggle('is-active', p === panel));
    };
    const reset = () => {
      stage.classList.remove('has-active');
      panels.forEach((p) => p.classList.remove('is-active'));
    };

    panels.forEach((panel) => {
      panel.addEventListener('mouseenter', () => activate(panel));
      panel.addEventListener('focus', () => activate(panel));
      panel.addEventListener('blur', reset);
      panel.addEventListener('click', () => openCanteen(panel.dataset.canteenId));
    });
    stage.addEventListener('mouseleave', reset);
  }

  /* ---------------- 6. FOOD CARD TEMPLATE ---------------- */
  function buildFoodCardHTML(item, showCanteenBadge = true) {
    const qty = state.cart[item.id] || 0;
    const isOut = !item.inStock;
    const dietBadge = item.isFood
      ? `<span class="diet-mark"><span class="fssai ${item.veg ? 'veg' : 'nonveg'}" title="${item.veg ? 'Vegetarian' : 'Non-Vegetarian'}"></span>${item.veg ? 'Veg' : 'Non-Veg'}</span>`
      : `<span class="stationery-dot">Stationery</span>`;

    const actionHTML = isOut
      ? `<button type="button" class="add-btn" disabled>OUT OF STOCK</button>`
      : qty > 0
        ? `<div class="card-stepper">
            <button type="button" data-qty="${item.id}" data-d="-1" aria-label="Decrease quantity">−</button>
            <span>${qty}</span>
            <button type="button" data-qty="${item.id}" data-d="1" aria-label="Increase quantity">+</button>
          </div>`
        : `<button type="button" class="add-btn" data-add="${item.id}">ADD +</button>`;

    const fallbackIcon =
      item.cat === 'drinks' || item.cat === 'juices' ? '🧃'
        : item.cat === 'hot' ? '☕'
        : item.cat === 'tiffins' ? '🥞'
        : item.cat === 'biryani' ? '🍛'
        : item.cat === 'rice' ? '🍚'
        : item.cat === 'noodles' ? '🍜'
        : item.cat === 'starters' ? '🔥'
        : item.cat === 'rolls' ? '🌯'
        : item.cat === 'icecreams' ? '🍦'
        : item.cat === 'stationery' ? '📚'
        : item.cat === 'snacks' ? '🍟'
        : '🍱';

    return `
      <article class="food-card ${isOut ? 'out-of-stock' : ''}">
        <div class="food-pic">
          <img
            src="${item.img}"
            alt="${esc(item.name)}"
            loading="lazy"
            data-fallback-title="${esc(item.name)}"
            data-fallback-icon="${fallbackIcon}"
          >
          <span class="food-tag">${esc(item.tag)}</span>
          <span class="stock-badge ${isOut ? 'out' : 'in'}">${isOut ? 'Unavailable' : 'Available'}</span>
          ${isOut ? '<div class="sold-out-overlay"><span>OUT OF STOCK</span></div>' : ''}
        </div>
        <div class="food-body">
          <div class="food-meta-top">
            ${dietBadge}
            ${showCanteenBadge ? `<span class="food-canteen-pill">${esc(item.shop)}</span>` : ''}
          </div>
          <h3>${esc(item.name)}</h3>
          <p class="food-desc">${esc(item.desc)}</p>
          <div class="food-footer">
            <div class="food-price">
              ${rupee(item.price)}
              ${item.name.includes('Printout') ? '<small>per page</small>' : ''}
            </div>
            ${actionHTML}
          </div>
        </div>
      </article>
    `;
  }

  /* ---------------- 7. HOME GLOBAL MENU ---------------- */
  function renderHomeMenu() {
    const grid = $('#foodgrid');
    if (!grid) return;
    const q = ($('#search')?.value || '').toLowerCase().trim();
    $('#clearSearchBtn')?.classList.toggle('hidden', !q);

    const found = ITEMS.filter((item) => {
      const matchCat = state.homeCat === 'all' || item.cat === state.homeCat;
      const matchQ = !q || `${item.name} ${item.shop} ${item.cat} ${item.desc}`.toLowerCase().includes(q);
      const matchFilter =
        state.homeFilter === 'all' ||
        (state.homeFilter === 'popular' && item.popular) ||
        (state.homeFilter === 'veg' && item.isFood && item.veg) ||
        (state.homeFilter === 'nonveg' && item.isFood && !item.veg) ||
        (state.homeFilter === 'under100' && item.price < 100) ||
        (state.homeFilter === 'instock' && item.inStock);
      return matchCat && matchQ && matchFilter;
    });

    $('#result').textContent = `Showing ${found.length} of ${ITEMS.length} campus ${found.length === 1 ? 'item' : 'items'}`;
    grid.innerHTML = found.length
      ? found.map((item) => buildFoodCardHTML(item, true)).join('')
      : `<div class="empty-state-box" style="grid-column:1/-1;">
          <div class="empty-icon">🔍</div>
          <h3>No matching items found</h3>
          <p>Try another keyword or clear your filters to browse all three canteens.</p>
          <button type="button" class="btn btn-primary" id="inlineResetBtn">Show All Items</button>
        </div>`;

    $('#inlineResetBtn')?.addEventListener('click', resetHomeFilters);
  }

  function resetHomeFilters() {
    state.homeCat = 'all';
    state.homeFilter = 'all';
    if ($('#search')) $('#search').value = '';
    $$('#homeCategoryPills .pill').forEach((p) => p.classList.toggle('active', p.dataset.cat === 'all'));
    $$('#homeFilterChips .chip').forEach((c) => c.classList.toggle('selected', c.dataset.filter === 'all'));
    renderHomeMenu();
  }

  /* ---------------- 8. INDIVIDUAL CANTEEN PAGE ---------------- */
  function renderCanteenPage(canteen) {
    // Switcher pills
    $('#canteenSwitcher').innerHTML = CANTEENS.map((c) => `
      <button type="button" class="switch-pill ${c.id === canteen.id ? 'active' : ''}" data-open-canteen="${c.id}">
        ${esc(c.number.replace('CANTEEN ', ''))} · ${esc(c.name)}
      </button>
    `).join('');

    // Banner
    const totalCount = ITEMS.filter((i) => i.canteenId === canteen.id).length;
    $('#canteenBanner').innerHTML = `
      <img
        src="${canteen.image}"
        alt="${esc(canteen.name)}"
        data-fallback-title="${esc(canteen.name)}"
        data-fallback-icon="${canteen.icon}"
      >
      <div class="canteen-banner-overlay"></div>
      <div class="canteen-banner-body">
        <div>
          <span class="canteen-banner-tag">${esc(canteen.number)} · ${esc(canteen.tagline)} · ● ${canteen.open ? 'OPEN NOW' : 'CLOSED'}</span>
          <h1>${esc(canteen.name)}</h1>
          <p>${esc(canteen.bannerDesc)}</p>
        </div>
        <div class="canteen-banner-stats">
          <div class="cb-stat"><strong>★ ${esc(canteen.rating)}</strong><small>Student Rating</small></div>
          <div class="cb-stat"><strong>${esc(canteen.prepTime)}</strong><small>Avg. Prep Time</small></div>
          <div class="cb-stat"><strong>${totalCount} Items</strong><small>Dedicated Menu</small></div>
        </div>
      </div>
    `;

    // Optional WhatsApp Printouts Banner (Vignan Store)
    const printsEl = $('#canteenPrintsCard');
    if (printsEl) {
      if (canteen.printPhone) {
        printsEl.classList.remove('hidden');
        printsEl.innerHTML = `
          <div class="prints-info">
            <div class="prints-icon">🖨️</div>
            <div>
              <small>FOR XEROX &amp; PRINTOUTS · SEND FILES ON WHATSAPP</small>
              <strong>+91 ${esc(canteen.printPhone)}</strong>
              <span>Send your PDFs / assignments on WhatsApp and pick them up at Vignan Store!</span>
            </div>
          </div>
          <div class="prints-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="copyPrintNumBtn">Copy Number</button>
            <a class="btn btn-whatsapp btn-sm" href="https://wa.me/91${esc(canteen.printPhone)}" target="_blank" rel="noopener noreferrer">
              Open WhatsApp ↗
            </a>
          </div>
        `;
        $('#copyPrintNumBtn')?.addEventListener('click', () => {
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(canteen.printPhone).then(
              () => showToast(`Copied ${canteen.printPhone}`, 'success'),
              () => showToast(`Prints WhatsApp: ${canteen.printPhone}`)
            );
          } else {
            showToast(`Prints WhatsApp: ${canteen.printPhone}`);
          }
        });
      } else {
        printsEl.classList.add('hidden');
        printsEl.innerHTML = '';
      }
    }

    // Optional real canteen photos & original menu board gallery
    const galleryEl = $('#canteenGallery');
    if (galleryEl) {
      if (Array.isArray(canteen.gallery) && canteen.gallery.length) {
        galleryEl.classList.remove('hidden');
        galleryEl.innerHTML = `
          <div class="gallery-head">
            <h3>📸 Inside ${esc(canteen.name)}</h3>
            <small>Tap any photo to zoom in &amp; view full size</small>
          </div>
          <div class="gallery-grid ${canteen.gallery.length > 2 ? 'multi-photo' : ''}">
            ${canteen.gallery.map((g, idx) => `
              <button type="button" class="gallery-card" data-lightbox-idx="${idx}" aria-label="View ${esc(g.title)} full size">
                <div class="gallery-card-media ${g.contain ? 'contain-photo' : ''}">
                  <img
                    src="${esc(g.src)}"
                    alt="${esc(g.title)}"
                    loading="lazy"
                    data-fallback-title="${esc(g.title)}"
                    data-fallback-icon="${canteen.icon}"
                  >
                  <span class="gallery-zoom-pill">🔍 View Full</span>
                </div>
                <div class="gallery-card-caption">
                  <strong>${esc(g.title)}</strong>
                  <span>${esc(g.subtitle)}</span>
                </div>
              </button>
            `).join('')}
          </div>
        `;
      } else {
        galleryEl.classList.add('hidden');
        galleryEl.innerHTML = '';
      }
    }

    // Category tabs scoped strictly to this canteen
    $('#canteenCategoryTabs').innerHTML = canteen.categories.map((cat) => `
      <button type="button" class="pill ${state.canteenCat === cat.id ? 'active' : ''}" data-ccat="${cat.id}">
        ${esc(cat.label)}
      </button>
    `).join('');

    $('#canteenIsolationNote').innerHTML = `
      <span>🛡️</span>
      <span>Dedicated Menu: Showing <strong>only</strong> products belonging to <strong>${esc(canteen.number)} – ${esc(canteen.name)}</strong> (${esc(canteen.location)} · ${esc(canteen.hours)}).</span>
    `;

    renderCanteenMenuItems();
  }

  function renderCanteenMenuItems() {
    const canteen = getCanteen(state.activeCanteenId);
    const grid = $('#canteenFoodGrid');
    if (!canteen || !grid) return;

    const q = ($('#canteenSearch')?.value || '').toLowerCase().trim();
    $('#clearCanteenSearch')?.classList.toggle('hidden', !q);

    // STRICT isolation: only items matching canteen.id can ever render here
    const scopedItems = ITEMS.filter((item) => item.canteenId === canteen.id);

    const found = scopedItems.filter((item) => {
      const matchCat = state.canteenCat === 'all' || item.canteenCat === state.canteenCat;
      const matchQ = !q || `${item.name} ${item.desc} ${item.tag}`.toLowerCase().includes(q);
      const matchFilter =
        state.canteenFilter === 'all' ||
        (state.canteenFilter === 'popular' && item.popular) ||
        (state.canteenFilter === 'veg' && item.isFood && item.veg) ||
        (state.canteenFilter === 'nonveg' && item.isFood && !item.veg) ||
        (state.canteenFilter === 'under100' && item.price < 100);
      return matchCat && matchQ && matchFilter;
    });

    $('#canteenResultCount').textContent = `Showing ${found.length} of ${scopedItems.length} ${canteen.name} items`;

    if (!found.length) {
      grid.innerHTML = `<div class="empty-state-box">
          <div class="empty-icon">🍽️</div>
          <h3>No matches in ${esc(canteen.name)}</h3>
          <p>Try clearing your filter or search query inside this canteen.</p>
          <button type="button" class="btn btn-primary" id="resetCanteenFiltersBtn">Reset Filters</button>
        </div>`;
      $('#resetCanteenFiltersBtn')?.addEventListener('click', () => {
        state.canteenCat = 'all';
        state.canteenFilter = 'all';
        $('#canteenSearch').value = '';
        $$('#canteenCategoryTabs .pill').forEach((p) => p.classList.toggle('active', p.dataset.ccat === 'all'));
        $$('#canteenFilterChips .chip').forEach((c) => c.classList.toggle('selected', c.dataset.cfilter === 'all'));
        renderCanteenMenuItems();
      });
      return;
    }

    // Separate visual sections for canteens with groupedSections (keeps Juices & Hot distinct!)
    if (canteen.groupedSections && canteen.sectionMeta) {
      const orderKeys = state.canteenCat === 'all'
        ? Object.keys(canteen.sectionMeta)
        : [state.canteenCat];

      grid.innerHTML = orderKeys.map((key) => {
        const groupItems = found.filter((it) => it.canteenCat === key);
        if (!groupItems.length) return '';
        const meta = canteen.sectionMeta[key] || { icon: '🍽️', title: key, subtitle: '', accent: '' };
        return `
          <section class="menu-group-section" id="group-${esc(key)}">
            <div class="menu-group-header ${meta.accent || ''}">
              <div class="menu-group-title">
                <span class="menu-group-icon">${meta.icon}</span>
                <div>
                  <h3>${esc(meta.title)}</h3>
                  ${meta.subtitle ? `<p>${esc(meta.subtitle)}</p>` : ''}
                </div>
              </div>
              <span class="menu-group-count">${groupItems.length} ${groupItems.length === 1 ? 'item' : 'items'}</span>
            </div>
            <div class="food-grid">
              ${groupItems.map((item) => buildFoodCardHTML(item, false)).join('')}
            </div>
          </section>
        `;
      }).join('');
    } else {
      grid.innerHTML = `<div class="food-grid">${found.map((item) => buildFoodCardHTML(item, false)).join('')}</div>`;
    }
  }

  /* ---------------- 9. CART LOGIC ---------------- */
  function addToCart(itemId, skipSwitchCheck = false) {
    const item = getItem(itemId);
    if (!item) return;
    if (!item.inStock) {
      showToast(`${item.name} is currently out of stock.`, 'warn');
      return;
    }

    const currentCanteenId = getCartCanteenId();
    if (!skipSwitchCheck && currentCanteenId && currentCanteenId !== item.canteenId) {
      const currentCanteen = getCanteen(currentCanteenId);
      const targetCanteen = getCanteen(item.canteenId);
      state.pendingSwitchItemId = item.id;
      $('#replaceCartMsg').innerHTML = `
        Your cart currently has items from <strong>${esc(currentCanteen?.name || 'another canteen')}</strong>.
        To keep each QR pickup token mapped to one counter, please switch your cart to
        <strong>${esc(targetCanteen?.name || item.shop)}</strong>.
      `;
      $('#confirmReplaceCartBtn').textContent = `Clear & Switch to ${targetCanteen?.shortName || 'New Canteen'}`;
      toggleModal('replaceCartModal', true);
      return;
    }

    state.cart[item.id] = (state.cart[item.id] || 0) + 1;
    saveJSON(STORAGE_KEYS.cart, state.cart);
    bumpCartBadge();
    refreshAllUI();
    showToast(`${item.name} added to cart`, 'success');
  }

  function changeQty(itemId, delta) {
    const id = String(itemId);
    if (!state.cart[id]) return;
    state.cart[id] += Number(delta);
    if (state.cart[id] <= 0) {
      delete state.cart[id];
      showToast('Item removed from cart');
    }
    saveJSON(STORAGE_KEYS.cart, state.cart);
    refreshAllUI();
  }

  function removeFromCart(itemId) {
    const item = getItem(itemId);
    delete state.cart[String(itemId)];
    saveJSON(STORAGE_KEYS.cart, state.cart);
    refreshAllUI();
    if (item) showToast(`${item.name} removed`);
  }

  function clearCart() {
    state.cart = {};
    saveJSON(STORAGE_KEYS.cart, state.cart);
    refreshAllUI();
    showToast('Cart cleared');
  }

  function bumpCartBadge() {
    const btn = $('#cartBtn');
    if (!btn) return;
    btn.classList.remove('bump');
    void btn.offsetWidth; // restart animation cleanly
    btn.classList.add('bump');
  }

  function renderCart() {
    const count = getCartCount();
    const total = getCartTotal();
    const canteenId = getCartCanteenId();
    const canteen = getCanteen(canteenId);

    $('#count').textContent = count;
    $('#drawerCount').textContent = count;
    $('#total').textContent = rupee(total);
    $('#pay').textContent = rupee(total);

    // Order count badge in navbar
    const activeOrders = state.orders.filter((o) => o.stage < 4).length;
    $('#navOrderCount').textContent = activeOrders;
    $('#navOrderCount').classList.toggle('hidden', activeOrders === 0);
    $('#mobileOrderCount').textContent = activeOrders;
    $('#mobileOrderCount').classList.toggle('hidden', activeOrders === 0);

    // Floating quick cart bar
    const fcb = $('#floatingCartBar');
    if (count > 0 && canteen) {
      fcb.classList.remove('hidden');
      $('#fcbItems').textContent = `${count} ${count === 1 ? 'item' : 'items'} in cart`;
      $('#fcbCanteen').textContent = `${canteen.number} · ${canteen.name}`;
      $('#fcbTotal').textContent = rupee(total);
    } else {
      fcb.classList.add('hidden');
    }

    // Canteen strip inside cart drawer
    const strip = $('#cartCanteenStrip');
    if (canteen && count > 0) {
      strip.classList.remove('hidden');
      $('#cartCanteenBadge').textContent = `${canteen.icon} ${canteen.number} · ${canteen.name}`;
    } else {
      strip.classList.add('hidden');
    }

    // Cart item rows
    const container = $('#cartItems');
    if (!count) {
      container.innerHTML = `
        <div class="cart-empty">
          <span>🛍️</span>
          <strong>Your cart is empty</strong>
          <p>Explore our three VIIT canteens and add your favourites!</p>
        </div>
      `;
      return;
    }

    container.innerHTML = Object.entries(state.cart).map(([id, qty]) => {
      const item = getItem(id);
      if (!item) return '';
      const lineTotal = item.price * qty;
      return `
        <div class="cart-row">
          <img
            src="${item.img}"
            alt="${esc(item.name)}"
            data-fallback-title="${esc(item.name)}"
            data-fallback-icon="🍽️"
          >
          <div class="cart-row-info">
            <strong>${esc(item.name)}</strong>
            <span class="cart-row-canteen">${esc(item.shop)}</span>
            <span class="cart-row-unit">${rupee(item.price)} × ${qty}</span>
          </div>
          <div class="cart-row-right">
            <span class="cart-row-total">${rupee(lineTotal)}</span>
            <div class="cart-row-controls">
              <div class="qty-box">
                <button type="button" data-qty="${item.id}" data-d="-1" aria-label="Decrease">−</button>
                <span>${qty}</span>
                <button type="button" data-qty="${item.id}" data-d="1" aria-label="Increase">+</button>
              </div>
              <button type="button" class="remove-btn" data-remove="${item.id}" title="Remove item" aria-label="Remove item">✕</button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function refreshAllUI() {
    renderCart();
    renderHomeMenu();
    if (state.view === 'canteen' && state.activeCanteenId) {
      renderCanteenMenuItems();
    }
    updateHeaderProfile();
  }

  /* ---------------- 10. STUDENT PROFILE ---------------- */
  function updateHeaderProfile() {
    const label = $('#loginBtnLabel');
    const avatar = $('#avatarMini');
    if (state.student) {
      const first = state.student.name.split(' ')[0];
      label.textContent = first;
      avatar.textContent = first.charAt(0).toUpperCase();
    } else {
      label.textContent = 'Sign in';
      avatar.textContent = '👤';
    }
  }

  function renderProfile() {
    const container = $('#profileContainer');
    if (!container) return;

    if (!state.student) {
      container.innerHTML = `
        <div class="empty-state-box">
          <div class="empty-icon">🎓</div>
          <h3>No student signed in yet</h3>
          <p>Sign in with your demo student details so your name and VIIT PIN appear on receipts and pickup tokens.</p>
          <button type="button" class="btn btn-primary" id="profileSignInBtn">Sign In to BITE HUB →</button>
        </div>
      `;
      $('#profileSignInBtn')?.addEventListener('click', () => toggleModal('loginModal', true));
      return;
    }

    const totalOrders = state.orders.length;
    const totalSpent = state.orders.reduce((s, o) => s + o.total, 0);
    const favCounts = {};
    state.orders.forEach((o) => {
      favCounts[o.canteenName] = (favCounts[o.canteenName] || 0) + 1;
    });
    const favCanteen = Object.entries(favCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Explore more!';

    container.innerHTML = `
      <div class="profile-card">
        <div class="profile-header">
          <div class="profile-avatar-lg">${esc(state.student.name.charAt(0).toUpperCase())}</div>
          <div class="profile-info">
            <h3>${esc(state.student.name)}</h3>
            <p>VIIT PIN: <strong>${esc(state.student.pin)}</strong> · Mobile: <strong>+91 ${esc(state.student.phone)}</strong></p>
            <p style="font-size:0.74rem;margin-top:4px;">Local demo profile · No server authentication used</p>
          </div>
        </div>

        <div class="profile-stats-grid">
          <div class="p-stat-box">
            <strong>${totalOrders}</strong>
            <span>Demo Orders Placed</span>
          </div>
          <div class="p-stat-box">
            <strong>${rupee(totalSpent)}</strong>
            <span>Total Demo Value</span>
          </div>
          <div class="p-stat-box">
            <strong style="font-size:1.15rem;">${esc(favCanteen)}</strong>
            <span>Top Canteen</span>
          </div>
        </div>

        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="editProfileBtn">Edit Details</button>
          <button type="button" class="btn btn-secondary" id="profileOrdersBtn">View My Orders</button>
          <button type="button" class="btn btn-ghost" id="signOutBtn">Sign Out</button>
        </div>
      </div>
    `;

    $('#editProfileBtn')?.addEventListener('click', () => {
      $('#studentName').value = state.student.name;
      $('#pin').value = state.student.pin;
      $('#phone').value = state.student.phone;
      toggleModal('loginModal', true);
    });
    $('#profileOrdersBtn')?.addEventListener('click', () => setView('orders'));
    $('#signOutBtn')?.addEventListener('click', () => {
      state.student = null;
      saveJSON(STORAGE_KEYS.student, null);
      updateHeaderProfile();
      renderProfile();
      showToast('Signed out of demo profile');
    });
  }

  /* ---------------- 11. CHECKOUT & ORDER GENERATION ---------------- */
  function openCheckout() {
    if (!getCartCount()) {
      showToast('Your cart is empty — add something tasty first!', 'warn');
      return;
    }
    toggleCartDrawer(false);

    if (!state.student) {
      toggleModal('loginModal', true);
      showToast('Please sign in before checkout');
      return;
    }

    const canteen = getCanteen(getCartCanteenId());
    const total = getCartTotal();
    $('#greeting').textContent = `Hi ${state.student.name.split(' ')[0]}! Review your order and pick a simulated demo payment method.`;
    $('#checkoutCanteenInfo').innerHTML = `
      ${canteen.icon} Pickup Counter: <strong>${esc(canteen.number)} – ${esc(canteen.name)}</strong> · ${esc(canteen.location)}
    `;
    $('#checkoutItemsList').innerHTML = Object.entries(state.cart).map(([id, qty]) => {
      const item = getItem(id);
      return `<div class="chk-row"><span>${esc(item.name)} × <strong>${qty}</strong></span><strong>${rupee(item.price * qty)}</strong></div>`;
    }).join('');
    $('#checkoutTotal').textContent = rupee(total);
    toggleModal('checkoutModal', true);
  }

  function generateUniqueOrderId() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 6; i++) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    const id = `ORD-${new Date().getFullYear()}-${suffix}`;
    return state.orders.some((o) => o.orderId === id) ? generateUniqueOrderId() : id;
  }

  function generateUniqueToken() {
    let token;
    do {
      token = `BH-${Math.floor(1000 + Math.random() * 9000)}`;
    } while (state.orders.some((o) => o.token === token));
    return token;
  }

  function placeDemoOrder() {
    const count = getCartCount();
    if (!count) return;
    const canteen = getCanteen(getCartCanteenId());
    const payMethod = $('input[name="payMethod"]:checked')?.value || 'Demo UPI (Simulated)';

    const orderItems = Object.entries(state.cart).map(([id, qty]) => {
      const item = getItem(id);
      return {
        id: item.id,
        name: item.name,
        price: item.price,
        qty,
        lineTotal: item.price * qty
      };
    });

    const newOrder = {
      orderId: generateUniqueOrderId(),
      token: generateUniqueToken(),
      canteenId: canteen.id,
      canteenNumber: canteen.number,
      canteenName: canteen.name,
      canteenLocation: canteen.location,
      studentName: state.student.name,
      studentPin: state.student.pin,
      studentPhone: state.student.phone,
      items: orderItems,
      total: orderItems.reduce((s, x) => s + x.lineTotal, 0),
      payMethod,
      paymentStatus: 'SIMULATED_UNVERIFIED',
      stage: 0, // Order Placed
      createdAt: new Date().toISOString()
    };

    toggleModal('checkoutModal', false);
    toggleModal('processingModal', true);

    setTimeout(() => {
      state.orders.unshift(newOrder);
      saveJSON(STORAGE_KEYS.orders, state.orders);
      state.cart = {};
      saveJSON(STORAGE_KEYS.cart, state.cart);
      refreshAllUI();

      toggleModal('processingModal', false);
      showPickupPass(newOrder, true);
      showToast(`Demo order ${newOrder.token} created!`, 'success');
    }, 950);
  }

  /* ---------------- 12. QR CODE GENERATION, DOWNLOAD & PRINT ---------------- */
  function buildQrPayload(order) {
    return JSON.stringify({
      app: 'BITE_HUB_VIIT',
      orderId: order.orderId,
      token: order.token,
      canteen: `${order.canteenNumber} - ${order.canteenName}`,
      totalINR: order.total,
      payment: 'DEMO_SIMULATED_NOT_VERIFIED'
    });
  }

  function renderQRCodeInto(container, payload) {
    container.innerHTML = '';
    if (typeof window.QRCode === 'function') {
      new window.QRCode(container, {
        text: payload,
        width: 152,
        height: 152,
        colorDark: '#242424',
        colorLight: '#FFFFFF',
        correctLevel: window.QRCode.CorrectLevel.M
      });
    } else {
      // Graceful offline fallback canvas if CDN script failed to load
      const c = document.createElement('canvas');
      c.width = 152;
      c.height = 152;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 152, 152);
      ctx.strokeStyle = '#FF6B2C';
      ctx.lineWidth = 4;
      ctx.strokeRect(8, 8, 136, 136);
      ctx.fillStyle = '#242424';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('QR CDN OFFLINE', 76, 66);
      ctx.font = '11px sans-serif';
      ctx.fillStyle = '#7C736B';
      ctx.fillText('Show Pickup Token', 76, 88);
      ctx.fillText('at the counter', 76, 104);
      container.appendChild(c);
    }
  }

  function fireConfetti() {
    const burst = $('#confettiBurst');
    if (!burst) return;
    burst.innerHTML = '';
    const colors = ['#FF6B2C', '#E95420', '#FFB703', '#22C55E', '#FFFFFF', '#FFD1B8'];
    for (let i = 0; i < 24; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      const angle = (Math.PI * 2 * i) / 24;
      const dist = 60 + Math.random() * 110;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      piece.style.setProperty('--dy', `${Math.sin(angle) * dist + 40}px`);
      piece.style.setProperty('--rot', `${Math.random() * 540 - 270}deg`);
      burst.appendChild(piece);
    }
  }

  function showPickupPass(order, celebrate = false) {
    state.activePassOrder = order;
    $('#passCanteen').textContent = `${order.canteenNumber} · ${order.canteenName}`;
    $('#passOrderId').textContent = order.orderId;
    $('#passToken').textContent = order.token;
    $('#passPayMethod').textContent = `${order.payMethod} · Not Verified`;
    $('#passTotal').textContent = rupee(order.total);
    $('#passItems').innerHTML = order.items.map((it) => `
      <div class="t-item-row">
        <span>${esc(it.name)} × <strong>${it.qty}</strong></span>
        <strong>${rupee(it.lineTotal)}</strong>
      </div>
    `).join('');

    renderQRCodeInto($('#qrcode'), buildQrPayload(order));
    toggleModal('confirmModal', true);
    if (celebrate) fireConfetti();
  }

  function getQrSourceElement() {
    const box = $('#qrcode');
    if (!box) return null;
    return box.querySelector('canvas') || box.querySelector('img');
  }

  function downloadQrPass() {
    const order = state.activePassOrder;
    const qrSrc = getQrSourceElement();
    if (!order || !qrSrc) {
      showToast('QR code not ready yet.', 'warn');
      return;
    }

    // Export a branded PNG Pickup Pass card with QR code, Order ID & Token
    const out = document.createElement('canvas');
    out.width = 560;
    out.height = 720;
    const ctx = out.getContext('2d');

    // Card background
    ctx.fillStyle = '#FFF8F3';
    ctx.fillRect(0, 0, out.width, out.height);

    // Orange header band
    const grad = ctx.createLinearGradient(0, 0, 560, 140);
    grad.addColorStop(0, '#FF6B2C');
    grad.addColorStop(1, '#E95420');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 560, 130);

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = 'bold 34px Poppins, sans-serif';
    ctx.fillText('BITE HUB', 280, 58);
    ctx.font = '600 15px Poppins, sans-serif';
    ctx.fillText('VIIT CAMPUS · PICKUP PASS', 280, 88);
    ctx.font = '500 13px Poppins, sans-serif';
    ctx.fillText(`${order.canteenNumber} — ${order.canteenName}`, 280, 112);

    // Token box
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#FFD2B8';
    ctx.lineWidth = 3;
    roundRect(ctx, 70, 160, 420, 110, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#7C736B';
    ctx.font = 'bold 13px Poppins, sans-serif';
    ctx.fillText('PICKUP TOKEN', 280, 192);
    ctx.fillStyle = '#E95420';
    ctx.font = 'bold 52px Poppins, sans-serif';
    ctx.fillText(order.token, 280, 248);

    // White QR frame
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#EFE3D9';
    ctx.lineWidth = 2;
    roundRect(ctx, 140, 298, 280, 280, 20);
    ctx.fill();
    ctx.stroke();
    ctx.drawImage(qrSrc, 160, 318, 240, 240);

    // Details
    ctx.fillStyle = '#242424';
    ctx.font = 'bold 18px Poppins, sans-serif';
    ctx.fillText(`Order ID: ${order.orderId}`, 280, 618);
    ctx.font = '600 17px Poppins, sans-serif';
    ctx.fillText(`Total: ${rupee(order.total)}  ·  ${order.items.reduce((a, b) => a + b.qty, 0)} items`, 280, 648);

    ctx.fillStyle = '#92400E';
    ctx.font = 'bold 12px Poppins, sans-serif';
    ctx.fillText('DEMO ORDER — PAYMENT SIMULATED (NOT VERIFIED)', 280, 686);

    const link = document.createElement('a');
    link.download = `BITEHUB-${order.token}.png`;
    link.href = out.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast(`Downloaded BITEHUB-${order.token}.png`, 'success');
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function printReceipt() {
    const order = state.activePassOrder;
    if (!order) return;

    const qrEl = getQrSourceElement();
    let qrImgHtml = '';
    if (qrEl) {
      const dataUrl = qrEl.tagName === 'CANVAS' ? qrEl.toDataURL('image/png') : qrEl.src;
      qrImgHtml = `<img src="${dataUrl}" alt="Pickup QR Code">`;
    }

    const formattedDate = new Date(order.createdAt).toLocaleString('en-IN', {
      dateStyle: 'medium', timeStyle: 'short'
    });

    $('#printReceiptArea').innerHTML = `
      <div class="receipt-box">
        <div class="receipt-center">
          <h2 style="margin:0;">BITE HUB</h2>
          <div style="font-size:11px;">VIIT Campus, Duvvada</div>
          <div class="receipt-token">${esc(order.token)}</div>
          <div style="font-size:11px;"><strong>${esc(order.canteenNumber)} – ${esc(order.canteenName)}</strong></div>
          <div style="font-size:10px;">Order ID: ${esc(order.orderId)}</div>
          <div style="font-size:10px;">${esc(formattedDate)}</div>
        </div>
        <div class="receipt-line"></div>
        <div class="receipt-row"><span>Student:</span><strong>${esc(order.studentName)}</strong></div>
        <div class="receipt-row"><span>PIN:</span><span>${esc(order.studentPin)}</span></div>
        <div class="receipt-line"></div>
        ${order.items.map((it) => `
          <div class="receipt-row">
            <span>${esc(it.name)} x${it.qty}</span>
            <span>${rupee(it.lineTotal)}</span>
          </div>
        `).join('')}
        <div class="receipt-line"></div>
        <div class="receipt-row" style="font-size:15px;"><strong>TOTAL</strong><strong>${rupee(order.total)}</strong></div>
        <div class="receipt-row"><span>Payment:</span><span>${esc(order.payMethod)}</span></div>
        <div class="receipt-center" style="font-size:10px;font-weight:bold;margin:8px 0;">
          *** DEMO ORDER — PAYMENT NOT VERIFIED ***
        </div>
        <div class="receipt-qr">${qrImgHtml}</div>
        <div class="receipt-center" style="font-size:10px;">Show this receipt or token at the counter.</div>
      </div>
    `;

    window.print();
  }

  /* ---------------- 13. ORDER TRACKING VIEW ---------------- */
  function renderOrders() {
    const container = $('#ordersContainer');
    if (!container) return;

    if (!state.orders.length) {
      container.innerHTML = `
        <div class="empty-state-box">
          <div class="empty-icon">📦</div>
          <h3>No orders placed yet</h3>
          <p>Order your favourite meal, biryani, shake, or stationery to see live 5-stage tracking and your QR pickup pass here.</p>
          <button type="button" class="btn btn-primary" data-nav="canteens">Explore Canteens →</button>
        </div>
      `;
      return;
    }

    container.innerHTML = state.orders.map((order) => {
      const stageInfo = ORDER_STAGES[order.stage] || ORDER_STAGES[0];
      const progressPct = (order.stage / (ORDER_STAGES.length - 1)) * 100;
      const statusClass = order.stage === 3 ? 'ready' : order.stage === 4 ? 'collected' : '';
      const timeStr = new Date(order.createdAt).toLocaleString('en-IN', {
        dateStyle: 'medium', timeStyle: 'short'
      });

      return `
        <article class="order-card" data-order-id="${esc(order.orderId)}">
          <div class="order-card-top">
            <div>
              <div class="order-token-badge">🎫 ${esc(order.token)}</div>
              <div class="order-canteen-name">${esc(order.canteenNumber)} · ${esc(order.canteenName)}</div>
              <div class="order-meta-line">${esc(order.orderId)} · ${esc(timeStr)} · Total: <strong>${rupee(order.total)}</strong> · ${esc(order.payMethod)}</div>
            </div>
            <span class="order-status-pill ${statusClass}">${stageInfo.icon} ${esc(stageInfo.label)}</span>
          </div>

          <div class="tracker-wrap">
            <div class="tracker-bar">
              <div class="tracker-track"><div class="tracker-fill" style="width:${progressPct}%"></div></div>
              ${ORDER_STAGES.map((st, idx) => {
                const cls = idx < order.stage ? 'done' : idx === order.stage ? 'current' : '';
                return `
                  <div class="tracker-step ${cls}">
                    <div class="tracker-node">${idx < order.stage ? '✓' : st.icon}</div>
                    <span class="tracker-label">${esc(st.label)}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div class="order-items-strip">
            ${order.items.map((it) => `<span><strong>${it.qty}×</strong> ${esc(it.name)} (${rupee(it.lineTotal)})</span>`).join('')}
          </div>

          <div class="order-actions-row">
            <div class="demo-controls">
              <span class="demo-controls-label">Demo Tracking:</span>
              <button type="button" class="btn btn-secondary btn-sm" data-advance="${esc(order.orderId)}" ${order.stage >= 4 ? 'disabled' : ''}>
                Advance Stage →
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-autoplay="${esc(order.orderId)}" ${order.stage >= 4 ? 'disabled' : ''}>
                ▶ Auto-Play
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-reset-order="${esc(order.orderId)}">
                Reset
              </button>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-view-pass="${esc(order.orderId)}">
              Show QR &amp; Receipt
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function advanceOrderStage(orderId) {
    const order = state.orders.find((o) => o.orderId === orderId);
    if (!order || order.stage >= 4) return;
    order.stage += 1;
    saveJSON(STORAGE_KEYS.orders, state.orders);
    renderCart();
    renderOrders();
    showToast(`${order.token}: ${ORDER_STAGES[order.stage].label}`, order.stage >= 3 ? 'success' : 'info');
  }

  function resetOrderStage(orderId) {
    clearInterval(state.autoPlayTimers[orderId]);
    const order = state.orders.find((o) => o.orderId === orderId);
    if (!order) return;
    order.stage = 0;
    saveJSON(STORAGE_KEYS.orders, state.orders);
    renderCart();
    renderOrders();
    showToast(`${order.token} reset to Order Placed`);
  }

  function autoPlayOrder(orderId) {
    clearInterval(state.autoPlayTimers[orderId]);
    const order = state.orders.find((o) => o.orderId === orderId);
    if (!order || order.stage >= 4) return;
    showToast(`Auto-playing status demo for ${order.token}…`);
    state.autoPlayTimers[orderId] = setInterval(() => {
      if (order.stage >= 4) {
        clearInterval(state.autoPlayTimers[orderId]);
        delete state.autoPlayTimers[orderId];
        return;
      }
      advanceOrderStage(orderId);
    }, 1500);
  }

  /* ---------------- 14. SCROLL REVEAL ---------------- */
  let revealObserver = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach((el) => el.classList.add('in-view'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
    }
    $$('.reveal:not(.in-view)').forEach((el) => revealObserver.observe(el));
  }

  /* ---------------- 15. EVENT BINDINGS ---------------- */
  function bindEvents() {
    // Sticky header elevation on scroll
    window.addEventListener('scroll', () => {
      $('#siteHeader')?.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });

    // Delegated click handler
    document.addEventListener('click', (e) => {
      const navLink = e.target.closest('[data-nav]');
      if (navLink) {
        e.preventDefault();
        const dest = navLink.dataset.nav;
        if (dest === 'canteens') {
          setView('home', { scrollTo: 'canteens' });
        } else {
          setView(dest);
        }
        return;
      }

      const openCanteenBtn = e.target.closest('[data-open-canteen]');
      if (openCanteenBtn) {
        openCanteen(openCanteenBtn.dataset.openCanteen);
        return;
      }

      const addBtn = e.target.closest('[data-add]');
      if (addBtn && !addBtn.disabled) {
        addToCart(addBtn.dataset.add);
        return;
      }

      const qtyBtn = e.target.closest('[data-qty]');
      if (qtyBtn) {
        changeQty(qtyBtn.dataset.qty, qtyBtn.dataset.d);
        return;
      }

      const removeBtn = e.target.closest('[data-remove]');
      if (removeBtn) {
        removeFromCart(removeBtn.dataset.remove);
        return;
      }

      const homeCatBtn = e.target.closest('#homeCategoryPills [data-cat]');
      if (homeCatBtn) {
        state.homeCat = homeCatBtn.dataset.cat;
        $$('#homeCategoryPills .pill').forEach((p) => p.classList.toggle('active', p === homeCatBtn));
        renderHomeMenu();
        return;
      }

      const homeFilterBtn = e.target.closest('#homeFilterChips [data-filter]');
      if (homeFilterBtn) {
        state.homeFilter = homeFilterBtn.dataset.filter;
        $$('#homeFilterChips .chip').forEach((c) => c.classList.toggle('selected', c === homeFilterBtn));
        renderHomeMenu();
        return;
      }

      const canteenCatBtn = e.target.closest('#canteenCategoryTabs [data-ccat]');
      if (canteenCatBtn) {
        state.canteenCat = canteenCatBtn.dataset.ccat;
        $$('#canteenCategoryTabs .pill').forEach((p) => p.classList.toggle('active', p === canteenCatBtn));
        renderCanteenMenuItems();
        return;
      }

      const canteenFilterBtn = e.target.closest('#canteenFilterChips [data-cfilter]');
      if (canteenFilterBtn) {
        state.canteenFilter = canteenFilterBtn.dataset.cfilter;
        $$('#canteenFilterChips .chip').forEach((c) => c.classList.toggle('selected', c === canteenFilterBtn));
        renderCanteenMenuItems();
        return;
      }

      const closeModalBtn = e.target.closest('[data-close]');
      if (closeModalBtn) {
        toggleModal(closeModalBtn.dataset.close, false);
        return;
      }

      // Close modal if clicking the dark overlay itself
      if (e.target.classList.contains('modal-wrap') && e.target.id !== 'processingModal') {
        toggleModal(e.target.id, false);
        return;
      }

      const advBtn = e.target.closest('[data-advance]');
      if (advBtn) {
        advanceOrderStage(advBtn.dataset.advance);
        return;
      }

      const autoBtn = e.target.closest('[data-autoplay]');
      if (autoBtn) {
        autoPlayOrder(autoBtn.dataset.autoplay);
        return;
      }

      const resetOrdBtn = e.target.closest('[data-reset-order]');
      if (resetOrdBtn) {
        resetOrderStage(resetOrdBtn.dataset.resetOrder);
        return;
      }

      const passBtn = e.target.closest('[data-view-pass]');
      if (passBtn) {
        const order = state.orders.find((o) => o.orderId === passBtn.dataset.viewPass);
        if (order) showPickupPass(order, false);
        return;
      }

      const lbBtn = e.target.closest('[data-lightbox-idx]');
      if (lbBtn) {
        const canteen = getCanteen(state.activeCanteenId);
        const photo = canteen?.gallery?.[Number(lbBtn.dataset.lightboxIdx)];
        if (photo) {
          $('#lightboxImg').src = photo.src;
          $('#lightboxImg').alt = photo.title;
          $('#lightboxCaption').textContent = `${photo.title} — ${photo.subtitle}`;
          toggleModal('lightboxModal', true);
        }
      }
    });

    // Direct button bindings
    $('#menuToggle')?.addEventListener('click', () => toggleMobileMenu());
    $('#searchTrigger')?.addEventListener('click', () => {
      if (state.view === 'canteen') {
        $('#canteenSearch')?.focus();
      } else {
        setView('home', { scrollTo: 'menu' });
        setTimeout(() => $('#search')?.focus(), 280);
      }
    });

    $('#heroExploreBtn')?.addEventListener('click', () => {
      $('#canteens')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('#promoOrderBtn')?.addEventListener('click', () => {
      $('#canteens')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('#ordersExploreBtn')?.addEventListener('click', () => setView('home', { scrollTo: 'canteens' }));
    $('#backToCanteensBtn')?.addEventListener('click', () => setView('home', { scrollTo: 'canteens' }));

    $('#surprise')?.addEventListener('click', () => {
      const popular = ITEMS.filter((i) => i.popular && i.inStock);
      const pick = popular[Math.floor(Math.random() * popular.length)];
      if (!pick) return;
      state.homeCat = 'all';
      state.homeFilter = 'all';
      $('#search').value = pick.name;
      $$('#homeCategoryPills .pill').forEach((p) => p.classList.toggle('active', p.dataset.cat === 'all'));
      $$('#homeFilterChips .chip').forEach((c) => c.classList.toggle('selected', c.dataset.filter === 'all'));
      renderHomeMenu();
      $('#menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(`Surprise pick: ${pick.name} (${pick.shop})!`);
    });

    $('#search')?.addEventListener('input', renderHomeMenu);
    $('#clearSearchBtn')?.addEventListener('click', () => {
      $('#search').value = '';
      renderHomeMenu();
      $('#search').focus();
    });
    $('#allItems')?.addEventListener('click', resetHomeFilters);

    $('#canteenSearch')?.addEventListener('input', renderCanteenMenuItems);
    $('#clearCanteenSearch')?.addEventListener('click', () => {
      $('#canteenSearch').value = '';
      renderCanteenMenuItems();
      $('#canteenSearch').focus();
    });

    // Cart controls
    $('#cartBtn')?.addEventListener('click', () => toggleCartDrawer(true));
    $('#fcbOpenBtn')?.addEventListener('click', () => toggleCartDrawer(true));
    $('#closeCart')?.addEventListener('click', () => toggleCartDrawer(false));
    $('#shade')?.addEventListener('click', () => toggleCartDrawer(false));
    $('#clearCartBtn')?.addEventListener('click', clearCart);
    $('#checkout')?.addEventListener('click', openCheckout);

    // Replace cart modal confirm
    $('#confirmReplaceCartBtn')?.addEventListener('click', () => {
      const id = state.pendingSwitchItemId;
      state.pendingSwitchItemId = null;
      state.cart = {};
      saveJSON(STORAGE_KEYS.cart, state.cart);
      toggleModal('replaceCartModal', false);
      if (id) addToCart(id, true);
    });

    // Login / Profile button
    $('#loginBtn')?.addEventListener('click', () => {
      if (state.student) {
        setView('profile');
      } else {
        toggleModal('loginModal', true);
      }
    });

    $('#loginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.student = {
        name: $('#studentName').value.trim(),
        pin: $('#pin').value.trim().toUpperCase(),
        phone: $('#phone').value.trim()
      };
      saveJSON(STORAGE_KEYS.student, state.student);
      updateHeaderProfile();
      toggleModal('loginModal', false);
      if (state.view === 'profile') renderProfile();
      showToast(`Welcome, ${state.student.name.split(' ')[0]}!`, 'success');
      if (getCartCount() > 0) {
        setTimeout(openCheckout, 350);
      }
    });

    // Checkout payment option cards highlight
    $$('#paymentOptions .pay-option').forEach((label) => {
      label.addEventListener('click', () => {
        $$('#paymentOptions .pay-option').forEach((o) => o.classList.remove('selected'));
        label.classList.add('selected');
        const radio = label.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;
      });
    });

    $('#placeOrder')?.addEventListener('click', placeDemoOrder);

    // Pass actions
    $('#copyTokenBtn')?.addEventListener('click', () => {
      const token = state.activePassOrder?.token;
      if (!token) return;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(token).then(
          () => showToast(`Copied token ${token}`, 'success'),
          () => showToast(`Pickup token: ${token}`)
        );
      } else {
        showToast(`Pickup token: ${token}`);
      }
    });
    $('#downloadQrBtn')?.addEventListener('click', downloadQrPass);
    $('#printReceiptBtn')?.addEventListener('click', printReceipt);
    $('#trackNewOrderBtn')?.addEventListener('click', () => {
      toggleModal('confirmModal', false);
      setView('orders');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (state.view === 'canteen') {
          $('#canteenSearch')?.focus();
        } else {
          setView('home', { scrollTo: 'menu' });
          setTimeout(() => $('#search')?.focus(), 220);
        }
      }
      if (e.key === 'Escape') {
        toggleCartDrawer(false);
        toggleMobileMenu(false);
        $$('.modal-wrap.show').forEach((m) => {
          if (m.id !== 'processingModal') toggleModal(m.id, false);
        });
      }
    });
  }

  /* ---------------- 16. INITIALIZATION ---------------- */
  function init() {
    renderCanteenPanels();
    refreshAllUI();
    bindEvents();
    observeReveals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
