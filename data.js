// Complete directory of restaurants in Perundurai (Erode District, Tamil Nadu)
// Each restaurant includes introduction, photos, highlights, categorized menu card
// (with explicit availability states), seating types overview, and total seat capacity.

const PHOTOS = {
  konguFeast: {
    src: 'assets/images/kongu-feast.jpg',
    caption: 'Traditional Kongu Nadu Banana-Leaf Feast & Seeraga Samba Biryani'
  },
  vegTiffin: {
    src: 'assets/images/veg-tiffin.jpg',
    caption: 'Crispy Ghee Roast, Soft Idli & Brass Davara Filter Coffee'
  },
  windowCouple: {
    src: 'assets/images/window-couple-dining.jpg',
    caption: 'Sunlit Window Tables & Intimate Couple Booth Seating'
  },
  outdoorFamily: {
    src: 'assets/images/outdoor-family-dining.jpg',
    caption: 'Evening Outdoor Garden Courtyard & Spacious Family Tables'
  },
  highwayExterior: {
    src: 'assets/images/restaurant-exterior.jpg',
    caption: 'Welcoming Restaurant Facade & Landscaped Entrance along NH 544'
  }
};

const SEATING_META = {
  window: {
    type: 'Window',
    icon: 'window',
    tagline: 'Natural daylight & street or garden views'
  },
  family: {
    type: 'Family',
    icon: 'family',
    tagline: 'Spacious 6-to-10 seater tables for group gatherings'
  },
  outdoor: {
    type: 'Outdoor',
    icon: 'outdoor',
    tagline: 'Open-air breeze under warm evening lights'
  },
  couple: {
    type: 'Couple',
    icon: 'couple',
    tagline: 'Cozy 2-seater corner booths with quiet ambiance'
  },
  private: {
    type: 'Private AC',
    icon: 'private',
    tagline: 'Air-conditioned lounge booths for calm dining'
  }
};

