import { readJson, writeJson } from './db'

export interface Founder {
  name: string
  role: string
  bio: string
}

export interface Metric {
  label: string
  value: string
}

export interface Startup {
  id: string
  name: string
  logo: string
  accent: string
  tagline: string
  sector: string
  stage: string
  location: string
  founded: number
  team: number
  website: string
  description: string
  raising: number
  raised: number
  minTicket: number
  valuation: number
  instrument: string
  closingDate: string
  founder: Founder
  highlights: string[]
  metrics: Metric[]
  useOfFunds: { label: string; pct: number }[]
  realWorld: boolean
}

// NOTE: the JSON keys (raising/raised/minTicket/valuation/instrument…) are
// reused as the "buy shares" model: raising = round/allocation size, raised =
// already filled, minTicket = minimum order, instrument = the security type.
const SEED: Startup[] = [
  {
    id: 'spacex',
    name: 'SpaceX',
    logo: 'X',
    accent: '#0b0b0f',
    tagline: 'Reusable rockets, Starship, and the road to Mars.',
    sector: 'Aerospace / Launch',
    stage: 'Pre-IPO',
    location: 'Hawthorne, USA',
    founded: 2002,
    team: 13000,
    website: 'spacex.com',
    description:
      'Space Exploration Technologies designs, builds and flies the world’s most active rocket fleet (Falcon 9, Falcon Heavy, Starship) and operates Starlink, the largest satellite internet constellation. The flagship pre-IPO holding on OrbitX.',
    raising: 1_500_000_000,
    raised: 1_120_000_000,
    minTicket: 500,
    valuation: 350_000_000_000,
    instrument: 'Secondary — common stock (SPV)',
    closingDate: '2026-09-30',
    founder: {
      name: 'Elon Musk',
      role: 'Founder, CEO & CTO',
      bio: 'Founded SpaceX in 2002 to make life multiplanetary. Also leads Tesla, xAI and Neuralink.'
    },
    highlights: [
      'Most launches of any operator on Earth',
      'Starlink past 6M+ subscribers and cash-flow positive',
      'Starship — fully reusable super-heavy launch vehicle',
      'Sole US crew transport to the ISS'
    ],
    metrics: [
      { label: 'Est. valuation', value: '$350B' },
      { label: '2025 launches', value: '140+' },
      { label: 'Starlink subs', value: '6M+' }
    ],
    useOfFunds: [
      { label: 'Starship program', pct: 55 },
      { label: 'Starlink expansion', pct: 30 },
      { label: 'Manufacturing', pct: 15 }
    ],
    realWorld: true
  },
  {
    id: 'starlink',
    name: 'Starlink',
    logo: 'S',
    accent: '#1488cc',
    tagline: 'High-speed satellite internet, anywhere on the planet.',
    sector: 'Satellite Internet',
    stage: 'Pre-IPO',
    location: 'Redmond, USA',
    founded: 2015,
    team: 3000,
    website: 'starlink.com',
    description:
      'Starlink is SpaceX’s satellite broadband network, delivering low-latency internet to homes, ships, planes and militaries worldwide. Widely expected to be spun out in its own IPO.',
    raising: 600_000_000,
    raised: 410_000_000,
    minTicket: 500,
    valuation: 137_000_000_000,
    instrument: 'Secondary — pre-spinout interest',
    closingDate: '2026-10-15',
    founder: {
      name: 'Elon Musk',
      role: 'Founder (via SpaceX)',
      bio: 'Starlink is operated by SpaceX; an independent listing is widely anticipated.'
    },
    highlights: [
      '6M+ subscribers across 100+ countries',
      'Direct-to-cell service launching with carriers',
      'Largest satellite constellation ever flown',
      'Cash-flow positive as of 2024'
    ],
    metrics: [
      { label: 'Est. valuation', value: '$137B' },
      { label: 'Satellites', value: '7,000+' },
      { label: 'Countries', value: '100+' }
    ],
    useOfFunds: [
      { label: 'Constellation build-out', pct: 50 },
      { label: 'Direct-to-cell', pct: 30 },
      { label: 'Ground network', pct: 20 }
    ],
    realWorld: true
  },
  {
    id: 'xai',
    name: 'xAI',
    logo: 'x',
    accent: '#111418',
    tagline: 'Building Grok and frontier AI to understand the universe.',
    sector: 'Artificial Intelligence',
    stage: 'Late-stage',
    location: 'Bay Area, USA',
    founded: 2023,
    team: 1200,
    website: 'x.ai',
    description:
      'xAI develops the Grok family of models and operates the Colossus supercluster. Closely tied to the broader Musk ecosystem and X.',
    raising: 800_000_000,
    raised: 520_000_000,
    minTicket: 1_000,
    valuation: 50_000_000_000,
    instrument: 'Secondary — common stock (SPV)',
    closingDate: '2026-08-20',
    founder: {
      name: 'Elon Musk',
      role: 'Founder & CEO',
      bio: 'Launched xAI in 2023 to build maximally truth-seeking AI; integrates with X and Tesla.'
    },
    highlights: [
      'Colossus — one of the largest GPU superclusters',
      'Grok shipped across the X platform',
      'Rapid model release cadence',
      'Deep talent pool from DeepMind/OpenAI'
    ],
    metrics: [
      { label: 'Est. valuation', value: '$50B' },
      { label: 'GPUs (Colossus)', value: '100k+' },
      { label: 'Founded', value: '2023' }
    ],
    useOfFunds: [
      { label: 'Compute', pct: 70 },
      { label: 'Research talent', pct: 20 },
      { label: 'Infrastructure', pct: 10 }
    ],
    realWorld: true
  },
  {
    id: 'anduril',
    name: 'Anduril',
    logo: 'A',
    accent: '#1f2937',
    tagline: 'Autonomous defense systems for the modern battlefield.',
    sector: 'Defense Tech',
    stage: 'Late-stage',
    location: 'Costa Mesa, USA',
    founded: 2017,
    team: 4500,
    website: 'anduril.com',
    description:
      'Anduril builds AI-driven defense hardware and its Lattice OS — drones, counter-UAS, autonomous systems — selling to the US and allied militaries.',
    raising: 400_000_000,
    raised: 250_000_000,
    minTicket: 1_000,
    valuation: 30_000_000_000,
    instrument: 'Secondary — common stock (SPV)',
    closingDate: '2026-09-10',
    founder: {
      name: 'Palmer Luckey',
      role: 'Founder',
      bio: 'Founder of Oculus VR; started Anduril in 2017 to rebuild the defense industrial base with software.'
    },
    highlights: [
      'Major US DoD and allied contracts',
      'Lattice autonomy platform',
      'Acquired/scaled solid rocket motor capacity',
      'Profitable revenue growth'
    ],
    metrics: [
      { label: 'Est. valuation', value: '$30B' },
      { label: 'Founded', value: '2017' },
      { label: 'Headcount', value: '4,500+' }
    ],
    useOfFunds: [
      { label: 'Manufacturing scale', pct: 50 },
      { label: 'Autonomy R&D', pct: 35 },
      { label: 'New programs', pct: 15 }
    ],
    realWorld: true
  },
  {
    id: 'neuralink',
    name: 'Neuralink',
    logo: 'N',
    accent: '#101010',
    tagline: 'Brain–computer interfaces to restore autonomy.',
    sector: 'Neurotech',
    stage: 'Growth',
    location: 'Fremont, USA',
    founded: 2016,
    team: 600,
    website: 'neuralink.com',
    description:
      'Neuralink develops implantable brain–computer interfaces, beginning with restoring digital and physical autonomy to people with paralysis.',
    raising: 200_000_000,
    raised: 96_000_000,
    minTicket: 1_000,
    valuation: 9_000_000_000,
    instrument: 'Secondary — common stock (SPV)',
    closingDate: '2026-08-05',
    founder: {
      name: 'Elon Musk',
      role: 'Co-founder',
      bio: 'Co-founded Neuralink in 2016; the company has begun human implant trials.'
    },
    highlights: [
      'Multiple human participants implanted',
      'FDA breakthrough device pathway',
      'Robotic surgical implantation',
      'Telepathy + Blindsight programs'
    ],
    metrics: [
      { label: 'Est. valuation', value: '$9B' },
      { label: 'Founded', value: '2016' },
      { label: 'Human trials', value: 'Ongoing' }
    ],
    useOfFunds: [
      { label: 'Clinical trials', pct: 45 },
      { label: 'Device R&D', pct: 35 },
      { label: 'Regulatory', pct: 20 }
    ],
    realWorld: true
  },
  {
    id: 'relativity',
    name: 'Relativity Space',
    logo: 'R',
    accent: '#d63031',
    tagline: '3D-printed rockets, built faster and cheaper.',
    sector: 'Aerospace / Launch',
    stage: 'Series F',
    location: 'Long Beach, USA',
    founded: 2015,
    team: 1000,
    website: 'relativityspace.com',
    description:
      'Relativity Space 3D-prints launch vehicles, dramatically reducing part count and build time. Developing the fully reusable Terran R medium-lift rocket.',
    raising: 150_000_000,
    raised: 58_000_000,
    minTicket: 1_000,
    valuation: 4_500_000_000,
    instrument: 'Secondary — preferred (SPV)',
    closingDate: '2026-07-25',
    founder: {
      name: 'Tim Ellis',
      role: 'Co-founder',
      bio: 'Ex-Blue Origin engineer; co-founded Relativity in 2015 to print rockets end-to-end.'
    },
    highlights: [
      'Terran R reusable rocket in development',
      'Largest metal 3D printers in the world',
      'Multi-billion-dollar launch backlog',
      'Backed by top aerospace investors'
    ],
    metrics: [
      { label: 'Est. valuation', value: '$4.5B' },
      { label: 'Backlog', value: '$3B+' },
      { label: 'Founded', value: '2015' }
    ],
    useOfFunds: [
      { label: 'Terran R', pct: 60 },
      { label: 'Factory build-out', pct: 25 },
      { label: 'Test + launch', pct: 15 }
    ],
    realWorld: true
  },
  {
    id: 'axiom',
    name: 'Axiom Space',
    logo: 'A',
    accent: '#0a3d62',
    tagline: 'Building the world’s first commercial space station.',
    sector: 'Space Infrastructure',
    stage: 'Series D',
    location: 'Houston, USA',
    founded: 2016,
    team: 900,
    website: 'axiomspace.com',
    description:
      'Axiom flies private astronaut missions to the ISS and is building Axiom Station, a commercial successor to the ISS, plus next-generation spacesuits for NASA.',
    raising: 180_000_000,
    raised: 71_000_000,
    minTicket: 1_000,
    valuation: 2_800_000_000,
    instrument: 'Secondary — preferred (SPV)',
    closingDate: '2026-08-28',
    founder: {
      name: 'Kam Ghaffarian',
      role: 'Co-founder & Executive Chairman',
      bio: 'Serial space entrepreneur; co-founded Axiom in 2016 to commercialize low-Earth orbit.'
    },
    highlights: [
      'Multiple private astronaut missions flown',
      'NASA contract for the next-gen spacesuit',
      'Axiom Station modules in build',
      'Sovereign astronaut programs as customers'
    ],
    metrics: [
      { label: 'Est. valuation', value: '$2.8B' },
      { label: 'Private missions', value: '4' },
      { label: 'Founded', value: '2016' }
    ],
    useOfFunds: [
      { label: 'Station modules', pct: 55 },
      { label: 'Spacesuit program', pct: 25 },
      { label: 'Mission ops', pct: 20 }
    ],
    realWorld: true
  },
  {
    id: 'blueorigin',
    name: 'Blue Origin',
    logo: 'B',
    accent: '#1e3a5f',
    tagline: 'Heavy-lift launch and a future of millions living in space.',
    sector: 'Aerospace / Launch',
    stage: 'Pre-IPO',
    location: 'Kent, USA',
    founded: 2000,
    team: 11000,
    website: 'blueorigin.com',
    description:
      'Founded by Jeff Bezos, Blue Origin flies the New Shepard suborbital vehicle and the New Glenn orbital rocket, and is building the Blue Moon lunar lander for NASA.',
    raising: 300_000_000,
    raised: 132_000_000,
    minTicket: 1_000,
    valuation: 35_000_000_000,
    instrument: 'Secondary — common stock (SPV)',
    closingDate: '2026-10-05',
    founder: {
      name: 'Jeff Bezos',
      role: 'Founder',
      bio: 'Founded Blue Origin in 2000; the company is privately held and funded largely by Bezos.'
    },
    highlights: [
      'New Glenn orbital rocket flying',
      'Blue Moon lunar lander for NASA Artemis',
      'BE-4 engines power New Glenn and Vulcan',
      'Crewed New Shepard tourism flights'
    ],
    metrics: [
      { label: 'Est. valuation', value: '$35B' },
      { label: 'Founded', value: '2000' },
      { label: 'Headcount', value: '11,000+' }
    ],
    useOfFunds: [
      { label: 'New Glenn cadence', pct: 50 },
      { label: 'Blue Moon lander', pct: 30 },
      { label: 'Engine production', pct: 20 }
    ],
    realWorld: true
  }
]

export async function getStartups(): Promise<Startup[]> {
  const existing = await readJson<Startup[] | null>('startups.json', null as any)
  if (existing && Array.isArray(existing) && existing.length > 0) return existing
  await writeJson('startups.json', SEED)
  return SEED
}

export async function getStartupById(id: string): Promise<Startup | null> {
  const all = await getStartups()
  return all.find((s) => s.id === id) ?? null
}
