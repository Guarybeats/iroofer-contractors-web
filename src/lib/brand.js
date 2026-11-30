// Single source of truth for site copy. Mirrors design-system/brand.md + tokens.json.
export const brand = {
  name: 'iRoofer Contractors',
  shortName: 'iRoofer',
  founded: 2019,
  tagline: 'Local, family-owned roofing you can trust',
  location: 'Dallas, GA',
  phone: '(470) 236-1410',
  email: 'iroofercontractors@gmail.com',
  url: 'https://iroofercontractors.com',
  hours: {
    weekdays: 'MON–FRI 9am–7pm',
    saturday: 'SAT 9am–5pm',
    sunday: 'SUN Closed',
    full: 'MON–FRI 9am–7pm | SAT 9am–5pm | SUN Closed',
  },
  serviceArea: [
    'Dallas, GA', 'Douglasville', 'Hiram', 'Powder Springs',
    'Marietta', 'Acworth', 'Kennesaw', 'Austell',
    'Mableton', 'Lithia Springs',
    'Roswell', 'Alpharetta', 'Canton'
  ],
  pitch:
    'iRoofer Contractors is a local, family-owned roofing company serving Dallas, GA and the greater Atlanta metro. ' +
    'Roof repair, full replacement, and new-construction roofing with honest pricing, clean job sites, and work we stand behind.',
  fonts: {
    import: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap'
  },
  // Qualitative trust only — no review totals, star ratings or job counts.
  trust: [
    { num: '2019', lbl: 'Family-Owned Since' },
    { num: 'OC', lbl: 'Owens Corning Contractor Rewards Member' },
    { num: '100%', lbl: 'Local Dallas Crew' }
  ]
};

export const services = [
  {
    slug: 'roof-repair',
    title: 'Roof Repair',
    metaDesc:
      'Roof leak, flashing, and shingle repair across Metro Atlanta. Dallas GA jobs: see /roof-repair-dallas-ga/. Free inspection.',
    tagline: 'Stop the leak before it spreads.',
    image: '/assets/service-repair.jpg?v=4',
    webp: '/assets/service-repair.webp?v=4',
    imageAlt: 'Roof repair by iRoofer Contractors in Dallas, GA — leak, flashing, and shingle work',
    summary:
      'From storm damage to worn flashing, we find where the water gets in and fix it, so a small problem stays small.',
    bullets: [
      'Emergency leak detection & tarping',
      'Shingle, flashing & vent repairs',
      'Storm and wind damage assessment',
      'Honest fix-it-first advice (no upsell)'
    ]
  },
  {
    slug: 'roof-replacement',
    title: 'Roof Replacement',
    metaDesc:
      'Full tear-off and replacement with architectural shingles, installed by an Owens Corning Contractor Rewards member in Dallas, GA & Metro Atlanta.',
    tagline: 'A new roof that lasts decades.',
    image: '/assets/cc-dallas-replacement-shingles.jpg?v=1',
    webp: '/assets/cc-dallas-replacement-shingles.webp?v=1',
    imageAlt: 'Finished architectural shingles, pipe boot, and ridge on a Dallas, GA roof replacement by iRoofer Contractors',
    summary:
      'We take off the old roof and put on a new one, installed by an Owens Corning Contractor Rewards member. Clean and built to last, with the shingle maker’s standard warranty.',
    bullets: [
      'Complete tear-off & deck inspection',
      'Architectural & premium shingle options',
      'Synthetic underlayment & ridge vents',
      'Daily cleanup — magnets for nails'
    ]
  },
  {
    slug: 'new-construction',
    title: 'New Construction',
    tagline: 'Roofing done right from frame-up.',
    image: '/assets/service-newconstruction.jpg?v=3',
    webp: '/assets/service-newconstruction.webp?v=3',
    imageAlt: 'New construction roof installation on a Paulding County home by iRoofer Contractors',
    summary:
      'We partner with builders and homeowners on new builds to install a roof that matches the design and the budget.',
    bullets: [
      'Builder & homeowner coordination',
      'Design-matched shingle selection',
      'Code-compliant installation',
      'Final walkthrough & warranty setup'
    ]
  },
  {
    slug: 'gutter-repair-replacement',
    title: 'Gutter Repair & Replacement',
    tagline: 'Protect your roof, fascia, and foundation.',
    image: '/assets/service-gutters-main.jpg?v=2',
    webp: '/assets/service-gutters-main.webp?v=2',
    imageAlt: 'Seamless gutter installation on a Dallas, GA home by iRoofer Contractors',
    summary:
      'Clogged or broken gutters can send water under your shingles and against your foundation. We fix, re-hang, and replace gutters and downspouts so water flows away from your home.',
    bullets: [
      'Gutter cleaning, repair & realignment',
      'Full seamless gutter replacement',
      'Downspout & drainage correction',
      'Leaf-guard & gutter guard options'
    ]
  },
  {
    slug: 'storm-damage-roof-repair',
    title: 'Storm Damage Roof Repair',
    metaDesc:
      'Wind, hail and limb damage is easy to miss from the ground. Free inspection, emergency tarping, and full documentation for your claim.',
    tagline: 'Storm response across west Metro Atlanta.',
    image: '/assets/storm-damage.jpg?v=2',
    webp: '/assets/storm-damage.webp?v=2',
    imageAlt: 'Storm damage roof inspection and repair after hail and wind in west Metro Atlanta',
    summary:
      'Wind, hail, and fallen limbs do damage that is easy to miss from the ground. We inspect free, put on an emergency tarp when a roof is open to the weather, and document everything you need for your claim.',
    bullets: [
      'Free post-storm roof inspection',
      'Emergency tarping',
      'Hail and wind damage documentation for your claim',
      'Full repair or replacement once the claim is settled'
    ]
  },
  {
    slug: 'siding',
    title: 'Siding Repair & Replacement',
    metaDesc:
      'Siding repair and replacement in Dallas, GA and west Metro Atlanta. Same local crew as our roofing work. Free visit. Call (470) 236-1410.',
    tagline: 'Walls that shed water like the roof does.',
    image: '/images/jobs/shake-siding-smyrna-ga-2.webp',
    webp: '/images/jobs/shake-siding-smyrna-ga-2.webp',
    imageAlt: 'Gray shake siding and white trim on a home after siding work by iRoofer Contractors in Smyrna, GA',
    summary:
      'We repair and replace siding, and we pay attention to where the wall meets the roof. A torn panel or open corner is often how water gets behind the house.',
    bullets: [
      'Panel, corner, and trim repair',
      'Partial or full siding replacement',
      'Flashing where siding meets the roof and windows',
      'Written scope after we see the house — no online prices'
    ]
  },
  {
    slug: 'exterior-painting',
    title: 'Exterior Painting & Staining',
    metaDesc:
      'Exterior painting and staining in Dallas, GA and west Metro Atlanta. Prep first, then a written finish plan. Call (470) 236-1410.',
    tagline: 'Paint that starts with honest prep.',
    image: '',
    webp: '',
    imageAlt: '',
    summary:
      'We paint and stain the exterior after we check for moisture, failing wood, and leaks at the roof edge. We will not roll over a problem the paint cannot fix.',
    bullets: [
      'Washing, scraping, and priming where the finish has failed',
      'Exterior paint and stain for siding and trim',
      'Color samples on the house in daylight',
      'Written plan after a visit — no published prices'
    ]
  }
];

