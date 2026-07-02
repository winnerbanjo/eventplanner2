// Riam Events & Riam Fruits and More Website Seed Data

export const brandInfo = {
  name: "Riam Events",
  tagline: "Crafting Memories, One Event at a Time.",
  phone: "09034407556",
  whatsapp: "09034407556",
  instagram: "riam_events",
  email: "rikcakeandfruitdessert@gmail.com",
  aboutShort: "Riam Events is a full-service event management company dedicated to turning visions into reality through expert planning, coordination, consultation, staffing, and reliable vendor sourcing.",
  aboutLong: "Riam Events is a full-service event management company created to help clients bring their event visions to life with ease, creativity, and excellence. We handle the details, manage the pressure, and ensure your event flows beautifully from start to finish. From intimate celebrations to grand weddings, Riam Events brings structure, beauty, and calm execution to every occasion.",
  vision: "To be the preferred partner for flawless and memorable events, setting industry standards in quality, professionalism, and client satisfaction.",
  mission: "To transform every client’s vision into reality by providing exceptional event planning, coordination, and support services tailored to their goals, budget, and style.",
  
  // Riam Fruits and More brand details
  fruitsName: "Riam Fruits and More",
  instagramFruits: "riamfruits.andmore",
  addressFruits: "20, Ijeun Lukos, Abeokuta, Ogun State",
  fruitsAboutShort: "Riam Fruits and More is your premium event refreshment partner, providing beautifully displayed fruit cups, layered Greek parfaits, fresh juices, and customized fruit bars.",
  
  founder: {
    name: "Mariam O.",
    role: "Founder & Lead Planner",
    bio: "Mariam O. founded Riam Events and Riam Fruits and More out of a deep passion for organization, hospitality, and healthy event refreshments. With years of hands-on experience in the Nigerian events industry, she has built a reputation for grace under pressure, meticulous attention to detail, and a warm, collaborative approach. She believes that every celebration deserves to be told with elegance, premium styling, flawless logistics, and fresh, colorful experiences.",
    personalMessage: "Planning a major event or refreshment setup can feel overwhelming, but it doesn't have to be. My team and I are here to handle the logistics, manage the vendors, and execute the design, leaving you free to fully enjoy every moment of your special day. Let's craft something unforgettable together.",
    photo: "/images/founder_mariam.png"
  },
  stats: [
    { label: "Events Planned", value: "50+" },
    { label: "Guest Capacity", value: "1,500+" },
    { label: "Weddings Managed", value: "30+" },
    { label: "Professional Staff", value: "25+" }
  ],
  values: [
    {
      title: "Integrity",
      description: "We are honest, transparent, and direct in all our dealings. We keep our promises and manage our client budgets with extreme stewardship."
    },
    {
      title: "Professionalism",
      description: "From our standard operations to the elegant attire and conduct of our on-site ushers, we represent the absolute gold standard."
    },
    {
      title: "Collaboration",
      description: "We work hand-in-hand with our clients, listening carefully to their vision and working seamlessly with vendors to co-create magic."
    },
    {
      title: "Creativity",
      description: "No two events should feel the same. We bring bespoke styling details, color palettes, and vendor suggestions tailored to each client."
    },
    {
      title: "Reliability",
      description: "We are the calm in the storm. When challenges arise on event day, our team resolves them swiftly, quietly, and effectively."
    },
    {
      title: "Customer-Centered",
      description: "We prioritize your comfort, peace of mind, and overall guest satisfaction above all else. Your dream is our directive."
    }
  ]
};

