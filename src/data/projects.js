/**
 * Case-study data for the portfolio.
 *
 * Every entry follows the same four-part lens employers ask about:
 *   problem — the real friction that existed before the product
 *   built   — what was shipped to remove that friction
 *   impact  — who benefits and what changes for them
 *   value   — how the product creates lasting economic or social value
 *             (donations, sales, bookings, cost savings, accountability, reach)
 *
 * `metrics` is intentionally empty: add only figures you can verify and defend
 * in an interview, e.g. [{ value: '1,200+', label: 'monthly visitors' }].
 * Nothing is rendered when the array is empty.
 */

export const caseStudyLens = [
  { number: '01', label: 'The problem', hint: 'What was broken before' },
  { number: '02', label: 'What I built', hint: 'The product that fixes it' },
  { number: '03', label: 'The impact', hint: 'Who it helps and how' },
  { number: '04', label: 'Value created', hint: 'How it sustains itself' },
]

export const projects = [
  {
    id: 101,
    slug: 'case-hybridagent',
    highlight: 'guaranteed agent commissions on-chain',
    title: 'HybridAgent',
    description: 'On-chain escrow marketplace for property and vehicle sales.',
    tags: ['Solidity', 'Next.js', 'Expo', 'Postgres'],
    github: 'https://github.com/primexk5/Hybrid-agent',
    live: 'https://hybrid-agent-one.vercel.app',
    featured: true,
    problem:
      'In property and vehicle sales, an agent does the work but has no guarantee the owner will pay commission once the deal closes — and buyers have no neutral place to hold funds until terms are met.',
    built:
      'A Web2/Web3 escrow marketplace: a Solidity USDC escrow contract, Next.js web app, Expo mobile app, and Express/Postgres backend. At settlement, funds split atomically into agent commission, platform fee, and owner proceeds; owners get an email-derived wallet they can claim via magic link without knowing anything about crypto.',
    impact:
      'Protects the agent’s earnings, gives buyers arbiter-backed dispute protection, and lets non-crypto owners sell high-value assets with confidence.',
    value:
      'The platform earns a fee on every settled deal while enforcing commission automatically — marketplace economics that fund the infrastructure and protect the people who bring deals in.',
    metrics: [],
  },
  {
    id: 102,
    slug: 'case-worldzpayments',
    highlight: 'verified checkout for merchants',
    title: 'WorldzPayments',
    description: 'Verified NEAR checkout, payment links, and merchant settlement.',
    tags: ['Rust', 'NEAR', 'Next.js', 'Shopify'],
    github: 'https://github.com/primexk5/worldz-payments',
    live: 'https://worldz-payments.vercel.app',
    featured: true,
    problem:
      'When merchants accept wallet payments, a raw transaction hash does not tell them which order was paid, whether the right merchant and fee payouts occurred, or how to reconcile it.',
    built:
      'A NEAR payment platform with wallet-signed checkout, payment links, merchant dashboards, verified on-chain settlement, signed webhook delivery with retries, and Shopify integration — demonstrated with a verified testnet storefront payment.',
    impact:
      'Turns an ambiguous transfer into an auditable order with a receipt, cutting reconciliation work and payment disputes for independent merchants.',
    value:
      'Gives small merchants checkout plumbing they can actually use alongside Shopify, with settlement verification they can trust — a fee-bearing service tied to real commerce rather than speculation.',
    metrics: [],
  },
  {
    id: 103,
    slug: 'case-benue-sema-chain',
    highlight: 'transparent emergency relief funds',
    title: 'Benue SEMA Chain',
    description: 'Blockchain portal for transparent emergency relief funds.',
    tags: ['Solidity', 'Blockchain', 'Web3'],
    github: '#',
    live: 'https://benuesemachain.benuesema.com/',
    featured: true,
    problem:
      'Emergency relief moves through many hands, leaving donors and affected communities with little visibility into whether funds reach their destination.',
    built:
      'A Solidity-based blockchain portal for recording and viewing relief-fund transactions.',
    impact:
      'Makes the movement of public emergency resources verifiable, strengthening accountability and trust with the people SEMA serves.',
    value:
      'Protects the real value of relief funding by making it auditable — the kind of transparency that gives donors and partners confidence to keep contributing.',
    metrics: [],
  },
  {
    id: 104,
    slug: 'case-tripplepay-merchants',
    highlight: 'non-custodial payment rails',
    title: 'TripplePay Merchants',
    description: 'Non-custodial crypto payments on Quai with verifiable webhooks.',
    tags: ['Solidity', 'TypeScript', 'Next.js', 'Quai'],
    github: 'https://github.com/primexk5/TripplePay-Merchants',
    live: 'https://tripplepay-merchant.vercel.app/',
    featured: true,
    problem:
      'Accepting crypto usually forces merchants into custodial accounts, KYC, and third-party settlement — giving up control of their money and adding integration overhead.',
    built:
      'A non-custodial payment stack on Quai: the PayWithQuai contract checks amounts and splits fees while routing funds straight to the merchant wallet, backed by a relayer with signed webhooks and a Next.js merchant portal.',
    impact:
      'Lets merchants accept QUAI, USDT, or WQUAI with funds landing directly in their own wallet and server-verifiable proof of every order.',
    value:
      'A built-in fee split makes the rails self-sustaining: every checkout serves the merchant and compensates the infrastructure without ever holding customer funds.',
    metrics: [],
  },
  {
    id: 105,
    title: 'VidGrab',
    description: 'Android media downloader with a production FastAPI backend.',
    tags: ['React Native', 'Expo', 'FastAPI', 'Redis', 'Celery', 'Docker'],
    github: 'https://github.com/primexk5/vidgrab',
    live: null,
    featured: false,
    problem:
      'People on patchy connections need media saved for offline use, but download tools are fragmented across platforms, unreliable, and often cluttered with ads.',
    built:
      'An Expo/React Native Android app with NativeWind, backed by FastAPI, yt-dlp, ffmpeg, Redis and Celery — with rate limiting, URL allow-listing, Range-capable streaming, one-hour auto-delete, and Docker Compose deployment.',
    impact:
      'Gives users a clean, private way to save public videos and audio for offline playback, with automatic cleanup of stored files.',
    value:
      'Built as a shippable consumer utility with real infrastructure (async workers, rate limits, release-tested Android builds) — ready for a subscription or ad-supported model.',
    metrics: [],
  },
  {
    id: 106,
    title: "Jostin's Helping Hand",
    description: 'Non-profit site for donations, volunteering, and community outreach.',
    tags: ['React', 'Non-Profit'],
    github: '#',
    live: 'https://www.jostinshelpinghand.org/',
    featured: false,
    problem:
      'Non-profits lose potential supporters when the mission is unclear and giving time or money takes too many steps.',
    built:
      'A clear, mobile-friendly site that puts the mission, donation path, volunteering options, and outreach work in one place.',
    impact:
      'Makes it straightforward for supporters to contribute and for the organization to coordinate community help.',
    value:
      'Serves as the front door for donations and volunteer sign-ups — the steady flow of funds and manpower that keeps the outreach operating.',
    metrics: [],
  },
  {
    id: 107,
    title: 'Benue Blockchain Fest',
    description: 'Conference site with speakers, schedule, and registration.',
    tags: ['React', 'Tailwind', 'Web3'],
    github: '#',
    live: 'https://www.benueblockchainfest.com/',
    featured: false,
    problem:
      'Regional tech events struggle to give speakers, schedules, and registration a clear home, especially for people travelling in or attending their first conference.',
    built:
      'A conference site with a speaker lineup, schedule, and registration flow that works cleanly on any screen.',
    impact:
      'Lowers the friction for people in the region to show up, learn, and meet others building in Web3.',
    value:
      'Drives registrations and gives sponsors and partners a credible platform — supporting events that can grow and fund themselves rather than relying on ad-hoc organizing.',
    metrics: [],
  },
  {
    id: 108,
    title: 'Zeteo Seven',
    description: 'Starknet dApp with Cairo ZK proofs via Garaga.',
    tags: ['Next.js', 'Cairo', 'Starknet'],
    github: '#',
    live: 'https://zeteo-seven.vercel.app/',
    featured: false,
    problem:
      'On-chain activity is public by default, so users who need confidentiality have few practical ways to interact privately while still proving validity.',
    built:
      'A Starknet dApp using Cairo zero-knowledge proofs via Garaga for privacy-focused on-chain interactions.',
    impact:
      'Demonstrates usable privacy tooling on Starknet for users and builders who need confidentiality without giving up verifiability.',
    value:
      'Explores a model where privacy itself is the product users and protocols will pay for — while building reusable ZK engineering capability.',
    metrics: [],
  },
  {
    id: 109,
    title: 'Elysian Beddings',
    description: 'Premium bedding storefront with catalog and checkout.',
    tags: ['Next.js', 'E-Commerce'],
    github: '#',
    live: 'https://elysian-beddings.vercel.app/',
    featured: false,
    problem:
      'A product brand needs an online shop that presents its range well and carries a customer from browsing to checkout without friction.',
    built:
      'A Next.js storefront with a product catalog and a straightforward checkout experience.',
    impact:
      'Lets customers compare products and order conveniently from anywhere, instead of depending on in-person visits.',
    value:
      'Adds a direct, always-open sales channel that converts product interest into revenue.',
    metrics: [],
  },
  {
    id: 110,
    title: 'Seven Hills Apartment',
    description: 'Apartment listing and booking experience with room showcases.',
    tags: ['React', 'Real Estate'],
    github: '#',
    live: 'https://seven-hills-apartment.vercel.app/',
    featured: false,
    problem:
      'Prospective tenants often have to call or visit before they can see what rooms exist or whether a place suits them.',
    built:
      'An apartment listing and booking experience that showcases rooms and the reservation path online.',
    impact:
      'Saves tenants time and helps them make an informed decision before committing to a viewing or payment.',
    value:
      'Turns browsing into bookings and enquiries, keeping vacancies filled with less manual showing and back-and-forth.',
    metrics: [],
  },
  {
    id: 111,
    title: 'Fralia Conference Hall',
    description: 'Venue booking and information platform under Benue SEMA.',
    tags: ['React', 'Events'],
    github: '#',
    live: 'https://fraliaconferencehall.benuesema.com/',
    featured: false,
    problem:
      'Venue enquiries handled through calls and messages leave organizers guessing about availability and create repetitive admin work.',
    built:
      'A venue information and booking platform for the conference hall.',
    impact:
      'Gives event organizers a clearer, self-service way to evaluate the space and request a booking.',
    value:
      'Helps fill booking dates and generate facility revenue with less administrative back-and-forth.',
    metrics: [],
  },
  {
    id: 112,
    title: 'IO Fellowship',
    description: 'Community platform for the IO Fellowship program.',
    tags: ['React', 'Community'],
    github: '#',
    live: 'https://io-fellowship.vercel.app/',
    featured: false,
    problem:
      'Cohort programs spread across chats struggle to keep members connected and progress visible once live sessions end.',
    built:
      'A community platform for connecting fellows and tracking program progress in one place.',
    impact:
      'Helps fellows stay engaged and accountable while giving the cohort a shared sense of momentum.',
    value:
      'Cuts the manual coordination load on organizers, allowing the same team to support more fellows and more cohorts without burning out.',
    metrics: [],
  },
  {
    id: 113,
    title: 'MSGOBA 2k13',
    description: 'Alumni association platform for events, networking, and directory.',
    tags: ['React', 'Community'],
    github: '#',
    live: 'https://www.msgoba2k13.xyz/',
    featured: false,
    problem:
      'Alumni groups coordinating through scattered chats lose track of events and members, so directories and invitations go stale.',
    built:
      'An alumni platform bringing event management, networking, and a member directory together.',
    impact:
      'Helps alumni find one another and stay connected to the association over time.',
    value:
      'Makes events, membership coordination, and sponsorship outreach easier to run, so the association can sustain itself as it grows.',
    metrics: [],
  },
  {
    id: 201,
    title: 'Wahala Alert',
    description: 'Community alert and information platform.',
    tags: ['Web App', 'Community'],
    github: '#',
    live: 'https://wahala-alert.vercel.app/',
    featured: false,
    problem:
      'Local incidents and urgent community updates spread through scattered chats and word of mouth, so residents often hear late or miss information that affects them.',
    built:
      'A responsive web platform that gives community alerts one shared online home people can check from their phones.',
    impact:
      'Helps residents stay informed without relying on who happens to forward a message, shortening the gap between an event and neighbours knowing about it.',
    value:
      'A lightweight civic communication tool that community groups or local partners can keep running as an ongoing public service rather than a one-off campaign.',
    metrics: [],
  },
  {
    id: 202,
    title: 'City Law Firm Consultants',
    description: 'Professional website for City Law Firm Consultants.',
    tags: ['Legal', 'Corporate'],
    github: '#',
    live: 'https://www.citylawfirmconsultants.com/',
    featured: false,
    problem:
      'Clients looking for legal representation often struggle to find clear, trustworthy information online or an easy way to start an enquiry.',
    built:
      'A professional website presenting the firm and its practice, with a direct path to get in touch.',
    impact:
      'Helps prospective clients assess the firm and make first contact with confidence before the first conversation.',
    value:
      'Works as an always-on intake channel for client enquiries — a business-development asset that supports the firm’s revenue rather than a static brochure.',
    metrics: [],
  },
]

export const highlightedProjects = projects.filter((p) => p.featured)