export function getService(slug) {
  return services.find((s) => s.slug === slug);
}

// Service-area cities for local SEO (Dallas, GA + surrounding Paulding/Cobb/Douglas/
// Cherokee/north Fulton counties).
//
// IMPORTANT: every city listed here must also have its own page at
// src/app/service-areas/<slug>/page.js — EXCEPT Dallas, which consolidates onto the
// homepage / (was /dallas-ga-roofing/ until 2026-11-03; see cityPath). The generic [city] dynamic route
// was removed because it collided with dedicated pages and the static export picked
// the winner unpredictably. Adding a city here without a page (or path override)
// means the service-areas index links to a 404.
export const cities = [
  { slug: 'dallas-ga', name: 'Dallas', state: 'GA', county: 'Paulding County', path: '/', blurb: 'our home base — free roof inspections across Dallas and across the county line.',
    localNote: 'As the town we call home, Dallas homeowners get priority scheduling and the crew chief on every job. From historic downtown to the new subdivisions off Hwy 92, we know the rooflines here.' },
  { slug: 'douglasville', name: 'Douglasville', state: 'GA', county: 'Douglas County', blurb: 'fast storm-response and full replacements for Douglasville homeowners.',
    localNote: 'Douglasville sees its share of spring straight-line winds off the ridge. We document hail and wind damage for your insurance claim and rebuild to manufacturer spec.' },
  { slug: 'hiram', name: 'Hiram', state: 'GA', county: 'Paulding County', blurb: 'roof repair and replacement crews working Hiram neighborhoods weekly.',
    localNote: 'Hiram families trust us for architectural shingle replacements that match the neighborhood and hold up to Georgia summers.' },
  { slug: 'powder-springs', name: 'Powder Springs', state: 'GA', county: 'Cobb County', blurb: 'architectural shingle replacements and storm claims help in Powder Springs.',
    localNote: 'In Powder Springs we handle everything from single-slope ranch reroofs to steep two-story tear-offs, plus ridge-vent and attic ventilation upgrades that help the attic move heat and moisture out.' },
  { slug: 'marietta', name: 'Marietta', state: 'GA', county: 'Cobb County', blurb: 'insurance-backed roof rebuilds and new construction roofing in Marietta.',
    localNote: 'Marietta’s mix of historic homes and new builds means we tailor every scope — from gentle repairs on older roofs to full code-compliant installs on new construction.' },
  { slug: 'acworth', name: 'Acworth', state: 'GA', county: 'Cobb County', blurb: 'leak repair, ventilation upgrades and full tear-offs across Acworth.',
    localNote: 'Acworth lakefront and in-town homes alike call us for fast leak tracing and clean tear-offs — we protect your landscaping and run a daily magnet nail-sweep.' },
  { slug: 'kennesaw', name: 'Kennesaw', state: 'GA', county: 'Cobb County', blurb: 'local, family-owned roofing for Kennesaw homes.',
    localNote: 'Kennesaw homeowners rely on us for honest pricing and a real person on the phone — no call center, no surprise line items.' },
  { slug: 'austell', name: 'Austell', state: 'GA', county: 'Cobb County', blurb: 'emergency tarping and honest estimates for Austell property owners.',
    localNote: 'When a storm hits Austell we put on emergency tarps and meet your adjuster on-site, so your claim is documented before the next rain.' },
  { slug: 'mableton', name: 'Mableton', state: 'GA', county: 'Cobb County', combo: false, servicePages: ['roof-repair', 'roof-replacement', 'storm-damage-roof-repair'], blurb: 'roof repair, replacement, storm claims and gutters across south Cobb’s newest city.',
    localNote: 'Mableton became a city in 2022, and since March 2025 the City of Mableton issues building permits inside city limits. We confirm whether your address goes to the city or to Cobb County and pull the right permit, whether the house is a mid-century ranch off Floyd Road or a newer subdivision near the Silver Comet Trail.' },
  { slug: 'lithia-springs', name: 'Lithia Springs', state: 'GA', county: 'Douglas County', combo: false, servicePages: ['roof-repair', 'roof-replacement', 'storm-damage-roof-repair'], blurb: 'storm inspections, roof repair, replacement and gutters along the I-20 corridor.',
    localNote: 'Lithia Springs is unincorporated Douglas County, so permits run through the county. Around Sweetwater Creek State Park the tree cover means limb strikes in storms and gutters that clog every fall, so every inspection here includes overhanging limbs and drainage.' },
  { slug: 'roswell', name: 'Roswell', state: 'GA', county: 'Fulton County', combo: false, servicePages: ['roof-repair', 'roof-replacement', 'storm-damage-roof-repair'], blurb: 'steep-slope replacements, historic-district repairs and storm claims in Roswell.',
    localNote: 'Roswell mixes 1980s Martin\u2019s Landing and Willeo Road two-story homes with the Canton Street historic district, where architectural review limits what can go on a roof. We spec shingles that pass review and still carry a full manufacturer warranty.' },
  { slug: 'alpharetta', name: 'Alpharetta', state: 'GA', county: 'Fulton County', combo: false, servicePages: ['roof-repair', 'roof-replacement', 'storm-damage-roof-repair'], blurb: 'HOA-compliant roof replacements and leak diagnostics across Alpharetta.',
    localNote: 'Most Alpharetta work comes with an HOA architectural packet and a tight window for dumpster placement. We handle the submittal, stage materials off the street, and keep crews off the neighbors\u2019 lawns.' },
  { slug: 'canton', name: 'Canton', state: 'GA', county: 'Cherokee County', combo: false, servicePages: ['roof-repair', 'roof-replacement', 'storm-damage-roof-repair'], blurb: 'hail-belt inspections and full tear-offs for Canton and north Cherokee homes.',
    localNote: 'North Cherokee catches hail cores that miss Atlanta entirely. We inspect for soft metal dents and bruised mats \u2014 the evidence adjusters actually accept \u2014 before you file.' },
];

