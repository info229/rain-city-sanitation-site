export const company = {
  name: "Rain City Sanitation",
  tagline: "Clean Spaces. Happy Faces.",
  phoneDisplay: "(206) 973-6485",
  phoneHref: "tel:+12069736485",
  textHref: "sms:+12069736485",
  email: "info@raincitysanitation.com",
  instagramHref: "https://www.instagram.com/rain_city_sanitation/",
  facebookHref: "https://www.facebook.com/profile.php?id=61566151973819",
  mapsHref: "https://www.google.com/maps?cid=17524305295931546993",
  hoursDisplay: "Every day, 8 AM to 9 PM",
  startingPrice: 60,
  licenseNumber: "RAINCCS762QG",
  serviceArea: "Greater Seattle & Eastside",
  serviceAreaLong:
    "Greater Seattle, Bellevue, Kirkland, Renton, Kent, Lynnwood, Redmond, Shoreline, Issaquah, Bothell, Sammamish, Woodinville, Kenmore, Mercer Island, Newcastle, and nearby Eastside communities.",
  address: "Kirkland, WA",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/instant-quote", label: "Instant Quote" },
  { href: "/business-services", label: "Business Services" },
  { href: "/what-we-take", label: "What We Take" },
  { href: "/areas-we-serve", label: "Areas We Serve" },
  { href: "/blog", label: "Junk Tips" },
];

export const serviceLinks = [
  { href: "/junk-removal", label: "Junk Removal" },
  { href: "/storm-debris-yard-waste-removal", label: "Storm & Yard Waste" },
  { href: "/roof-moss-removal", label: "Roof Moss Removal" },
  { href: "/pressure-washing", label: "Pressure Washing" },
  { href: "/business-services", label: "Business Services" },
];

export const trustPoints = [
  "On-Time Service You Can Count On",
  "Fast Quotes by Text",
  "Clear Pricing Before We Start",
  "Fully Licensed & Insured Professionals",
];

export const itemPricing = [
  { item: "Mattress / Box Spring", price: "$35-$55", note: "Easy curbside pickup pricing for standard units." },
  { item: "Couch / Love Seat", price: "$45-$75", note: "Depends on size, access, and whether it needs disassembly." },
  { item: "Household Furniture", price: "$35-$85", note: "Dressers, tables, shelving, chairs, and similar items." },
  { item: "Large Appliances & Electronics", price: "$45-$100", note: "Washers, dryers, refrigerators, TVs, and more." },
  { item: "Hot Tubs / Specialty Items", price: "Starting at $300", note: "Custom quote based on labor, teardown, and haul-away needs." },
  { item: "Yard Waste", price: "$175 per yard", note: "Brush, trimmings, clippings, and bagged landscape debris." },
  { item: "Construction Debris", price: "$335 per ton", note: "Mixed demo debris with pricing based on weight and material." },
  { item: "Concrete", price: "$200 per yard", note: "Heavy material pricing reflects handling and disposal cost." },
];

export const loadPricing = [
  { label: "Minimum Load", range: "$65-$100", description: "A few quick items or a small curbside pickup." },
  { label: "1/4 Load", range: "$100-$350", description: "Small room cleanout, a few furniture pieces, or garage overflow." },
  { label: "1/2 Load", range: "$350-$600", description: "Typical apartment cleanout or medium renovation debris." },
  { label: "3/4 Load", range: "$600-$850", description: "Large garage, storage unit, or multi-room pickup." },
  { label: "Full Load", range: "$850-$1,100", description: "Whole-home cleanout, heavy mixed materials, or major retail haul-away." },
];

export const processSteps = [
  {
    step: "01",
    title: "Send photos or call",
    description: "Text us photos for the fastest quote, or call if you want to talk it through right away.",
  },
  {
    step: "02",
    title: "Get clear pricing and schedule",
    description: "We confirm the scope, give you a straightforward price range, and lock in a service window.",
  },
  {
    step: "03",
    title: "We load it and haul it away",
    description: "Our crew shows up on time, does the heavy lifting, and leaves your space clean and clear.",
  },
];

export const serviceCards: { title: string; description: string; href?: string; linkLabel?: string }[] = [
  { title: "Furniture", description: "Couches, recliners, dressers, tables, shelving, office furniture, and bulky pieces." },
  { title: "Mattresses", description: "Mattresses, box springs, bed frames, and bedroom furniture ready for haul-away." },
  { title: "Appliances", description: "Washers, dryers, refrigerators, ovens, dishwashers, and other large household units." },
  { title: "Electronics", description: "TVs, monitors, computers, printers, and outdated electronics that need proper disposal." },
  {
    title: "Yard Debris",
    description: "Branches, brush, bagged clippings, storm cleanup, and landscape haul-away.",
    href: "/storm-debris-yard-waste-removal",
    linkLabel: "Storm debris & yard waste removal",
  },
  { title: "Garage Cleanouts", description: "Boxes, broken gear, old shelving, bulky storage, and full garage resets." },
  { title: "Storage Units", description: "Move-out cleanups, abandoned contents, and fast unit clear-outs on deadline." },
  { title: "Construction Debris", description: "Demo scraps, wood, drywall, concrete, and contractor cleanup support." },
  { title: "Specialty Removals", description: "Hot tubs, sheds, playsets, and awkward heavy items with custom handling." },
];