// Riam Events Services
export const services = [
  {
    id: "event-planning",
    title: "Event Planning",
    iconName: "Calendar",
    description: "Complete event planning from idea to execution, covering logistics, concept development, budgeting, vendor management, design direction, timeline planning, and event-day delivery.",
    features: [
      "Bespoke event concept & theme design",
      "Comprehensive budget allocation & tracking",
      "Premium vendor sourcing & contract management",
      "Venue scouting, layout mapping, & walkthroughs",
      "RSVP management & guest seating flow setup",
      "Decor, lighting, & stage design direction",
      "Day-of execution schedule and vendor coordination"
    ],
    ctaText: "Plan My Event",
    ctaLink: "/request-quote?service=planning",
    image: "/images/decor_hall_grand.jpg"
  },
  {
    id: "event-coordination",
    title: "Event Coordination",
    iconName: "Clock",
    description: "For clients who already have vendors or plans but need a professional team to manage the event day, coordinate schedules, and handle logistics.",
    features: [
      "Creation of a detailed minute-by-minute event timeline",
      "Vendor handovers & briefing meetings 2-3 weeks pre-event",
      "On-site venue setup supervision and styling check",
      "Guest reception, seating, and food/drink flow management",
      "MC, DJ, and program timeline management",
      "Emergency handling & on-the-spot problem solving",
      "Post-event vendor reconciliation & wrap-up"
    ],
    ctaText: "Book Coordination",
    ctaLink: "/request-quote?service=coordination",
    image: "/images/event_staff_groomsmen.jpg"
  },
  {
    id: "event-consultation",
    title: "Event Consultation",
    iconName: "HelpCircle",
    description: "Professional guidance for clients who need help with event direction, budgeting, vendor selection, layout, or planning decisions but want to self-manage.",
    features: [
      "1-on-1 strategic consultation session (virtual or physical)",
      "Realistic budget review and cost-saving advice",
      "Curated recommendations for trusted vendors in Nigeria",
      "Standard event outline, layout, and scheduling check",
      "Planning checklist template for self-management",
      "Direct answers to design, etiquette, or vendor questions"
    ],
    ctaText: "Book Consultation",
    ctaLink: "/request-quote?service=consultation",
    image: "/images/founder_mariam.png"
  },
  {
    id: "ushering-services",
    title: "Ushering Services",
    iconName: "Users",
    description: "Professional, elegant, and well-trained ushers to welcome, guide, and assist guests during events, ensuring a warm and premium experience.",
    features: [
      "Chic, coordinated, and customizable usher uniforms",
      "Warm reception, registration, and seating of guests",
      "VIP guidance and protocol management",
      "Program booklet, souvenir, and gift distribution support",
      "Crowd control and banquet flow coordination",
      "Polite, eloquent, and highly trained hospitality staff"
    ],
    ctaText: "Request Ushers",
    ctaLink: "/request-quote?service=ushers",
    image: "/images/services_ushering.png"
  },
  {
    id: "bouncers-security",
    title: "Bouncers & Security",
    iconName: "Shield",
    description: "Reliable, physically fit bouncers for crowd control, access management, and VIP security support to keep your celebration safe and private.",
    features: [
      "Entrance access control & guest verification",
      "VIP area protection and direct crowd control",
      "Deterring uninvited guests / party crashers",
      "Close coordination with local security (if needed)",
      "Smart appearance (fitted suits or custom security tees)",
      "Professional, firm, yet polite guest handling"
    ],
    ctaText: "Request Bouncers",
    ctaLink: "/request-quote?service=bouncers",
    image: "/images/services_bouncers.png"
  },
  {
    id: "vendor-sourcing",
    title: "Vendor Sourcing",
    iconName: "Heart",
    description: "Helping clients find reliable vendors for decor, catering, photography, venues, MCs, DJs, lighting, rentals, and more, avoiding costly mistakes.",
    features: [
      "Sourcing vendors matching client's budget and taste",
      "Detailed vendor price comparisons and audits",
      "Contract negotiation and quote verification",
      "Facilitating vendor taste tests & portfolio reviews",
      "Pre-event vendor alignment and logistics checks",
      "Ensuring quality control and service level agreements"
    ],
    ctaText: "Find Vendors",
    ctaLink: "/request-quote?service=sourcing",
    image: "/images/decor_table_pink.jpg"
  }
];