/** Canonical URL for a service (consolidated Nov 2026: Dallas pages are canonical for most services). */
const SERVICE_CANONICAL = {
  'roof-repair': '/roof-repair-dallas-ga/',
  'roof-replacement': '/roof-replacement-dallas-ga/',
  'storm-damage-roof-repair': '/storm-damage-roof-repair-dallas-ga/',
  'gutter-repair-replacement': '/gutter-repair-replacement-dallas-ga/',
  'new-construction': '/services/new-construction/',
  siding: '/siding-dallas-ga/',
  'exterior-painting': '/exterior-painting-dallas-ga/',
};
export function servicePath(slug) {
  return SERVICE_CANONICAL[slug] || `/services/${slug}/`;
}
/** Canonical URL for a service in a city. City roof-repair pages folded into the city hub. */
export function serviceCityPath(slug, citySlug) {
  if (citySlug === 'dallas-ga' || citySlug === 'dallas') return servicePath(slug);
  if (slug === 'roof-repair') return `/service-areas/${citySlug}/#roof-repair`;
  return `/${slug}-${citySlug}/`;
}

/** Canonical path for a city card/link. Dallas consolidates to the roofing hub. */
export function cityPath(cityOrSlug) {
  const c = typeof cityOrSlug === 'string' ? getCity(cityOrSlug) : cityOrSlug;
  if (!c) return '/service-areas/';
  return c.path || `/service-areas/${c.slug}/`;
}

export function getCity(slug) {
  return cities.find((c) => c.slug === slug);
}
