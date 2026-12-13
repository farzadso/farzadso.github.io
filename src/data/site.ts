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
    name: 'SnoreGuard',
    tagline: 'A watch app that buzzes your wrist when you snore',
    year: '2026',
    stack: ['watchOS', 'Sound Analysis', 'Core Haptics'],
    body: [
      'Runs standalone on the watch. It scores short audio windows with Apple’s built-in sound classifier, waits for several separate snores before it believes you, then plays an escalating haptic. Audio never leaves the watch and is never written to disk.',
      'Most of the work was platform archaeology. watchOS suspends apps on wrist down, and it mutes haptics while the microphone is live. An earlier version held the app open with a workout session, which made the watch treat the whole night as exercise.',
    ],
    links: [],
  },
];
