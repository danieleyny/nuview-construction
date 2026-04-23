export const company = {
  name: "Nu-View Construction",
  shortName: "Nu-View",
  tagline: "Transform your home with the power of design.",
  established: 2015,
  phone: "(267) 203-4880",
  phoneHref: "tel:+12672034880",
  email: "info@nuviewconstructions.com",
  emailHref: "mailto:info@nuviewconstructions.com",
  offices: [
    { label: "Rittenhouse Office", address: "1401 Spruce St", city: "Philadelphia, PA 19102" },
    { label: "Chestnut Office", address: "2006 Chestnut St", city: "Philadelphia, PA 19103" },
  ],
  hours: [
    { day: "Monday — Friday", time: "8:00 AM – 8:00 PM" },
    { day: "Saturday", time: "9:00 AM – 4:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  service_areas: "Philadelphia · South Jersey · Main Line",
  socials: {
    instagram: "https://instagram.com/nuview_construction_pa_",
    facebook: "https://facebook.com/profile.php?id=100095043140164",
    tiktok: "https://tiktok.com/@nuviewconstructions",
    youtube: "https://youtube.com/@NuviewConstructionsPhl",
    google: "https://maps.app.goo.gl/ENxG8Z2spV6PmX8y6",
  },
};

export const hero = {
  eyebrow: "Philadelphia · Est. 2015",
  headline: [
    { text: "Architecture of", style: "normal" as const },
    { text: "Lasting Craft.", style: "italic" as const },
  ],
  sub:
    "Trusted general contractor partners delivering residential renovations and commercial construction across Philadelphia — with a commitment to quality, transparency, and timeliness that defines our every project.",
  ctaPrimary: { label: "Begin Your Project", href: "/contact" },
  ctaSecondary: { label: "View Our Work", href: "/projects" },
};

export const stats = [
  { value: "10+", label: "Years Building" },
  { value: "250+", label: "Projects Delivered" },
  { value: "100%", label: "Licensed & Insured" },
  { value: "5.0", label: "Google Rated" },
];

export const about = {
  eyebrow: "About Nu-View",
  heading: "More than a building team — a construction firm deeply rooted in Philadelphia.",
  body: [
    "Our mission is to create beautiful, functional living spaces that reflect each homeowner's unique vision — from kitchens and bathrooms to full home renovations and custom remodeling projects. We approach every job with professionalism, transparency, and a commitment to craftsmanship that never compromises on quality.",
    "As a construction company deeply familiar with Philadelphia's building codes, neighborhood character, and seasonal demands, we know how to maximize energy efficiency in historic properties and design modern commercial spaces. We handle projects with precision and an unwavering commitment to client satisfaction.",
  ],
  pillars: [
    { k: "01", t: "Innovative Design", d: "Expert construction guided by intentional design decisions." },
    { k: "02", t: "Efficient Management", d: "A single point of accountability from permit to punch-list." },
    { k: "03", t: "Transparent Pricing", d: "Competitive estimates with no hidden costs — ever." },
    { k: "04", t: "Warranty Assured", d: "Every Nu-View project is backed by a written guarantee." },
  ],
};

export const services = [
  {
    slug: "residential",
    number: "01",
    title: "Residential Construction",
    short: "New builds, additions, and structural work.",
    body:
      "New home builds, home additions, structural framing, roofing, siding, windows, and interior finish work — all managed by licensed residential general contractors who understand Philadelphia's row houses and historic properties.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80",
  },
  {
    slug: "kitchen",
    number: "02",
    title: "Kitchen Remodeling",
    short: "Custom kitchens designed around how you live.",
    body:
      "Layout redesign, cabinet installation, countertop upgrades, backsplash, flooring, lighting, and full appliance integration. We deliver kitchens that anchor the home with craftsmanship and precision.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80",
  },
  {
    slug: "bathroom",
    number: "03",
    title: "Bathroom Remodeling",
    short: "Spa-grade bathrooms, built to last.",
    body:
      "Shower and tub replacement, custom vanity installation, tile work, lighting, flooring, and plumbing upgrades. Floor-to-ceiling porcelain, floating vanities, and spa-inspired detail executed to the highest standard.",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1600&q=80",
  },
  {
    slug: "commercial",
    number: "04",
    title: "Commercial Construction",
    short: "Office build-outs and retail environments.",
    body:
      "Office build-outs, retail space renovations, structural upgrades, code compliance, and ADA improvements — delivered by a licensed team that keeps your business moving while the work is done.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80",
  },
  {
    slug: "interior",
    number: "05",
    title: "Interior Design & Remodel",
    short: "Open-concept, bespoke, unmistakably yours.",
    body:
      "Open-concept living rooms, office renovations, staircase repair, frameless wall cutouts, and full interior reconfiguration — with a design sensibility that elevates every square foot.",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1600&q=80",
  },
  {
    slug: "outdoor",
    number: "06",
    title: "Outdoor Spaces & Decks",
    short: "Rooftop decks, pergolas, and exteriors.",
    body:
      "Custom deck installation, modern composite decks, rooftop terraces, pergolas, pavilions, exterior framing, and weatherproofing. Outdoor rooms that extend your home with intention.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
  },
];

export const process = [
  {
    k: "01",
    t: "Consultation",
    d: "We meet, walk the space, and listen. You share the vision; we outline what's possible, the realistic timeline, and a transparent budget range.",
  },
  {
    k: "02",
    t: "Design",
    d: "Our team develops project-specific drawings, renderings, and material boards — and identifies every permit your project will need before a wall is touched.",
  },
  {
    k: "03",
    t: "Proposal",
    d: "A detailed, line-item proposal with fixed pricing, schedule milestones, and a written warranty. No ambiguity. No surprise costs downstream.",
  },
  {
    k: "04",
    t: "Build",
    d: "Custom orders, staged deliveries, protected workspaces, and weekly client updates. We treat your home like it's ours until we hand you the keys.",
  },
];

export const projects = [
  {
    id: "rittenhouse-penthouse",
    title: "Rittenhouse Penthouse",
    category: "Full Residential Remodel",
    location: "Rittenhouse Square · Philadelphia",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1800&q=85",
    description: "A 3,200 sq ft top-floor gut renovation with open-plan kitchen, book-matched marble, and a sculptural floating staircase.",
  },
  {
    id: "spruce-brownstone",
    title: "Spruce Street Brownstone",
    category: "Historic Restoration",
    location: "Society Hill · Philadelphia",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1800&q=85",
    description: "Period-correct restoration of an 1870s brownstone façade paired with a contemporary interior conversion.",
  },
  {
    id: "walnut-kitchen",
    title: "Walnut Street Kitchen",
    category: "Kitchen Remodel",
    location: "Fitler Square · Philadelphia",
    year: "2024",
    image: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=1800&q=85",
    description: "Double-island kitchen in rift-sawn oak with integrated appliances and a Calacatta Gold peninsula.",
  },
  {
    id: "chestnut-office",
    title: "Chestnut Office Build-Out",
    category: "Commercial",
    location: "Center City · Philadelphia",
    year: "2023",
    image: "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=1800&q=85",
    description: "12,000 sq ft office floor for a Center City tenant — conference suites, collaboration zones, and café.",
  },
  {
    id: "fitler-bath",
    title: "Fitler Primary Bath",
    category: "Bathroom Remodel",
    location: "Fitler Square · Philadelphia",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800&q=85",
    description: "Wet-room primary bath with floor-to-ceiling slab porcelain, a freestanding tub, and heated micro-cement floors.",
  },
  {
    id: "northern-liberties-deck",
    title: "Northern Liberties Rooftop",
    category: "Outdoor Spaces",
    location: "Northern Liberties · Philadelphia",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1800&q=85",
    description: "Rooftop deck with composite hardwood, structural pergola, integrated LED lighting, and skyline views.",
  },
];

export const testimonials = [
  {
    quote:
      "Nu-View delivered the most complex renovation of our portfolio on schedule and on budget. Their attention to architectural detail is rare in this market.",
    author: "Margaret Chen",
    role: "Principal · Chen Architecture",
  },
  {
    quote:
      "From permit to punch-list, Nu-View set the standard for what a general contractor relationship should be. Transparent communication every single week.",
    author: "David Rosenthal",
    role: "Homeowner · Rittenhouse Square",
  },
  {
    quote:
      "They restored a 150-year-old brownstone façade while gutting the interior — and treated both with equal reverence. Extraordinary craft.",
    author: "Elena & Marco Bellini",
    role: "Homeowners · Society Hill",
  },
  {
    quote:
      "Our office build-out finished two weeks ahead of schedule. The team's jobsite discipline and finish quality were everything we were promised.",
    author: "Jared Okonkwo",
    role: "COO · Meridian Ventures",
  },
];

export const promises = [
  { t: "Innovative Design", d: "Expert construction guided by design-first thinking." },
  { t: "Efficient Management", d: "A single, disciplined process from day one to handover." },
  { t: "Competitive Pricing", d: "Transparent line-item budgets — every project, every time." },
  { t: "Satisfaction Guaranteed", d: "We don't leave until you're genuinely happy with the work." },
  { t: "Project Warranty", d: "A written Nu-View warranty backs every project we deliver." },
  { t: "Exceptional Craft", d: "Licensed tradespeople held to the highest finish standards." },
];

export const neighborhoods = [
  "Rittenhouse Square",
  "Society Hill",
  "Fitler Square",
  "Bella Vista",
  "Washington Square West",
  "Logan Square",
  "Callowhill",
  "Hawthorne",
  "Chinatown",
  "Avenue of the Arts",
  "Ardmore",
  "Cherry Hill",
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