export const processSteps = [
  {
    step: 1,
    title: "Client Consultation",
    description: "We meet (virtually or physically) to discuss your event vision, goals, guest count, budget, style preferences, and overall expectations."
  },
  {
    step: 2,
    title: "Concept & Proposal",
    description: "We craft a unique event design concept, moodboard, sample themes, venue proposals, and draft cost estimations."
  },
  {
    step: 3,
    title: "Budgeting",
    description: "We establish a comprehensive budget sheet, allocating costs to catering, venue, decor, apparel, media, staffing, and contingencies."
  },
  {
    step: 4,
    title: "Venue & Vendor Selection",
    description: "We recommend, vet, and source the perfect venue and top-tier vendors (caterers, DJs, photographers, decorators), reviewing contracts and securing bookings."
  },
  {
    step: 5,
    title: "Timeline & Checklist",
    description: "We build a granular countdown checklist and day-of minute-by-minute program timeline to keep all parties aligned and organized."
  },
  {
    step: 6,
    title: "Design & Setup Plan",
    description: "We finalize layout sketches, floral designs, table scapes, lighting configurations, and coordinate delivery of personalized details."
  },
  {
    step: 7,
    title: "Final Preparations",
    description: "We hold a final briefing with all selected vendors, perform a venue walkthrough, confirm guest counts, and finalize seating charts."
  },
  {
    step: 8,
    title: "Event Execution",
    description: "Our core planning team and ushers run the entire event day on-site, overseeing setup, timeline flow, food service, vendor pacing, and problem solving."
  },
  {
    step: 9,
    title: "Post-Event Wrap-Up",
    description: "We coordinate vendor load-outs, settle final payments, retrieve client personal items, collect feedback, and share initial image/video reviews."
  }
];

export const testimonials = [
  {
    id: "t1",
    clientName: "Bride Lola",
    role: "#LDAMOREAFFAIRS Bride",
    message: "Mariam, you are the absolute best. Thank you for making my wedding day so perfect! From start to finish, you handled every detail with grace, professionalism, and calm composure. The ushers were extremely polite, and your assistant support was fantastic. We didn't have to worry about a single thing!",
    rating: 5,
    eventDate: "August 2024"
  },
  {
    id: "t2",
    clientName: "Adebare @ 50",
    role: "Celebrant",
    message: "I was highly impressed by Mariam's absolute composure, command, and professionalism. The pre-event vendors' meeting she organized was brilliant and set the tone for a perfectly coordinated day. She managed to keep the event schedule on time while keeping all vendors happy.",
    rating: 5,
    eventDate: "June 2024"
  },
  {
    id: "t3",
    clientName: "Temitope Bamigboye",
    role: "Client",
    message: "Riam Events made the planning process of my mother's 50th birthday naming ceremony seamless. They took the heavy burden of vendor chasing off our shoulders and created a beautiful memory for our family. The styling was gorgeous, and the guest hospitality was top-notch.",
    rating: 5,
    eventDate: "September 2023"
  },
  {
    id: "t4",
    clientName: "Bride Mabel",
    role: "#okwutex Bride",
    message: "Planning a wedding from outside Lagos was stressing me out until I met Riam Events. They sourced excellent local vendors, coordinated everything via video calls, and executed a perfect 500-guest wedding reception without a single hitch. Recommended 100%!",
    rating: 5,
    eventDate: "August 2024"
  }
];

