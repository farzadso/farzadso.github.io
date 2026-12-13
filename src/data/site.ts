export const site = {
  name: 'Farzad Soltani',
  role: 'Lead Software Engineer',
  location: 'Toronto, Canada',
  email: 'farzad.au@gmail.com',
  github: 'https://github.com/farzadso',
  linkedin: 'https://www.linkedin.com/in/farzad-soltani/',
  description:
    'Lead software engineer in Toronto. I build products end to end, from SwiftUI on the device to the infrastructure underneath.',
} as const;

export type Project = {
  name: string;
  tagline: string;
  year: string;
  stack: string[];
  body: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: 'azoth-oled',
    tagline: 'Custom animations on a keyboard whose own app will not let you upload them',
    year: '2026',
    stack: ['Python', 'Reverse engineering'],
    body: [
      'Armoury Crate Gear for Mac ships the whole custom-animation backend for the ROG Azoth Extreme, then hides the upload panel on every Mac. The capability is there, the button is not.',
      'This talks to the app’s own local server directly, so the app’s code does the cropping, the conversion and the write to the keyboard. Standard library only, no dependencies.',
    ],
    links: [{ label: 'Source', href: 'https://github.com/farzadso/azoth-oled-macos' }],
  },
  {
    name: 'DualSense Battery',
    tagline: 'Controller battery in the menu bar, and an honest README',
    year: '2026',
    stack: ['Swift', 'AppKit', 'GameController'],
    body: [
      'A menu-bar app that reports controller battery level, with per-controller selection, charging state and configurable polling. Native frameworks, no third-party dependencies.',
      'The README says plainly which controller was tested on real hardware and which paths are covered by simulated tests, and ships checksums with every release. That part was deliberate.',
    ],
    links: [
      { label: 'Source', href: 'https://github.com/farzadso/dualsense-battery' },
      { label: 'Download', href: 'https://github.com/farzadso/dualsense-battery/releases/latest' },
    ],
  },
  {
    name: 'DoseBar',
    tagline: 'A menu-bar app that will not let you forget your medication',
    year: '2026',
    stack: ['Swift', 'macOS', 'UserNotifications'],
    body: [
      'Lives in the menu bar with no Dock icon, holds your daily medication schedule, and escalates: a gentle reminder at the scheduled time, a louder one an hour later, then every fifteen minutes until you mark the dose taken.',
      'The interesting constraint was restraint. A reminder that is easy to dismiss does not work, and one that is impossible to dismiss gets quit on day two.',
    ],
    links: [{ label: 'Mac App Store', href: 'https://apps.apple.com/app/id6759811824?mt=12' }],
  },
  {
    name: 'SnoreGuard',
    tagline: 'A watch app that buzzes your wrist when you snore',
    year: '2026',
    stack: ['watchOS', 'Sound Analysis', 'Core Haptics'],
    body: [
      'Runs standalone on the watch. It scores short audio windows with Apple’s built-in sound classifier, waits for several separate snores before it believes you, then plays an escalating haptic. Audio never leaves the watch and is never written to disk.',
      'Most of the work was platform archaeology. watchOS suspends apps on wrist down and mutes haptics while the microphone is live. An earlier version held the app open with a workout session, which made the watch treat the whole night as exercise.',
    ],
    links: [],
  },
];

export type Role = {
  title: string;
  company?: string;
  period: string;
  place?: string;
  points: string[];
};