const PERUNDURAI_RESTAURANTS = [
  {
    id: 'hotel-junior-kuppanna',
    name: 'Hotel Junior Kuppanna',
    tagline: 'Iconic Kongu & Chettinad Heritage Kitchen on NH 544',
    category: 'Kongu Non-Veg',
    dietType: 'Non-Veg & Veg',
    area: 'NH 544 Highway',
    address: 'Salem–Coimbatore Bypass, NH 544, Perundurai, Tamil Nadu 638052',
    rating: 4.6,
    reviewCount: 2840,
    priceForTwo: '₹650',
    timings: '11:30 AM – 10:30 PM',
    introduction:
      'A celebrated culinary landmark along the Salem–Coimbatore NH 544 stretch in Perundurai, Hotel Junior Kuppanna brings decades of authentic Kongu Nadu and Chettinad spice mastery to highway travelers and local families alike. Famous for slow-cooked Seeraga Samba biryanis, stone-ground masalas, and warm banana-leaf hospitality.',
    photos: [
      { ...PHOTOS.konguFeast, caption: 'Signature Seeraga Samba Mutton Biryani & Pallipalayam Chicken' },
      { ...PHOTOS.windowCouple, caption: 'Refined Window & Couple Dining Zone' },
      { ...PHOTOS.outdoorFamily, caption: 'Family Dining Wing & Evening Courtyard' },
      { ...PHOTOS.highwayExterior, caption: 'Perundurai NH 544 Highway Entrance & Parking' }
    ],
    highlights: [
      'Original 1960s Kongu-style stone-ground spice recipes',
      'Ample highway car & bus parking right off NH 544',
      'Dedicated AC Family Hall & scenic Window booths',
      'Fresh Seeraga Samba rice sourced from Tamil Nadu farms',
      'Live Parotta & Kothu counter in the evening'
    ],
    totalSeats: 160,
    seatingTypes: [
      {
        id: 'window',
        type: 'Window',
        label: 'Window View Seating',
        seats: 36,
        tables: 9,
        availableTables: 4,
        description: 'Bright glass-front tables overlooking the landscaped NH 544 lawn.'
      },
      {
        id: 'family',
        type: 'Family',
        label: 'Family Dining Hall',
        seats: 72,
        tables: 12,
        availableTables: 5,
        description: 'Generous 6-seater AC tables crafted for large families and highway groups.'
      },
      {
        id: 'outdoor',
        type: 'Outdoor',
        label: 'Outdoor Courtyard',
        seats: 28,
        tables: 7,
        availableTables: 3,
        description: 'Breezy shaded garden tables with warm lantern lighting at dusk.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Couple Corner Booth',
        seats: 24,
        tables: 12,
        availableTables: 6,
        description: 'Intimate 2-seater cushioned booths set in a quieter alcove.'
      }
    ],
    menu: [
      {
        id: 'jk-1',
        name: 'Seeraga Samba Mutton Biryani',
        category: 'Biryani & Mains',
        price: 340,
        isVeg: false,
        isAvailable: true,
        badge: 'Chef Signature',
        description: 'Aromatic short-grain Seeraga Samba rice steamed with tender Kongu-spiced mutton and raita.'
      },
      {
        id: 'jk-2',
        name: 'Chicken Pallipalayam',
        category: 'Kongu Starters',
        price: 265,
        isVeg: false,
        isAvailable: true,
        badge: 'Bestseller',
        description: 'Boneless chicken slow-roasted with shallots, dry red chillies, curry leaves, and cold-pressed gingelly oil.'
      },
      {
        id: 'jk-3',
        name: 'Madurai Mutton Kola Urundai',
        category: 'Kongu Starters',
        price: 290,
        isVeg: false,
        isAvailable: false,
        unavailableReason: 'Today’s fresh batch of Kola Urundai is sold out.',
        alternativeDish: 'Chicken Pallipalayam',
        description: 'Crisp spiced minced mutton meatballs infused with roasted gram and fennel.'
      },
      {
        id: 'jk-4',
        name: 'Veechu Parotta & Mutton Kuzhambu',
        category: 'Breads & Combos',
        price: 240,
        isVeg: false,
        isAvailable: true,
        description: 'Two flaky layered parottas paired with slow-simmered bone-in mutton gravy.'
      },
      {
        id: 'jk-5',
        name: 'Nattu Kozhi Pepper Roast',
        category: 'Kongu Starters',
        price: 310,
        isVeg: false,
        isAvailable: false,
        unavailableReason: 'Country chicken stock is currently unavailable for this session.',
        alternativeDish: 'Chicken Chinthamani',
        description: 'Free-range country chicken tossed in freshly cracked black pepper and curry leaves.'
      },
      {
        id: 'jk-6',
        name: 'Mushroom Milagu Fry & Ghee Rice',
        category: 'Biryani & Mains',
        price: 220,
        isVeg: true,
        isAvailable: true,
        description: 'Fragrant ghee-tempered Seeraga Samba rice paired with pepper-roasted button mushrooms.'
      },
      {
        id: 'jk-7',
        name: 'Elaneer Payasam',
        category: 'Desserts & Drinks',
        price: 110,
        isVeg: true,
        isAvailable: true,
        badge: 'House Special',
        description: 'Chilled tender coconut milk pudding delicately scented with cardamom.'
      }
    ]
  },
  {
    id: 'ubm-namma-veetu-saapaadu',
    name: 'UBM Namma Veetu Saapaadu',
    tagline: 'Grand Kongu Kari Virunthu & Traditional Village Feast',
    category: 'Kongu Non-Veg',
    dietType: 'Non-Veg & Veg',
    area: 'Seenapuram',
    address: 'Kunnathur Main Road, Seenapuram, Perundurai, Tamil Nadu 638052',
    rating: 4.7,
    reviewCount: 3120,
    priceForTwo: '₹750',
    timings: '12:00 PM – 4:00 PM, 6:30 PM – 10:00 PM',
    introduction:
      'Nestled in Seenapuram just off the Perundurai–Kunnathur road, UBM Namma Veetu Saapaadu is famous across Tamil Nadu for its grand Kari Virunthu banana-leaf feast. Guests gather here for rustic village-style hospitality featuring over two dozen slow-simmered gravies, country meats, and heirloom rice varieties.',
    photos: [
      { ...PHOTOS.konguFeast, caption: 'Unlimited UBM Kari Virunthu on Fresh Banana Leaf' },
      { ...PHOTOS.outdoorFamily, caption: 'Spacious Village-Style Family Dining Pavilion' },
      { ...PHOTOS.windowCouple, caption: 'Breezy Window Bay Seating' }
    ],
    highlights: [
      'Famous 30+ item UBM Kari Virunthu non-veg feast',
      'Wood-fire claypot gravies cooked fresh daily',
      'Large family banquet tables & open-air pavilion',
      'Authentic Nattu Kozhi, Mutton, Kaadai & Fish varieties'
    ],
    totalSeats: 190,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'Grand Family Virunthu Hall',
        seats: 110,
        tables: 16,
        availableTables: 6,
        description: 'Long traditional dining rows built for family feasts and weekend celebrations.'
      },
      {
        id: 'outdoor',
        type: 'Outdoor',
        label: 'Garden Thinnai Outdoor',
        seats: 44,
        tables: 11,
        availableTables: 4,
        description: 'Rustic shaded outdoor tables surrounded by coconut palms.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Verandah Window Seats',
        seats: 24,
        tables: 6,
        availableTables: 2,
        description: 'Open-louvered window seating catching the Seenapuram breeze.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Couple Two-Top',
        seats: 12,
        tables: 6,
        availableTables: 3,
        description: 'Compact quiet two-seater tables near the garden edge.'
      }
    ],
    menu: [
      {
        id: 'ubm-1',
        name: 'UBM Grand Kari Virunthu (Unlimited)',
        category: 'Feast Meals',
        price: 499,
        isVeg: false,
        isAvailable: true,
        badge: 'Iconic Feast',
        description: 'Steamed rice & ragi kali served with Nattu Kozhi, Mutton Chukka, Fish Fry, Prawn Thokku & 12 gravies.'
      },
      {
        id: 'ubm-2',
        name: 'Kaadai (Quail) Pepper Roast',
        category: 'Village Specials',
        price: 210,
        isVeg: false,
        isAvailable: false,
        unavailableReason: 'Kaadai Roast is available only for afternoon lunch sessions.',
        alternativeDish: 'Nattu Kozhi Kuzhambu & Rice',
        description: 'Whole marinated quail pan-seared with shallots, garlic, and crushed black pepper.'
      },
      {
        id: 'ubm-3',
        name: 'Nattu Kozhi Kuzhambu & Ragi Kali',
        category: 'Feast Meals',
        price: 260,
        isVeg: false,
        isAvailable: true,
        badge: 'Local Favorite',
        description: 'Wholesome finger-millet balls paired with aromatic country chicken village gravy.'
      },
      {
        id: 'ubm-4',
        name: 'Duck (Vaathu) Curry Roast',
        category: 'Village Specials',
        price: 295,
        isVeg: false,
        isAvailable: false,
        unavailableReason: 'Duck Curry Roast is sold out for today.',
        alternativeDish: 'UBM Grand Kari Virunthu (Unlimited)',
        description: 'Slow-braised Kongu-spiced duck roasted with coconut and small onions.'
      },
      {
        id: 'ubm-5',
        name: 'Traditional Veg Virunthu Meal',
        category: 'Feast Meals',
        price: 190,
        isVeg: true,
        isAvailable: true,
        description: 'Banana-leaf vegetarian meal with sambar, vatha kuzhambu, kootu, poriyal, appalam & payasam.'
      }
    ]
  },
  {
    id: 'arukkaniyammal-mess',
    name: 'Arukkaniyammal Mess',
    tagline: 'Legendary Home-Style Kongu Spice & Mess Classics',
    category: 'Biryani & Mess',
    dietType: 'Non-Veg & Veg',
    area: 'Kandampalayampudur',
    address: 'Kandampalayampudur Road, Perundurai, Tamil Nadu 638052',
    rating: 4.6,
    reviewCount: 1540,
    priceForTwo: '₹480',
    timings: '11:30 AM – 4:00 PM, 6:30 PM – 9:45 PM',
    introduction:
      'A cherished Perundurai hidden gem, Arukkaniyammal Mess preserves generations-old home kitchen cooking. Every gravy and dry roast is prepared with hand-pounded chillies, farm shallots, and zero artificial shortcuts—drawing loyal diners from Erode, Tiruppur, and Coimbatore.',
    photos: [
      { ...PHOTOS.konguFeast, caption: 'Hand-Ground Chicken Chinthamani & Mutton Chukka' },
      { ...PHOTOS.windowCouple, caption: 'Clean Traditional Dining Tables' },
      { ...PHOTOS.highwayExterior, caption: 'Arukkaniyammal Mess Entrance' }
    ],
    highlights: [
      'Authentic home-ground Kongu Chinthamani & Pallipalayam masalas',
      'Freshly steamed idli & flaky parotta paired with mutton gravy',
      'Warm family-run hospitality & pocket-friendly pricing',
      'Zero-preservative cold-pressed gingelly oil cooking'
    ],
    totalSeats: 76,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'Family Mess Tables',
        seats: 40,
        tables: 8,
        availableTables: 3,
        description: 'Classic granite-top family tables ideal for sharing multiple side dishes.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Window Breeze Row',
        seats: 20,
        tables: 5,
        availableTables: 2,
        description: 'Cross-ventilated window side seating with natural light.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Two-Seater Nook',
        seats: 16,
        tables: 8,
        availableTables: 4,
        description: 'Quick-service 2-seater tables for couples and solo travelers.'
      }
    ],
    menu: [
      {
        id: 'am-1',
        name: 'Chicken Chinthamani',
        category: 'Mess Signatures',
        price: 210,
        isVeg: false,
        isAvailable: true,
        badge: 'Must Try',
        description: 'Fiery dry-fried chicken cooked with seeded red chillies and generous farm shallots.'
      },
      {
        id: 'am-2',
        name: 'Mutton Brain Fry (Moolai Roast)',
        category: 'Mess Signatures',
        price: 230,
        isVeg: false,
        isAvailable: false,
        unavailableReason: 'Mutton Brain Fry is currently out of stock.',
        alternativeDish: 'Mutton Chukka Varuval',
        description: 'Delicate pan-tossed mutton brain with egg, pepper, and aromatic spices.'
      },
      {
        id: 'am-3',
        name: 'Mutton Chukka Varuval',
        category: 'Mess Signatures',
        price: 255,
        isVeg: false,
        isAvailable: true,
        description: 'Tender boneless mutton cubes slow-roasted in hand-ground Kongu masala.'
      },
      {
        id: 'am-4',
        name: 'Kothu Parotta (Chicken)',
        category: 'Tiffin & Parotta',
        price: 170,
        isVeg: false,
        isAvailable: true,
        description: 'Minced flaky parotta griddled with egg, chicken salna, and crunchy onions.'
      },
      {
        id: 'am-5',
        name: 'Podi Idli with Veg Kurma',
        category: 'Tiffin & Parotta',
        price: 95,
        isVeg: true,
        isAvailable: true,
        description: 'Steamed fluffy idlis tossed in sesame-garlic idli podi and served with kurma.'
      }
    ]
  },
  {
    id: 'hotel-apoorvaa',
    name: 'Hotel Apoorvaa (Pure Veg)',
    tagline: 'Spacious Pure Vegetarian Highway Sanctuary on NH 544',
    category: 'Pure Veg',
    dietType: 'Pure Veg',
    area: 'NH 544 Karumandisellipalayam',
    address: 'NH 544 Bypass, Karumandisellipalayam, Perundurai, Tamil Nadu 638052',
    rating: 4.5,
    reviewCount: 2450,
    priceForTwo: '₹420',
    timings: '6:30 AM – 10:30 PM',
    introduction:
      'Set right along NH 544 in Karumandisellipalayam, Hotel Apoorvaa is Perundurai’s premier pure-vegetarian stop for families and highway travelers. Renowned for spotless dining halls, crisp golden ghee roasts, wholesome afternoon meals, and aromatic Kumbakonam-style filter coffee.',
    photos: [
      { ...PHOTOS.vegTiffin, caption: 'Crisp Ghee Roast, Idli & Brass Filter Coffee' },
      { ...PHOTOS.highwayExterior, caption: 'Hotel Apoorvaa NH 544 Facade & Valet Parking' },
      { ...PHOTOS.windowCouple, caption: 'Sunlit AC Window & Couple Seating' },
      { ...PHOTOS.outdoorFamily, caption: 'Garden Patio & Family Lounge' }
    ],
    highlights: [
      '100% Pure Vegetarian kitchen with separate tiffin & sweet counters',
      'Spotless family restrooms & EV-friendly highway parking',
      'Fresh morning tiffin served from 6:30 AM',
      'Calm air-conditioned family hall & garden outdoor seating'
    ],
    totalSeats: 180,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'AC Family Dining Hall',
        seats: 84,
        tables: 14,
        availableTables: 7,
        description: 'Cool, spacious 6-seater tables designed for multi-generational family stops.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Highway View Window',
        seats: 40,
        tables: 10,
        availableTables: 5,
        description: 'Floor-to-ceiling sunlit windows looking out onto landscaped palms.'
      },
      {
        id: 'outdoor',
        type: 'Outdoor',
        label: 'Coffee Garden Patio',
        seats: 32,
        tables: 8,
        availableTables: 4,
        description: 'Breezy outdoor patio perfect for morning filter coffee and evening snacks.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Couple Window Booth',
        seats: 24,
        tables: 12,
        availableTables: 6,
        description: 'Cozy two-person tables near the quiet coffee counter.'
      }
    ],
    menu: [
      {
        id: 'ap-1',
        name: 'Special Ghee Paper Roast',
        category: 'South Indian Tiffin',
        price: 135,
        isVeg: true,
        isAvailable: true,
        badge: 'Bestseller',
        description: 'Extra-crisp golden dosa brushed with farm ghee, served with sambar & 3 fresh chutneys.'
      },
      {
        id: 'ap-2',
        name: 'Apoorvaa Full South Indian Meals',
        category: 'Meals & Thali',
        price: 165,
        isVeg: true,
        isAvailable: true,
        description: 'Traditional unlimited banana-leaf meal with rice, sambar, rasam, vatha kuzhambu, 2 poriyals & sweet.'
      },
      {
        id: 'ap-3',
        name: 'Elaneer (Tender Coconut) Halwa',
        category: 'Sweets & Beverages',
        price: 120,
        isVeg: true,
        isAvailable: false,
        unavailableReason: 'Fresh batch of Elaneer Halwa is sold out until 5:00 PM.',
        alternativeDish: 'Degree Filter Coffee',
        description: 'Melt-in-mouth caramelized tender coconut sweet prepared with pure ghee.'
      },
      {
        id: 'ap-4',
        name: 'Paneer Butter Masala & Butter Naan',
        category: 'North Indian Veg',
        price: 230,
        isVeg: true,
        isAvailable: true,
        description: 'Soft cottage cheese simmered in creamy tomato-cashew gravy with two tandoori butter naans.'
      },
      {
        id: 'ap-5',
        name: 'Ragi Onion Uthappam',
        category: 'South Indian Tiffin',
        price: 115,
        isVeg: true,
        isAvailable: false,
        unavailableReason: 'Ragi batter is unavailable for the current dining slot.',
        alternativeDish: 'Special Ghee Paper Roast',
        description: 'Millet-lentil thick pancake topped with caramelized shallots and green chillies.'
      },
      {
        id: 'ap-6',
        name: 'Degree Filter Coffee',
        category: 'Sweets & Beverages',
        price: 45,
        isVeg: true,
        isAvailable: true,
        badge: 'Classic',
        description: 'Rich Chikmagalur roast decoction frothed with farm milk in a brass davara.'
      }
    ]
  },
  {
    id: 'ponnar-sankar-kongunadu',
    name: 'Ponnar Sankar Kongunadu Samayal',
    tagline: 'Pure Kongu Nadu Heritage Flavors in a Family Setting',
    category: 'Kongu Non-Veg',
    dietType: 'Non-Veg & Veg',
    area: 'Perundurai Town',
    address: 'Erode Main Road, Near Bus Stand, Perundurai, Tamil Nadu 638052',
    rating: 4.5,
    reviewCount: 1680,
    priceForTwo: '₹580',
    timings: '11:45 AM – 10:15 PM',
    introduction:
      'Named after the legendary Kongu folk heroes, Ponnar Sankar Kongunadu Samayal celebrates authentic regional recipes in a warm, welcoming family restaurant setting right in Perundurai town. Known for balanced spices, tender mutton dishes, and wholesome millet combos.',
    photos: [
      { ...PHOTOS.konguFeast, caption: 'Kongu Style Mutton Biryani & Pallipalayam Roast' },
      { ...PHOTOS.outdoorFamily, caption: 'Family Lounge & Heritage Decor' },
      { ...PHOTOS.windowCouple, caption: 'Window & Couple Dining Alcove' }
    ],
    highlights: [
      'Traditional Ragi Kali & Nattu Kozhi combos',
      'Authentic Kongu-style Mutton & Chicken dry fries',
      'Comfortable AC Family Lounge in Perundurai town',
      'Quick takeaway & table dining service'
    ],
    totalSeats: 116,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'Kongu Family Hall',
        seats: 60,
        tables: 10,
        availableTables: 4,
        description: 'Warm timber-accented family tables with cushioned seating.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Main Road Window',
        seats: 24,
        tables: 6,
        availableTables: 3,
        description: 'Window-side seating overlooking Perundurai town avenue.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Couple Booths',
        seats: 16,
        tables: 8,
        availableTables: 5,
        description: 'Private 2-seater booths with warm pendant lamps.'
      },
      {
        id: 'outdoor',
        type: 'Outdoor',
        label: 'Terrace Breeze Zone',
        seats: 16,
        tables: 4,
        availableTables: 2,
        description: 'Evening open-air seating under fairy lights.'
      }
    ],
    menu: [
      {
        id: 'ps-1',
        name: 'Ponnar Sankar Special Chicken Biryani',
        category: 'Biryani & Mains',
        price: 250,
        isVeg: false,
        isAvailable: true,
        badge: 'Bestseller',
        description: 'Seeraga Samba rice dum-cooked with Kongu spices, tender chicken, and boiled egg.'
      },
      {
        id: 'ps-2',
        name: 'Mutton Kudal (Boti) Fry',
        category: 'Kongu Starters',
        price: 225,
        isVeg: false,
        isAvailable: false,
        unavailableReason: 'Mutton Kudal Fry is unavailable today.',
        alternativeDish: 'Chicken Pallipalayam Dry',
        description: 'Traditional spiced mutton tripe sautéed with shallots and black pepper.'
      },
      {
        id: 'ps-3',
        name: 'Chicken Pallipalayam Dry',
        category: 'Kongu Starters',
        price: 235,
        isVeg: false,
        isAvailable: true,
        description: 'Authentic Erode-style dry chicken roasted with broken red chillies and coconut slivers.'
      },
      {
        id: 'ps-4',
        name: 'Veg Kongu Virunthu Meals',
        category: 'Biryani & Mains',
        price: 160,
        isVeg: true,
        isAvailable: true,
        description: 'Wholesome banana-leaf vegetarian meal with Kongu-style paruppu kadayal and rasam.'
      }
    ]
  },
  {
    id: 'ambur-star-biryani',
    name: 'Ambur Star Biryani',
    tagline: 'Historic 1890s Heritage Ambur Seeraga Samba Biryani',
    category: 'Biryani & Mess',
    dietType: 'Non-Veg & Veg',
    area: 'Solipalayam, NH 544',
    address: 'Coimbatore–Salem Main Road, Solipalayam, Perundurai, Tamil Nadu 638052',
    rating: 4.4,
    reviewCount: 2190,
    priceForTwo: '₹550',
    timings: '11:00 AM – 10:30 PM',
    introduction:
      'Bringing the century-old Arcot & Ambur biryani lineage to Solipalayam in Perundurai, Ambur Star Biryani crafts aromatic short-grain Seeraga Samba biryani slow-cooked over gentle heat—always paired with tangy brinjal khatta and onion raita.',
    photos: [
      { ...PHOTOS.konguFeast, caption: 'Steaming Ambur Mutton Biryani & Brinjal Dalcha' },
      { ...PHOTOS.highwayExterior, caption: 'Solipalayam Highway Outlet' },
      { ...PHOTOS.windowCouple, caption: 'Modern Air-Conditioned Dining Room' }
    ],
    highlights: [
      'Authentic red-chilli paste marinated Ambur Biryani',
      'Served with classic Ennai Kathirikai (Brinjal Dalcha)',
      'Fast highway access at Solipalayam',
      'Crisp Ambur-style Chicken 65 & Bread Halwa'
    ],
    totalSeats: 96,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'AC Family Booths',
        seats: 48,
        tables: 8,
        availableTables: 4,
        description: 'Modern 6-seater AC tables great for quick family biryani meals.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Roadside Glass Bay',
        seats: 28,
        tables: 7,
        availableTables: 3,
        description: 'Bright highway-facing window tables.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Couple Two-Tops',
        seats: 20,
        tables: 10,
        availableTables: 5,
        description: 'Neat two-person tables with fast table service.'
      }
    ],
    menu: [
      {
        id: 'asb-1',
        name: 'Ambur Star Mutton Biryani',
        category: 'Signature Biryanis',
        price: 330,
        isVeg: false,
        isAvailable: true,
        badge: 'Iconic',
        description: 'Tender mutton layered in red-chilli & curd marinated Seeraga Samba rice with brinjal khatta.'
      },
      {
        id: 'asb-2',
        name: 'Ambur Chicken 65 Biryani',
        category: 'Signature Biryanis',
        price: 270,
        isVeg: false,
        isAvailable: true,
        description: 'Fragrant kuska biryani topped with crisp boneless Chicken 65 bites.'
      },
      {
        id: 'asb-3',
        name: 'Prawn Dum Biryani',
        category: 'Signature Biryanis',
        price: 350,
        isVeg: false,
        isAvailable: false,
        unavailableReason: 'Prawn Dum Biryani is out of stock today due to fresh catch unavailability.',
        alternativeDish: 'Ambur Star Mutton Biryani',
        description: 'Coastal spiced prawns steamed with fragrant Seeraga Samba rice.'
      },
      {
        id: 'asb-4',
        name: 'Paneer Tikka Biryani',
        category: 'Signature Biryanis',
        price: 230,
        isVeg: true,
        isAvailable: true,
        description: 'Char-grilled paneer cubes folded into spiced Ambur-style veg biryani.'
      },
      {
        id: 'asb-5',
        name: 'Royal Bread Halwa',
        category: 'Desserts',
        price: 85,
        isVeg: true,
        isAvailable: true,
        badge: 'Must Pair',
        description: 'Rich ghee-roasted bread pudding studded with cashews and raisins.'
      }
    ]
  },
  {
    id: 'hotel-shri-sangeethas',
    name: 'Hotel Shri Sangeethas',
    tagline: 'Trusted Highway Pure-Veg Landmark Near Vijayamangalam Toll',
    category: 'Pure Veg',
    dietType: 'Pure Veg',
    area: 'Vijayamangalam Toll / NH 544',
    address: 'Near Vijayamangalam Tollgate, NH 544, Perundurai West, Tamil Nadu 638056',
    rating: 4.5,
    reviewCount: 2630,
    priceForTwo: '₹400',
    timings: '6:00 AM – 10:30 PM',
    introduction:
      'Located just minutes from the Vijayamangalam Tollgate on NH 544, Hotel Shri Sangeethas is a household name for road-trippers seeking hygienic South Indian breakfasts, crisp dosas, evening chaat, and dependable filter coffee in an expansive, family-friendly setting.',
    photos: [
      { ...PHOTOS.vegTiffin, caption: 'Morning Mini Tiffin Combo & Hot Pongal' },
      { ...PHOTOS.highwayExterior, caption: 'Spacious NH 544 Highway Complex' },
      { ...PHOTOS.outdoorFamily, caption: 'Family Dining & Outdoor Tea Terrace' }
    ],
    highlights: [
      'Early 6:00 AM opening for dawn highway travelers',
      'Expansive parking bay & spotless family amenities',
      'Authentic South Indian tiffin, North Indian & sweet stall',
      'Quick table turnaround without compromising quality'
    ],
    totalSeats: 210,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'Grand AC Family Hall',
        seats: 112,
        tables: 16,
        availableTables: 8,
        description: 'Bright high-ceiling hall built for large family road-trip crews.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Panoramic Window Wing',
        seats: 44,
        tables: 11,
        availableTables: 5,
        description: 'Sunlit glass facade overlooking the landscaped driveway.'
      },
      {
        id: 'outdoor',
        type: 'Outdoor',
        label: 'Highway Tea & Coffee Lawn',
        seats: 34,
        tables: 8,
        availableTables: 4,
        description: 'Breezy outdoor tables ideal for filter coffee and evening bajji.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Compact Couple Tables',
        seats: 20,
        tables: 10,
        availableTables: 6,
        description: 'Quiet 2-person corner seating near the dessert counter.'
      }
    ],
    menu: [
      {
        id: 'ss-1',
        name: 'Ghee Ven Pongal & Medhu Vada',
        category: 'Breakfast & Tiffin',
        price: 115,
        isVeg: true,
        isAvailable: true,
        badge: 'Morning Hit',
        description: 'Silky pepper-cumin pongal drizzled with ghee, served alongside a crisp lentil vada.'
      },
      {
        id: 'ss-2',
        name: 'Sangeethas Mini Tiffin',
        category: 'Breakfast & Tiffin',
        price: 155,
        isVeg: true,
        isAvailable: true,
        badge: 'Bestseller',
        description: 'Idli, mini masala dosa, pongal, vada, kesari bath, and filter coffee.'
      },
      {
        id: 'ss-3',
        name: 'Kuzhi Paniyaram (Sweet & Kara)',
        category: 'Evening Specials',
        price: 90,
        isVeg: true,
        isAvailable: false,
        unavailableReason: 'Kuzhi Paniyaram is served only between 4:30 PM and 7:30 PM.',
        alternativeDish: 'Ghee Ven Pongal & Medhu Vada',
        description: 'Golden griddled fermented rice-lentil dumplings in jaggery and spicy onion styles.'
      },
      {
        id: 'ss-4',
        name: 'Madurai Jigarthanda',
        category: 'Desserts & Drinks',
        price: 110,
        isVeg: true,
        isAvailable: true,
        description: 'Chilled almond-gum, sarsaparilla, and thickened milk topped with house ice cream.'
      }
    ]
  },
  {
    id: 'a2b-adyar-ananda-bhavan',
    name: 'A2B Veg Restaurant (Adyar Ananda Bhavan)',
    tagline: 'Trusted Tamil Nadu Pure-Veg Chain, Sweets & Filter Coffee',
    category: 'Pure Veg',
    dietType: 'Pure Veg',
    area: 'Thiruvachi / NH 544 Bypass',
    address: 'Thiruvachi – Karumandisellipalayam Bypass, NH 544, Perundurai, Tamil Nadu 638052',
    rating: 4.4,
    reviewCount: 3410,
    priceForTwo: '₹450',
    timings: '6:30 AM – 10:30 PM',
    introduction:
      'A2B brings Chennai’s iconic pure-vegetarian culinary heritage to the Perundurai bypass. From flaky ghee sweets and crunchy savories to steaming sambar-idli and North Indian thalis, A2B is a reliable favorite for families, students, and highway commuters.',
    photos: [
      { ...PHOTOS.vegTiffin, caption: 'A2B Sambar Idli, Podi Dosa & Filter Coffee' },
      { ...PHOTOS.windowCouple, caption: 'Clean Contemporary AC Dining' },
      { ...PHOTOS.highwayExterior, caption: 'A2B Perundurai Bypass Complex' }
    ],
    highlights: [
      'Signature A2B Mysore Pak & Dry Fruit Sweets counter',
      'Consistent hygiene & standardized pure-veg kitchen',
      'Combo thalis, South Indian tiffin & evening chaat',
      'Spacious parking & wheelchair-friendly access'
    ],
    totalSeats: 150,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'AC Family Dining Zone',
        seats: 78,
        tables: 13,
        availableTables: 6,
        description: 'Comfortable 6-person tables with quick table service.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Bypass Window Row',
        seats: 36,
        tables: 9,
        availableTables: 4,
        description: 'Bright window seating overlooking the bypass entrance.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Couple Two-Tops',
        seats: 20,
        tables: 10,
        availableTables: 5,
        description: 'Neat 2-seater tables ideal for quick coffee and snacks.'
      },
      {
        id: 'outdoor',
        type: 'Outdoor',
        label: 'Chaat & Juice Patio',
        seats: 16,
        tables: 4,
        availableTables: 2,
        description: 'Casual shaded seating beside the chaat & juice counter.'
      }
    ],
    menu: [
      {
        id: 'a2b-1',
        name: 'A2B Special Ghee Roast',
        category: 'South Indian Tiffin',
        price: 130,
        isVeg: true,
        isAvailable: true,
        badge: 'Classic',
        description: 'Crisp conical dosa roasted in A2B pure cow ghee.'
      },
      {
        id: 'a2b-2',
        name: 'North Indian Executive Thali',
        category: 'Meals & Thalis',
        price: 245,
        isVeg: true,
        isAvailable: true,
        description: '2 rotis, paneer gravy, dal makhani, jeera pulao, raita, sweet & papad.'
      },
      {
        id: 'a2b-3',
        name: 'Kaju Katli & Badam Halwa Combo',
        category: 'Sweets & Chaat',
        price: 160,
        isVeg: true,
        isAvailable: false,
        unavailableReason: 'Warm Badam Halwa is currently sold out; fresh batch arrives at 6:00 PM.',
        alternativeDish: 'A2B Special Ghee Roast',
        description: 'Rich cashew fudge paired with saffron-infused almond halwa.'
      },
      {
        id: 'a2b-4',
        name: 'Punjabi Samosa Chaat',
        category: 'Sweets & Chaat',
        price: 95,
        isVeg: true,
        isAvailable: true,
        description: 'Crushed crisp samosas topped with spiced chickpeas, yogurt, mint & tamarind chutneys.'
      }
    ]
  },
  {
    id: 'sri-annalakshmi-hotel',
    name: 'Sri Annalakshmi Hotel',
    tagline: 'Bypass Road Pure-Veg & Multi-Cuisine Family Kitchen',
    category: 'Pure Veg',
    dietType: 'Pure Veg',
    area: 'Pethampalayam Junction, Perundurai West',
    address: 'Near Pethampalayam Junction, Bypass Road, Perundurai West, Tamil Nadu 638052',
    rating: 4.3,
    reviewCount: 980,
    priceForTwo: '₹380',
    timings: '7:00 AM – 10:15 PM',
    introduction:
      'Positioned conveniently near Pethampalayam Junction on the Perundurai West bypass, Sri Annalakshmi Hotel offers comforting pure-vegetarian South and North Indian dishes with attentive table hospitality and calm family seating.',
    photos: [
      { ...PHOTOS.vegTiffin, caption: 'Traditional Leaf Meals & Crispy Dosas' },
      { ...PHOTOS.windowCouple, caption: 'Warm Family & Window Dining' }
    ],
    highlights: [
      'Calm family dining away from highway rush',
      'Freshly ground coconut & tomato chutneys all day',
      'Both South Indian & Indo-Chinese veg varieties',
      'Easy junction access with dedicated car parking'
    ],
    totalSeats: 92,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'Family Dining Room',
        seats: 48,
        tables: 8,
        availableTables: 4,
        description: 'Quiet family tables with generous legroom.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Garden Window Tables',
        seats: 24,
        tables: 6,
        availableTables: 3,
        description: 'Daylit window tables facing the side garden.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Couple Two-Seaters',
        seats: 20,
        tables: 10,
        availableTables: 5,
        description: 'Relaxed two-person tables for peaceful meals.'
      }
    ],
    menu: [
      {
        id: 'al-1',
        name: 'Annalakshmi Special Banana Leaf Meals',
        category: 'Meals',
        price: 140,
        isVeg: true,
        isAvailable: true,
        badge: 'House Favorite',
        description: 'Steamed ponni rice, drumstick sambar, pepper rasam, kootu, poriyal & curd.'
      },
      {
        id: 'al-2',
        name: 'Gobi Manchurian Dry',
        category: 'Starters',
        price: 150,
        isVeg: true,
        isAvailable: true,
        description: 'Crispy cauliflower florets tossed in soy, garlic, and spring onions.'
      },
      {
        id: 'al-3',
        name: 'Kothu Parotta (Veg)',
        category: 'Evening Tiffin',
        price: 130,
        isVeg: true,
        isAvailable: false,
        unavailableReason: 'Veg Kothu Parotta is unavailable until the evening grill opens at 6:30 PM.',
        alternativeDish: 'Annalakshmi Special Banana Leaf Meals',
        description: 'Minced parotta griddled with mixed vegetables and spiced salna.'
      }
    ]
  },
  {
    id: 'hotel-sri-balaji-bhavan',
    name: 'Hotel Sri Balaji Bhavan',
    tagline: 'Perundurai Town’s Classic Pocket-Friendly Pure Veg Dining',
    category: 'Pure Veg',
    dietType: 'Pure Veg',
    area: 'Bhavani Main Road (Near Anna Statue)',
    address: 'Near Anna Statue, Bhavani Main Road, Perundurai, Tamil Nadu 638052',
    rating: 4.4,
    reviewCount: 1750,
    priceForTwo: '₹280',
    timings: '6:30 AM – 10:00 PM',
    introduction:
      'A beloved fixture near the Anna Statue on Bhavani Main Road, Hotel Sri Balaji Bhavan has served generations of Perundurai residents with honest, comforting, and pocket-friendly South Indian tiffins and midday meals.',
    photos: [
      { ...PHOTOS.vegTiffin, caption: 'Classic Town Tiffin & Sambar Vada' },
      { ...PHOTOS.windowCouple, caption: 'Bright Town-Center Dining Hall' }
    ],
    highlights: [
      'Central Perundurai town location near Anna Statue',
      'Unbeatable value-for-money traditional meals',
      'Famous morning Medhu Vada & Onion Rava Roast',
      'Fast service for local shoppers & office-goers'
    ],
    totalSeats: 84,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'Main Town Family Hall',
        seats: 48,
        tables: 8,
        availableTables: 3,
        description: 'Clean stainless-steel & wood family tables.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Street-View Window',
        seats: 20,
        tables: 5,
        availableTables: 2,
        description: 'Lively window seats overlooking Bhavani Main Road.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Two-Seater Booths',
        seats: 16,
        tables: 8,
        availableTables: 4,
        description: 'Compact 2-person seating for quick tiffin stops.'
      }
    ],
    menu: [
      {
        id: 'sbb-1',
        name: 'Onion Rava Masala Dosa',
        category: 'Tiffin',
        price: 95,
        isVeg: true,
        isAvailable: true,
        badge: 'Local Hit',
        description: 'Lacy semolina crepe studded with onions, cumin, and spiced potato filling.'
      },
      {
        id: 'sbb-2',
        name: 'Sambar Vada (2 Pcs)',
        category: 'Tiffin',
        price: 65,
        isVeg: true,
        isAvailable: true,
        description: 'Crispy urad dal vadas soaked in piping hot vegetable sambar.'
      },
      {
        id: 'sbb-3',
        name: 'Curd Rice with Pomegranate & Pickle',
        category: 'Meals',
        price: 75,
        isVeg: true,
        isAvailable: false,
        unavailableReason: 'Curd Rice is currently finished for this slot; next batch in 30 mins.',
        alternativeDish: 'Onion Rava Masala Dosa',
        description: 'Tempered creamy yogurt rice finished with mustard seeds and curry leaves.'
      }
    ]
  },
  {
    id: 'sri-muruga-cafe',
    name: 'Sri Muruga Cafe',
    tagline: 'Heritage Town Cafe for Tiffin, Snacks & Filter Coffee',
    category: 'Pure Veg',
    dietType: 'Pure Veg',
    area: 'Perundurai Town Center',
    address: 'Kovai Main Road, Perundurai Town, Tamil Nadu 638052',
    rating: 4.3,
    reviewCount: 840,
    priceForTwo: '₹220',
    timings: '6:00 AM – 9:30 PM',
    introduction:
      'Known affectionately across Perundurai town for brisk morning breakfasts and evening coffee breaks, Sri Muruga Cafe pairs traditional tiffins, crispy bajjis, and piping hot filter coffee in a friendly neighborhood space.',
    photos: [
      { ...PHOTOS.vegTiffin, caption: 'Fresh Morning Idli & Brass Filter Coffee' },
      { ...PHOTOS.outdoorFamily, caption: 'Casual Neighborhood Seating' }
    ],
    highlights: [
      'Authentic neighborhood tiffin & tea culture',
      'Fresh evening vazhakkai bajji & bonda counter',
      'Quick morning parcel & dine-in service',
      'Walkable from Perundurai Bus Stand'
    ],
    totalSeats: 56,
    seatingTypes: [
      {
        id: 'window',
        type: 'Window',
        label: 'Window Coffee Counter',
        seats: 16,
        tables: 4,
        availableTables: 2,
        description: 'Bright window seats ideal for coffee and newspapers.'
      },
      {
        id: 'family',
        type: 'Family',
        label: 'Town Family Tables',
        seats: 28,
        tables: 7,
        availableTables: 3,
        description: 'Casual 4-seater family tables.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Couple Café Tables',
        seats: 12,
        tables: 6,
        availableTables: 4,
        description: 'Intimate cafe two-tops.'
      }
    ],
    menu: [
      {
        id: 'smc-1',
        name: 'Malligai Poo Idli (3 Pcs)',
        category: 'Morning Tiffin',
        price: 55,
        isVeg: true,
        isAvailable: true,
        badge: 'Softest Idli',
        description: 'Feather-light steamed idlis served with 3 house chutneys and tiffin sambar.'
      },
      {
        id: 'smc-2',
        name: 'Chilli Parotta',
        category: 'Evening Snacks',
        price: 110,
        isVeg: true,
        isAvailable: false,
        unavailableReason: 'Chilli Parotta is available only after 6:00 PM.',
        alternativeDish: 'Malligai Poo Idli (3 Pcs)',
        description: 'Crisp fried parotta cubes tossed in spicy capsicum-tomato sauce.'
      },
      {
        id: 'smc-3',
        name: 'Strong Brass Filter Coffee',
        category: 'Beverages',
        price: 35,
        isVeg: true,
        isAvailable: true,
        description: 'Freshly brewed chicory-arabica blend frothed hot.'
      }
    ]
  },
  {
    id: 'rukmani-ammal-vegetarian',
    name: 'Rukmani Ammal Vegetarian Restaurant',
    tagline: 'Homely Traditional Vegetarian Meals on Erode–Perundurai Road',
    category: 'Pure Veg',
    dietType: 'Pure Veg',
    area: 'Erode–Perundurai Road',
    address: 'Erode–Perundurai Main Road, Perundurai, Tamil Nadu 638052',
    rating: 4.4,
    reviewCount: 720,
    priceForTwo: '₹320',
    timings: '7:00 AM – 9:45 PM',
    introduction:
      'A trusted name along the Erode–Perundurai corridor, Rukmani Ammal Vegetarian Restaurant serves home-style vegetarian food crafted with gentle spices, fresh seasonal vegetables, and warm family hospitality.',
    photos: [
      { ...PHOTOS.vegTiffin, caption: 'Homely Banana-Leaf Vegetarian Spread' },
      { ...PHOTOS.windowCouple, caption: 'Calm Dining Interior' }
    ],
    highlights: [
      'Low-oil, homestyle Kongu vegetarian recipes',
      'Special millet tiffins & seasonal kootu varieties',
      'Calm indoor family seating along Erode Road',
      'Ideal for seniors and family lunch outings'
    ],
    totalSeats: 72,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'Family Meals Hall',
        seats: 42,
        tables: 7,
        availableTables: 4,
        description: 'Spacious family tables designed for leisurely banana-leaf lunches.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Window Side Seating',
        seats: 18,
        tables: 6,
        availableTables: 3,
        description: 'Quiet window seating with gentle daylight.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Couple Two-Tops',
        seats: 12,
        tables: 6,
        availableTables: 3,
        description: 'Simple, clean two-seater tables.'
      }
    ],
    menu: [
      {
        id: 'rav-1',
        name: 'Rukmani Special Full Veg Meal',
        category: 'Lunch Meals',
        price: 135,
        isVeg: true,
        isAvailable: true,
        badge: 'Home Style',
        description: 'Wholesome rice meal with keerai masiyal, mor kuzhambu, rasam & payasam.'
      },
      {
        id: 'rav-2',
        name: 'Pesarattu (Green Gram Dosa)',
        category: 'Healthy Tiffin',
        price: 90,
        isVeg: true,
        isAvailable: false,
        unavailableReason: 'Green gram batter is unavailable today.',
        alternativeDish: 'Rukmani Special Full Veg Meal',
        description: 'Protein-rich whole moong dosa served with ginger-tamarind chutney.'
      },
      {
        id: 'rav-3',
        name: 'Poori Masala (3 Pcs)',
        category: 'Healthy Tiffin',
        price: 85,
        isVeg: true,
        isAvailable: true,
        description: 'Puffed golden wheat pooris with mild onion-potato masala.'
      }
    ]
  },
  {
    id: 'thoppu-virunthu',
    name: 'Thoppu Virunthu',
    tagline: 'Grove-Side Kongu Meals & Student Favorite Near KEC',
    category: 'Kongu Non-Veg',
    dietType: 'Non-Veg & Veg',
    area: 'Kongu Engineering College Road',
    address: 'Kongu Engineering College Road, Thoppupalayam, Perundurai, Tamil Nadu 638060',
    rating: 4.5,
    reviewCount: 1390,
    priceForTwo: '₹460',
    timings: '11:30 AM – 10:30 PM',
    introduction:
      'Set amid the greenery along Kongu Engineering College Road in Thoppupalayam, Thoppu Virunthu is a buzzing favorite for KEC students, visiting parents, and local families—blending hearty Kongu non-veg feasts with breezy outdoor seating.',
    photos: [
      { ...PHOTOS.outdoorFamily, caption: 'Shaded Outdoor Grove Dining Near KEC' },
      { ...PHOTOS.konguFeast, caption: 'Thoppu Special Biryani & Chicken Fry' }
    ],
    highlights: [
      '2 minutes from Kongu Engineering College (KEC)',
      'Lush shaded outdoor grove seating for groups',
      'Student-friendly portions & combo platters',
      'Freshly grilled chicken & traditional Kongu gravies'
    ],
    totalSeats: 112,
    seatingTypes: [
      {
        id: 'outdoor',
        type: 'Outdoor',
        label: 'Coconut Grove Outdoor',
        seats: 48,
        tables: 12,
        availableTables: 5,
        description: 'Breezy open-air tables nestled under trees—the signature Thoppu vibe.'
      },
      {
        id: 'family',
        type: 'Family',
        label: 'Group & Family Tables',
        seats: 40,
        tables: 8,
        availableTables: 4,
        description: 'Large wooden tables built for KEC friend groups & visiting families.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Verandah Window',
        seats: 12,
        tables: 3,
        availableTables: 2,
        description: 'Semi-open window seating looking into the grove.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Garden Couple Nook',
        seats: 12,
        tables: 6,
        availableTables: 3,
        description: 'Quiet 2-person corner under string lights.'
      }
    ],
    menu: [
      {
        id: 'tv-1',
        name: 'Thoppu Special Chicken Biryani',
        category: 'Mains',
        price: 210,
        isVeg: false,
        isAvailable: true,
        badge: 'Campus Favorite',
        description: 'Generous portion of spiced Seeraga Samba chicken biryani with egg and gravy.'
      },
      {
        id: 'tv-2',
        name: 'Bamboo Chicken (Moongil Kozhi)',
        category: 'Specials',
        price: 320,
        isVeg: false,
        isAvailable: false,
        unavailableReason: 'Bamboo Chicken requires 2-hour pre-order and is unavailable for walk-in slots.',
        alternativeDish: 'Thoppu Special Chicken Biryani',
        description: 'Slow-cooked marinated chicken roasted inside green bamboo hollow.'
      },
      {
        id: 'tv-3',
        name: 'Bun Parotta & Egg Kalakki',
        category: 'Evening Combos',
        price: 125,
        isVeg: false,
        isAvailable: true,
        description: 'Soft flaky Madurai-style bun parotta paired with soft-scrambled salna egg.'
      },
      {
        id: 'tv-4',
        name: 'Paneer Pepper Roast',
        category: 'Specials',
        price: 185,
        isVeg: true,
        isAvailable: true,
        description: 'Tawa-seared paneer cubes tossed in shallots, curry leaves, and black pepper.'
      }
    ]
  },
  {
    id: 'jothi-bhavan',
    name: 'Jothi Bhavan',
    tagline: 'Reliable Everyday Pure-Veg Tiffin & Meals at Thoppupalayam',
    category: 'Pure Veg',
    dietType: 'Pure Veg',
    area: 'Thoppupalayam / KEC Area',
    address: 'Thoppupalayam Junction, Near KEC Road, Perundurai, Tamil Nadu 638060',
    rating: 4.2,
    reviewCount: 640,
    priceForTwo: '₹240',
    timings: '6:30 AM – 9:45 PM',
    introduction:
      'A clean, reliable everyday vegetarian kitchen serving Thoppupalayam and the KEC community, Jothi Bhavan delivers crisp morning dosas, hearty lunch plates, and comforting evening tiffin at student- and family-friendly prices.',
    photos: [
      { ...PHOTOS.vegTiffin, caption: 'Crispy Masala Dosa & Fresh Coconut Chutney' },
      { ...PHOTOS.windowCouple, caption: 'Neat Bright Dining Space' }
    ],
    highlights: [
      'Quick breakfast stop near Thoppupalayam & KEC',
      'Affordable daily South Indian tiffins & meals',
      'Clean open-kitchen tiffin counter',
      'Fresh evening filter coffee & snacks'
    ],
    totalSeats: 60,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'Family Dining Tables',
        seats: 32,
        tables: 8,
        availableTables: 4,
        description: 'Bright 4-seater family tables.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Window Side Seating',
        seats: 16,
        tables: 4,
        availableTables: 2,
        description: 'Airy window-side seats near the entrance.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Two-Seater Tables',
        seats: 12,
        tables: 6,
        availableTables: 3,
        description: 'Quick 2-person seating.'
      }
    ],
    menu: [
      {
        id: 'jb-1',
        name: 'Ghee Masala Roast',
        category: 'Tiffin',
        price: 90,
        isVeg: true,
        isAvailable: true,
        badge: 'Bestseller',
        description: 'Golden crisp dosa filled with spiced potato-onion masala.'
      },
      {
        id: 'jb-2',
        name: 'Idiyappam with Coconut Milk',
        category: 'Tiffin',
        price: 75,
        isVeg: true,
        isAvailable: false,
        unavailableReason: 'Idiyappam is sold out for the current session.',
        alternativeDish: 'Ghee Masala Roast',
        description: 'Steamed string hoppers paired with sweetened cardamom coconut milk.'
      },
      {
        id: 'jb-3',
        name: 'Variety Rice Combo (Lemon & Tomato)',
        category: 'Meals',
        price: 95,
        isVeg: true,
        isAvailable: true,
        description: 'Tangy lemon rice and spiced tomato bath served with potato fry & appalam.'
      }
    ]
  },
  {
    id: 'paradise-family-restaurant',
    name: 'Paradise Family Restaurant',
    tagline: 'North Indian, Tandoor & Indo-Chinese Family Dining near SIPCOT',
    category: 'Dhaba & Multi-Cuisine',
    dietType: 'Non-Veg & Veg',
    area: 'SIPCOT / NH 544 Perundurai',
    address: 'Near SIPCOT Industrial Growth Centre, NH 544, Perundurai, Tamil Nadu 638052',
    rating: 4.3,
    reviewCount: 1120,
    priceForTwo: '₹620',
    timings: '11:30 AM – 10:45 PM',
    introduction:
      'Catering to SIPCOT professionals, highway travelers, and Perundurai families craving smoky tandoori platters and sizzling Indo-Chinese woks, Paradise Family Restaurant offers a comfortable multi-cuisine escape with plush AC booths and evening outdoor dining.',
    photos: [
      { ...PHOTOS.windowCouple, caption: 'Modern AC Family & Couple Dining' },
      { ...PHOTOS.outdoorFamily, caption: 'Evening Courtyard Tandoor Dining' },
      { ...PHOTOS.highwayExterior, caption: 'SIPCOT Highway Facade' }
    ],
    highlights: [
      'Live charcoal tandoor & smoky grill platters',
      'Popular Indo-Chinese noodles, fried rice & starters',
      'Minutes from Perundurai SIPCOT Industrial Park',
      'AC Family Lounge & evening outdoor terrace'
    ],
    totalSeats: 124,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'AC Family Lounge',
        seats: 64,
        tables: 10,
        availableTables: 5,
        description: 'Plush air-conditioned family booths for team dinners & family outings.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Highway Glass Window',
        seats: 24,
        tables: 6,
        availableTables: 3,
        description: 'Modern backlit window booths.'
      },
      {
        id: 'outdoor',
        type: 'Outdoor',
        label: 'Evening Grill Patio',
        seats: 20,
        tables: 5,
        availableTables: 2,
        description: 'Open-air patio tables near the live tandoor.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Couple Dining Corner',
        seats: 16,
        tables: 8,
        availableTables: 4,
        description: 'Cozy two-person tables with warm dimmable sconces.'
      }
    ],
    menu: [
      {
        id: 'pfr-1',
        name: 'Tandoori Chicken (Half)',
        category: 'Tandoor & Grills',
        price: 290,
        isVeg: false,
        isAvailable: true,
        badge: 'Smoky Classic',
        description: 'Yogurt-and-spice marinated chicken charred in a clay tandoor with mint chutney.'
      },
      {
        id: 'pfr-2',
        name: 'Dragon Chicken & Schezwan Fried Rice',
        category: 'Indo-Chinese',
        price: 280,
        isVeg: false,
        isAvailable: true,
        description: 'Crisp chilli-garlic chicken strips paired with fiery wok-tossed fried rice.'
      },
      {
        id: 'pfr-3',
        name: 'Mutton Rogan Josh',
        category: 'North Indian Mains',
        price: 340,
        isVeg: false,
        isAvailable: false,
        unavailableReason: 'Mutton Rogan Josh is currently unavailable today.',
        alternativeDish: 'Tandoori Chicken (Half)',
        description: 'Kashmiri-style slow-braised mutton in aromatic saffron-tomato gravy.'
      },
      {
        id: 'pfr-4',
        name: 'Paneer Tikka & Garlic Naan',
        category: 'Tandoor & Grills',
        price: 250,
        isVeg: true,
        isAvailable: true,
        description: 'Char-grilled spiced paneer skewers served alongside crisp butter garlic naan.'
      }
    ]
  },
  {
    id: 'royal-chettinad-ajmeer-biryani',
    name: 'Royal Chettinad & Ajmeer Biryani',
    tagline: 'Bold Chettinad Curries & Fast-Casual Biryani in Perundurai',
    category: 'Biryani & Mess',
    dietType: 'Non-Veg & Veg',
    area: 'Perundurai Bypass / Town',
    address: 'Bypass Cross Road, Near Perundurai Town Arch, Perundurai, Tamil Nadu 638052',
    rating: 4.2,
    reviewCount: 890,
    priceForTwo: '₹440',
    timings: '11:30 AM – 10:30 PM',
    introduction:
      'Blending Karaikudi Chettinad spice blends with comforting Ajmeer-style dum biryani, this bustling Perundurai spot is a go-to for quick biryani lunches, pepper chicken starters, and late-evening parotta dinners.',
    photos: [
      { ...PHOTOS.konguFeast, caption: 'Chettinad Chicken Curry & Dum Biryani' },
      { ...PHOTOS.windowCouple, caption: 'Clean Quick-Dine Seating' }
    ],
    highlights: [
      'Aromatic star-anise & kalpasi Chettinad gravies',
      'Value bucket biryani combos for groups',
      'Quick bypass & town access',
      'Hot late-evening parotta & salna bar'
    ],
    totalSeats: 78,
    seatingTypes: [
      {
        id: 'family',
        type: 'Family',
        label: 'Group & Family Tables',
        seats: 42,
        tables: 7,
        availableTables: 3,
        description: 'Sturdy family tables for sharing bucket biryanis.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Front Glass Window',
        seats: 20,
        tables: 5,
        availableTables: 2,
        description: 'Window seating overlooking the bypass junction.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Quick Two-Seaters',
        seats: 16,
        tables: 8,
        availableTables: 4,
        description: 'Fast-service 2-seater tables.'
      }
    ],
    menu: [
      {
        id: 'rca-1',
        name: 'Royal Chettinad Chicken Gravy & Parotta',
        category: 'Chettinad Specials',
        price: 210,
        isVeg: false,
        isAvailable: true,
        badge: 'House Hit',
        description: 'Roasted coconut and kalpasi chicken curry served with 2 flaky parottas.'
      },
      {
        id: 'rca-2',
        name: 'Ajmeer Hyderabadi Mutton Biryani',
        category: 'Biryanis',
        price: 295,
        isVeg: false,
        isAvailable: true,
        description: 'Long-grain basmati biryani layered with saffron, mint, and tender mutton.'
      },
      {
        id: 'rca-3',
        name: 'Crab Lollipop (Nandu Roast)',
        category: 'Chettinad Specials',
        price: 270,
        isVeg: false,
        isAvailable: false,
        unavailableReason: 'Fresh crab stock is unavailable today.',
        alternativeDish: 'Royal Chettinad Chicken Gravy & Parotta',
        description: 'Spiced Chettinad crab claws pan-fried with black pepper.'
      }
    ]
  },
  {
    id: 'rangeela-rajasthan-dhaba',
    name: 'Rangeela Rajasthan Dhaba & Jagdamba Hotel',
    tagline: 'Authentic Pure-Veg North Indian Highway Dhaba on NH 544',
    category: 'Dhaba & Multi-Cuisine',
    dietType: 'Pure Veg',
    area: 'NH 544 Bypass, Perundurai',
    address: 'NH 544 Salem–Coimbatore Bypass, Near Perundurai Toll Approach, Tamil Nadu 638052',
    rating: 4.4,
    reviewCount: 1520,
    priceForTwo: '₹480',
    timings: '11:00 AM – 11:30 PM',
    introduction:
      'A vibrant taste of Rajasthan right along Perundurai’s NH 544 bypass! Rangeela Rajasthan Dhaba & Jagdamba Hotel is celebrated by highway travelers and spice lovers for buttery tandoori rotis, smoky dal tadka, stuffed parathas, and rustic charpai-inspired open-air seating.',
    photos: [
      { ...PHOTOS.outdoorFamily, caption: 'Open-Air Highway Dhaba Seating Under Lights' },
      { ...PHOTOS.highwayExterior, caption: 'NH 544 Dhaba Roadside Entrance' }
    ],
    highlights: [
      '100% Pure Veg Rajasthani & Punjabi Dhaba kitchen',
      'Crisp clay-tandoor phulkas, rotis & stuffed parathas',
      'Open-air evening dhaba ambiance along NH 544',
      'Late-night highway dining till 11:30 PM'
    ],
    totalSeats: 136,
    seatingTypes: [
      {
        id: 'outdoor',
        type: 'Outdoor',
        label: 'Open-Air Dhaba Courtyard',
        seats: 64,
        tables: 16,
        availableTables: 7,
        description: 'Classic breezy highway dhaba tables under warm bulbs and starry skies.'
      },
      {
        id: 'family',
        type: 'Family',
        label: 'Covered Family Pavilion',
        seats: 48,
        tables: 8,
        availableTables: 4,
        description: 'Shaded group tables ideal for family highway dinners.'
      },
      {
        id: 'window',
        type: 'Window',
        label: 'Side Arch Window',
        seats: 12,
        tables: 3,
        availableTables: 2,
        description: 'Breezy arch window seating inside the pavilion.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Quiet Corner Two-Tops',
        seats: 12,
        tables: 6,
        availableTables: 3,
        description: 'Cozy two-person tables along the lantern garden wall.'
      }
    ],
    menu: [
      {
        id: 'rrd-1',
        name: 'Dal Tadka & 3 Tandoori Butter Rotis',
        category: 'Dhaba Classics',
        price: 195,
        isVeg: true,
        isAvailable: true,
        badge: 'Highway Hit',
        description: 'Yellow lentils tempered with cumin, garlic & red chilli ghee, paired with crisp rotis.'
      },
      {
        id: 'rrd-2',
        name: 'Rajasthani Dal Baati Churma',
        category: 'Rajasthani Specials',
        price: 260,
        isVeg: true,
        isAvailable: false,
        unavailableReason: 'Dal Baati Churma is prepared only on Saturdays & Sundays.',
        alternativeDish: 'Dal Tadka & 3 Tandoori Butter Rotis',
        description: 'Baked wheat baatis dipped in pure ghee with panchmel dal and sweet churma.'
      },
      {
        id: 'rrd-3',
        name: 'Paneer Butter Masala & Aloo Paratha',
        category: 'Dhaba Classics',
        price: 240,
        isVeg: true,
        isAvailable: true,
        description: 'Rich makhani paneer paired with flaky spiced potato stuffed flatbread.'
      },
      {
        id: 'rrd-4',
        name: 'Matka Sweet Lassi',
        category: 'Drinks',
        price: 80,
        isVeg: true,
        isAvailable: true,
        badge: 'Refreshing',
        description: 'Thick churned yogurt lassi served chilled in an earthen kulhad.'
      }
    ]
  },
  {
    id: 'meat-and-eat-perundurai',
    name: 'Meat and Eat',
    tagline: 'Crispy Fried Chicken, Burgers & Youth Café Hangout',
    category: 'Cafe & Quick Bites',
    dietType: 'Non-Veg & Veg',
    area: 'Perundurai Town / KEC Approach',
    address: 'Kovai Main Road, Perundurai, Tamil Nadu 638052',
    rating: 4.3,
    reviewCount: 910,
    priceForTwo: '₹420',
    timings: '11:00 AM – 10:30 PM',
    introduction:
      'A lively quick-service cafe and fried chicken joint in Perundurai, Meat and Eat is the go-to hangout for crunchy peri-peri wings, juicy smash burgers, loaded wraps, and chilled mojitos for students and young families.',
    photos: [
      { ...PHOTOS.windowCouple, caption: 'Vibrant Café Window & Couple Booths' },
      { ...PHOTOS.outdoorFamily, caption: 'Casual Hangout Seating' }
    ],
    highlights: [
      'Freshly breaded crispy fried chicken & wings',
      'Value burger meals, wraps & cheesy fries',
      'Cool air-conditioned cafe vibe with upbeat music',
      'Popular student & family weekend snack spot'
    ],
    totalSeats: 64,
    seatingTypes: [
      {
        id: 'window',
        type: 'Window',
        label: 'Café Window Bar',
        seats: 20,
        tables: 5,
        availableTables: 3,
        description: 'Sunlit street-facing cafe window tables.'
      },
      {
        id: 'couple',
        type: 'Couple',
        label: 'Couple Café Booths',
        seats: 20,
        tables: 10,
        availableTables: 5,
        description: 'Cozy two-person booths with power outlets.'
      },
      {
        id: 'family',
        type: 'Family',
        label: 'Group Bucket Tables',
        seats: 24,
        tables: 4,
        availableTables: 2,
        description: '6-seater tables for sharing fried chicken buckets.'
      }
    ],
    menu: [
      {
        id: 'me-1',
        name: 'Crispy Fried Chicken Bucket (6 Pcs)',
        category: 'Fried Chicken',
        price: 399,
        isVeg: false,
        isAvailable: true,
        badge: 'Party Hit',
        description: 'Golden crunchy spiced chicken pieces served with garlic mayo dip.'
      },
      {
        id: 'me-2',
        name: 'Peri-Peri Chicken Burger Combo',
        category: 'Burgers & Wraps',
        price: 210,
        isVeg: false,
        isAvailable: true,
        description: 'Crispy chicken fillet burger with spicy peri-peri fries and cola.'
      },
      {
        id: 'me-3',
        name: 'Belgian Dark Chocolate Waffle',
        category: 'Desserts & Shakes',
        price: 145,
        isVeg: true,
        isAvailable: false,
        unavailableReason: 'Waffle iron maintenance in progress; unavailable right now.',
        alternativeDish: 'Crispy Fried Chicken Bucket (6 Pcs)',
        description: 'Warm crisp waffle drizzled with melted dark chocolate and vanilla scoop.'
      },
      {
        id: 'me-4',
        name: 'Cheesy Veg Crunch Burger',
        category: 'Burgers & Wraps',
        price: 135,
        isVeg: true,
        isAvailable: true,
        description: 'Herb-potato patty topped with melted cheddar and crisp lettuce.'
      }
    ]
  }
];