export const portfolioEvents = [
  {
    id: "lola-doja",
    title: "Lola & Doja",
    hashtag: "#LDAMOREAFFAIRS",
    date: "August 30th and 31st, 2024",
    venue: "OOPL Event Center",
    location: "Abeokuta, Ogun State",
    client: "Baotin Caterers & Bride Lola",
    nature: "Full Planning, Wedding",
    guestCapacity: 1500,
    coverImage: "/images/wedding_white_hug.jpg",
    gallery: [
      "/images/wedding_white_hug.jpg",
      "/images/decor_hall_grand.jpg",
      "/images/decor_table_pink.jpg",
      "/images/wedding_traditional_wine.jpg"
    ],
    summary: "A grand two-day wedding celebration with 1,500 guests at the prestigious OOPL Event Center. Riam Events managed the full planning, guest invitations, VIP protocol, and complete day-of coordination, in partnership with premium local catering teams.",
    category: "Weddings",
    size: "Large Events",
    serviceType: "Full Planning",
    testimonialId: "t1"
  },
  {
    id: "mabel-stanley",
    title: "Mabel & Stanley",
    hashtag: "#okwutex",
    date: "August 17th, 2024",
    venue: "Milkson Event Center",
    location: "Igbogbo, Ikorodu, Lagos State",
    client: "Bride Mabel",
    nature: "Full Planning, Wedding",
    guestCapacity: 500,
    coverImage: "/images/wedding_bride_back.jpg",
    gallery: [
      "/images/wedding_bride_back.jpg",
      "/images/decor_table_close.jpg",
      "/images/decor_table_side.jpg",
      "/images/wedding_dance.jpg"
    ],
    summary: "A beautiful, premium wedding ceremony in Ikorodu. The project included intensive vendor sourcing (decor, catering, sound system) and smooth event-day schedule coordination. Riam Events ensured a classy, warm reception ambiance for 500 guests.",
    category: "Weddings",
    size: "Large Events",
    serviceType: "Full Planning",
    testimonialId: "t4"
  },
  {
    id: "jimoh-house-party",
    title: "The Jimoh Intimate House Party",
    hashtag: "#JimohGathering",
    date: "June 17th, 2024",
    venue: "Laderin Residence",
    location: "Abeokuta, Ogun State",
    client: "Mr Olaniyi Jimoh",
    nature: "Intimate Dinner & House Party",
    guestCapacity: 150,
    coverImage: "/images/event_jimoh_party.png",
    gallery: [
      "/images/event_jimoh_party.png",
      "/images/finger_puff_puff.jpg",
      "/images/finger_chicken.jpg",
      "/images/finger_spring_rolls.jpg",
      "/images/finger_samosas.jpg",
      "/images/decor_gold_chairs.jpg"
    ],
    summary: "An exquisite, intimate outdoor gathering with warm fairy lighting and live jazz. Riam Events handled the cozy furniture layout, small chops catering coordination, cocktail menu selection, and professional ushering, ensuring a cozy yet high-class atmosphere.",
    category: "House Parties",
    size: "Small Events",
    serviceType: "Coordination",
    testimonialId: "t2"
  },
  {
    id: "bamigboye-naming",
    title: "The Bamigboye Naming Ceremony",
    hashtag: "#BamigboyeNaming",
    date: "September 22nd, 2023",
    venue: "De’garden Victoria Park Estate",
    location: "Osapa London, Lagos Island",
    client: "Mr Temitope Bamigboye",
    nature: "Baby Naming Ceremony",
    guestCapacity: 200,
    coverImage: "/images/event_naming_ceremony.png",
    gallery: [
      "/images/event_naming_ceremony.png",
      "/images/decor_gold_chairs.jpg"
    ],
    summary: "A premium infant naming ceremony characterized by sophisticated pastel floral styling and luxury details. Riam Events managed vendor handovers, setup checks, guest welcoming protocols, and catering flow for 200 high-profile attendees.",
    category: "Naming Ceremonies",
    size: "Small Events",
    serviceType: "Coordination",
    testimonialId: "t3"
  },
  {
    id: "adedolapo-adeola",
    title: "Adedolapo & Adeola",
    hashtag: "#THEAALOVESTORY",
    date: "July 1st, 2023",
    venue: "OOPL Event Center",
    location: "Abeokuta, Ogun State",
    client: "Alhaji Adewole",
    nature: "Full Planning, Wedding",
    guestCapacity: 400,
    coverImage: "/images/wedding_traditional_wine.jpg",
    gallery: [
      "/images/wedding_traditional_wine.jpg",
      "/images/decor_hall_grand.jpg",
      "/images/decor_table_pink.jpg",
      "/images/wedding_igbo_red.jpg"
    ],
    summary: "A high-fashion wedding ceremony blending modern details with rich cultural heritage. Featuring custom traditional purple matching attire for the bridal entourage and an elegant gold reception stage, Riam Events planned and managed this seamless celebration.",
    category: "Weddings",
    size: "Large Events",
    serviceType: "Full Planning",
    testimonialId: null
  }
];