export const experience: Role[] = [
  {
    title: 'Founding Lead Engineer',
    company: 'Supademo',
    period: 'Oct 2023 to now',
    place: 'Toronto',
    points: [
      '**Built the product from the ground up** and still own it end to end. I lead all of the engineering: frontend, backend, infrastructure and AI.',
      'Built **Agentic demos**, where a browser agent signs in to a customer\'s own app, clicks through the flow live and comes back with a finished demo, captioned, voiced and translated.',
      'Designed and shipped a **production AI agent** that answers customer questions and walks prospects through interactive demos over chat and voice, with retrieval across recorded demos, documents, videos and crawled sites.',
      'Built the **eval harness** behind it, with replayed golden conversations and daily drift monitoring.',
      'Built an **MCP server** so assistants like Claude can create and record demos directly.',
      'Built the **macOS app** in Swift and the **Windows app** on WinUI 3 and the Windows App SDK.',
      'Run and maintain **the infrastructure the whole product sits on**, from deploys through to monitoring.',
      'Rebuilt the analytics module on self-hosted TigerDB, taking query times from **over 30 seconds to 7ms**.',
      'Led **SOC 2 Type II** from start to finish.',
    ],
  },
  {
    title: 'Lead Software Engineer',
    company: 'Bitex',
    period: 'Apr 2022 to Sep 2023',
    points: [
      'Built a **routing system** that found the cheapest way to buy or sell a coin pair.',
      'Built out the backend as **distributed services on a monorepo**, with queues, REST and gRPC between them.',
      'Rebuilt **authorization on Cerbos**, moving access control onto attribute-based policies.',
      'Designed and ran **CI/CD as GitOps** on Docker, Kubernetes and Argo CD.',
      'Planned and carried out a **full rewrite** of the component library and pages, and tuned server-side caching for Lighthouse scores.',
      'Hired, onboarded and **mentored the engineering team**.',
    ],
  },
  {
    title: 'Full Stack Team Lead',
    company: 'Alibaba Travels',
    period: 'Jan 2018 to Mar 2022',
    points: [
      'Led a team of **over 30 engineers** across frontend, backend and QA, after two years leading the frontend team.',
      'Reviewed **more than 7,000 merge requests** in two years, and ran peer review, pair and mob programming as a standing practice.',
      'Converted a manual QA team into a **fully automated one** on Cypress and Appium, so tests ran on every change.',
      'Maintained CI/CD for **more than 30 projects**, and built a React Native app for hotel reservations from scratch.',
      'Ran **over 300 interviews**, hiring from senior engineer through to CTO, and held Vue.js meetups for around 100 people.',
    ],
  },
  {
    title: 'Senior Frontend Developer',
    company: 'Zoraq',
    period: 'Jul 2017 to Jan 2018',
    points: [
      'Built pages and reusable components in React and Next.js, with **custom server-side rendering** and caching.',
      '**Acquired by Alibaba Travels**, where I carried on maintaining the product.',
    ],
  },
  {
    title: 'Full Stack Developer',
    company: 'Jahan Fardaye Rayaneh',
    period: 'Sep 2014 to Jul 2017',
    points: [
      'Built software for **car manufacturers and insurance companies** on Oracle, in PL/SQL and Java with a jQuery and React frontend.',
      'Designed **zero-downtime upgrade flows** for the infrastructure and the database, and implemented row and column level security.',
      'Published the **Oracle APEX plugins** and the writing archived on this site.',
    ],
  },
];

export type Tool = { label: string; slug?: string };

export const stack: Tool[] = [
  { label: 'TypeScript', slug: 'typescript' },
  { label: 'React', slug: 'react' },
  { label: 'Next.js', slug: 'nextdotjs' },
  { label: 'Vue', slug: 'vuedotjs' },
  { label: 'Nuxt', slug: 'nuxt' },
  { label: 'Node.js', slug: 'nodedotjs' },
  { label: 'Python', slug: 'python' },
  { label: 'Swift', slug: 'swift' },
  { label: 'SwiftUI', slug: 'swift' },
  { label: 'C# and WinUI 3', slug: 'dotnet' },
  { label: 'PostgreSQL', slug: 'postgresql' },
  { label: 'MongoDB', slug: 'mongodb' },
  { label: 'Redis', slug: 'redis' },
  { label: 'Kafka', slug: 'apachekafka' },
  { label: 'Docker', slug: 'docker' },
  { label: 'Kubernetes', slug: 'kubernetes' },
  { label: 'Terraform', slug: 'terraform' },
  { label: 'AWS' },
  { label: 'GCP', slug: 'googlecloud' },
  { label: 'Cloudflare', slug: 'cloudflare' },
  { label: 'MCP and evals', slug: 'modelcontextprotocol' },
];
