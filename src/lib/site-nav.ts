export type NavLink = { label: string; href: string; description?: string };

export const PROGRAMS_MENU: NavLink[] = [
  {
    label: 'Junior Skill Hut',
    href: '/programs/junior-skill-hut',
    description: 'Introducing students to Trade skills, Business skills and Design skills',
  },
  {
    label: 'The Magnet School',
    href: '/programs/the-magnet-school',
    description: 'Industry & Marketplace preparatory school for young professionals',
  },
  {
    label: 'Cash On Campus',
    href: '/programs/cash-on-campus',
    description: 'For student Entrepreneurs across campuses',
  },
  { label: 'Simulation Training Games for students', href: '/simulations' },
];

// Add the real event links before publishing. Do not ship empty hrefs.
export const EVENTS_MENU: NavLink[] = [
  { label: 'The Prefect Conference', href: '' },
  { label: 'BTSW Annual Competition', href: '' },
  { label: 'African Student Convention', href: '' },
];

// Tools is removed. Replace the menu array in your nav component with this.
export const MAIN_NAV = [
  { label: 'Home', href: '/' },
  { label: 'Programs', menu: PROGRAMS_MENU },
  { label: 'For Schools', href: '/bring-your-school' },
  { label: 'Simulations & Games', href: '/simulations' },
  { label: 'Events', menu: EVENTS_MENU },
] as const;