// ==========================================
// RIAM FRUITS AND MORE SEED DATA
// ==========================================

export const fruitCategories = [
  {
    id: "cat-cups",
    title: "Fruit Cups",
    description: "Diced fresh seasonal fruits layered in premium cups. Available in Small, Medium, and Large sizes.",
    startingPrice: "₦1,200",
    image: "/images/fruit_bar_setup.jpg",
    link: "/fruits#cups"
  },
  {
    id: "cat-parfait",
    title: "Greek Yoghurt Parfait",
    description: "Creamy, premium Greek yoghurt layered with fresh strawberries, blueberries, granola, peaches, and nuts.",
    startingPrice: "₦1,500",
    image: "/images/fruit_tree.jpg",
    link: "/fruits#parfaits"
  },
  {
    id: "cat-juice",
    title: "Fresh Fruit Juice",
    description: "100% natural juices with no preservatives. Cold-pressed blends like Watermelon Chill, Pine Twist, and Tigernut.",
    startingPrice: "₦2,000",
    image: "/images/fruit_bar_setup.jpg",
    link: "/fruits#juices"
  },
  {
    id: "cat-display",
    title: "Event Displays & Custom Bars",
    description: "Beautiful event displays including Fruit Trees, Pineapple Boats, Parfait Stands, and mobile fresh juice bars.",
    startingPrice: "₦2,500",
    image: "/images/fruit_bar_setup.jpg",
    link: "/fruits#setups"
  }
];

export const fruitCupsMenu = [
  {
    name: "Big Glass Cup",
    price: "₦2,000",
    fruits: [
      "Watermelon", "Pineapple", "Cucumber", "Pawpaw", "Tangerine", 
      "Strawberry", "Blueberry", "Grapes", "Kiwi"
    ]
  },
  {
    name: "Medium Glass Cup",
    price: "₦1,500",
    fruits: [
      "Watermelon", "Pineapple", "Cucumber", "Strawberry", "Blueberry"
    ]
  },
  {
    name: "Small Glass Cup",
    price: "₦1,200",
    fruits: [
      "Watermelon", "Pineapple", "Cucumber", "Grapes"
    ]
  }
];

export const otherFruitServices = [
  {
    name: "Pineapple Boat",
    price: "₦2,500",
    description: "Half pineapple hollowed out and filled with delicious diced mixed fruits, beautifully styled.",
    image: "/images/fruit_tree.jpg"
  },
  {
    name: "Pineapple Pud",
    price: "₦2,500",
    description: "Exquisite pineapple dessert presentation, featuring fresh whipped notes and fruit toppings.",
    image: "/images/fruit_bar_setup.jpg"
  },
  {
    name: "Mini Fruit Basket",
    price: "₦2,500",
    description: "A compact curated basket of whole and sliced fruits, styled for individual guests or VIP tables.",
    image: "/images/fruit_tree.jpg"
  },
  {
    name: "Disposable Covered Cup Service",
    price: "₦2,000",
    description: "Fresh diced fruits served in secure disposable cups, perfect for outdoor social gatherings or corporate picnics.",
    image: "/images/fruit_bar_setup.jpg"
  }
];