export const restrictedItems = [
  "Hazardous chemicals",
  "Paints and solvents",
  "Asbestos-containing materials",
  "Biohazard waste",
  "Pressurized tanks",
];

export const areas = [
  "Seattle",
  "Bellevue",
  "Kirkland",
  "Renton",
  "Kent",
  "Lynnwood",
  "Redmond",
  "Shoreline",
  "Issaquah",
  "Bothell",
  "Sammamish",
  "Woodinville",
  "Kenmore",
  "Mercer Island",
  "Newcastle",
];

export const companyProof = [
  "Absher",
  "Pivotal",
  "Dollar Store",
  "Floor & Decor",
  "West Coast Self-Storage",
  "Claddagh",
];

export const testimonials = [
  {
    name: "Will",
    quote:
      "I've worked with Jay and the team several times. They're efficient, easy to communicate with, and I was really happy with the results.",
  },
  {
    name: "Jrod Shlemmer",
    quote:
      "They were the first company to reply, showed up the same day, communicated well, moved fast, and finished the job for a reasonable price.",
  },
  {
    name: "Ed Yeu",
    quote:
      "Jay and his team picked up removed decking boards, communicated clearly, and did a fantastic job for a very fair price.",
  },
];

// Shared FAQ answers. FAQPage structured data is built from these same objects, so the
// visible text and the schema always match.
export const doINeedToBeHomeFaq = {
  question: "Do I need to be home for the pickup?",
  // [OWNER TO CONFIRM] whether unattended curbside or outdoor pickups are offered. Until confirmed,
  // this answer only states what is certain and asks the customer to raise it when they text.
  answer:
    "Let us know when you text your photo. For inside jobs, someone needs to let us in. For outdoor or curbside pickups, we can talk through whether you need to be there.",
};

export const faqs = [
  {
    question: "What do you take?",
    answer:
      "Furniture, appliances, mattresses, hot tubs, garage and estate cleanouts, construction debris and light demolition, plus yard waste and storm debris. Hazardous chemicals, paints, solvents, asbestos and pressurized tanks need approval first.",
  },
  {
    question: "How does pricing work?",
    answer:
      "Pickups start at $60. The final price depends on volume, weight, material, access such as stairs, and any disassembly. Text a photo and we reply with a price range before anything is booked.",
  },
  {
    question: "Do you offer same-day or next-day junk removal?",
    answer:
      "Often, yes. Same-day and next-day pickups depend on the crew's schedule. We work every day from 8 AM to 9 PM, so text a photo early in the day for the best chance.",
  },
  doINeedToBeHomeFaq,
  {
    question: "What payment methods do you accept?",
    // [OWNER TO CONFIRM] payment methods and commercial invoicing (carried over from the original site).
    answer:
      "Most customers pay by card, cash, or digital wallet. We can also discuss invoicing for repeat commercial clients.",
  },
  {
    question: "Is sending a photo really the fastest way to get a quote?",
    answer:
      "Yes. A few clear photos and your address help us respond quickly with an accurate price range and appointment options.",
  },
];
export const galleryPlaceholders = [
  {
    title: "Garage Demo Cleanup",
    before: "Heavy demo debris, insulation, broken material, and loose cleanup piled inside the garage before haul-away.",
    after: "A full demo cleanup that clears the bulk mess fast and gets the space ready for the next step.",
    image: "/gallery-project-before.jpg",
    imageAlt: "Garage filled with demo debris and insulation before junk removal",
    tag: "Before pickup",
  },
  {
    title: "Garage Demo Cleanup",
    before: "The garage cleared out after service, with only a small stack of material left staged and the usable floor space back.",
    after: "A dramatic before-and-after reset that shows how quickly a heavy debris job can open back up.",
    image: "/gallery-project-after.jpg",
    imageAlt: "Garage cleaned out after debris removal with floor space restored",
    tag: "After service",
  },
  {
    title: "Truck & Disposal Run",
    before: "Professional hauling with branded crew gear and full-service transport.",
    after: "The kind of behind-the-scenes work that gets bulky junk fully out of your life.",
    image: "/gallery-truck.jpg",
    imageAlt: "Rain City Sanitation truck and crew at a disposal facility",
    tag: "Crew in action",
  },
];