export const yogurtParfait = {
  title: "Greek Yoghurt Parfait",
  description: "Creamy Greek yoghurt layered with fresh fruits, coconut, nuts, and natural sweetness. Ideal for personal catering, bridal showers, dessert tables, and early morning events.",
  prices: [
    { size: "16oz (Big)", price: "₦5,000" },
    { size: "12oz (Medium)", price: "₦3,500" },
    { size: "250ml (Small)", price: "₦2,000" },
    { size: "150ml (Mini)", price: "₦1,500" }
  ],
  ingredients: [
    "Sweetened Greek yoghurt", "Fresh coconut flakes", "Peach apple slices", 
    "Grapes", "Organic Granola", "Almond nuts", 
    "Baked coconut chips", "Cashew nuts", "Fresh Strawberry", "Blueberry"
  ]
};

export const juicesMenu = [
  // Menu Row 1
  { name: "Watermelon Chill", desc: "Pure watermelon, served ice-cold", price: "₦2,000" },
  { name: "Tropical Sunrise", desc: "Pineapple, mango, and orange blend", price: "₦2,500" },
  { name: "Green Vitality", desc: "Kiwi, green apple, and spinach fusion", price: "₦3,000" },
  { name: "Pineapple Chill", desc: "Pure pineapple served in ice", price: "₦2,000" },
  { name: "Green Zen", desc: "Cucumber, green apple, and mint leaves", price: "₦3,000" },
  // Menu Row 2
  { name: "Ruby Splash", desc: "Watermelon and beetroot blend", price: "₦2,000" },
  { name: "Golden Glow", desc: "Pineapple and beetroot blend", price: "₦2,000" },
  { name: "Pine Twist", desc: "Pineapple, ginger, and lemon blend", price: "₦2,500" },
  { name: "Carrot Chill", desc: "Pure carrots blend served in ice", price: "₦3,000" },
  { name: "Tigernut", desc: "Rich tigernut blend served ice-cold", price: "₦2,000" }
];

export const cupOptions = [
  { id: 1, name: "Square big cup" },
  { id: 2, name: "Round medium cup" },
  { id: 3, name: "Long tall small cup" },
  { id: 4, name: "Short tall small cup" },
  { id: 5, name: "Premium big cup" },
  { id: 6, name: "Rose shape big cup" },
  { id: 7, name: "Short tall small cup" },
  { id: 8, name: "Spiral long tall big cup" },
  { id: 9, name: "Small cup" },
  { id: 10, name: "Ceramic small cup" },
  { id: 11, name: "Ceramic short cup" },
  { id: 12, name: "Disposable cup" }
];

export const displayOptions = [
  { name: "Fruit Bar", desc: "Beautifully styled wooden fruit bar complete with chilled storage and flower details." },
  { name: "Parfait Stand", desc: "Multi-layered glass or silver stands designed to exhibit colorful yoghurt cups." },
  { name: "Fruit Tower / Tree", desc: "Eye-catching palm-tree styled fruit configurations (up to 4 feet tall)." },
  { name: "Juice Station", desc: "Chilled glass dispensers labeled with customized chalkboard menus." },
  { name: "Pineapple Display", desc: "Arrangements of fresh pineapple boats and puds." },
  { name: "Event Dessert / Fruit Corner", desc: "Complete refreshment stations custom-designed to match your theme." }
];

export const bookingPolicies = [
  "Clients should request an invoice after selecting their preferred service.",
  "Juicing fruits at the venue attracts an extra cost or mobile bar charge.",
  "A 15% service charge applies for setup displays that exclude a mobile bar.",
  "Damages to charged glass cups will be paid for in full by the client.",
  "Display of parfait with glass decor attracts an extra cost.",
  "Logistics within Abeokuta costs a flat rate of ₦15,000.",
  "Logistics outside Abeokuta will be charged based on distance and location.",
  "No-refund policy applies against the deposit after payment has been cleared.",
  "Branding of cups with client pictures or event details attracts an extra cost.",
  "40% upfront payment is required immediately after receiving the invoice to seal the date.",
  "60% balance must be paid at least 3 days before the event date."
];
