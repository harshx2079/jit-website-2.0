/**
 * Icon names that editors can pick in the CMS. Each maps to a lucide-react icon
 * in components/Icon.tsx, so adding one here and there is all it takes.
 */
export const iconOptions = [
  { label: 'Trophy', value: 'trophy' },
  { label: 'Award / Medal', value: 'award' },
  { label: 'Flask (Research)', value: 'flask' },
  { label: 'Microscope', value: 'microscope' },
  { label: 'Shield (Quality)', value: 'shield' },
  { label: 'Headset (Support)', value: 'headset' },
  { label: 'Book', value: 'book' },
  { label: 'Coins (Finance)', value: 'coins' },
  { label: 'Graduation cap', value: 'graduation' },
  { label: 'School building', value: 'school' },
  { label: 'Building', value: 'building' },
  { label: 'Network (Doctoral)', value: 'network' },
  { label: 'Users (Clubs)', value: 'users' },
  { label: 'Calendar (Events)', value: 'calendar' },
  { label: 'Rocket (Startups)', value: 'rocket' },
  { label: 'Lightbulb (Innovation)', value: 'lightbulb' },
  { label: 'Heart in hand (NSS)', value: 'heart' },
  { label: 'Flag (NCC)', value: 'flag' },
  { label: 'Briefcase (Placements)', value: 'briefcase' },
  { label: 'Chart (Growth)', value: 'chart' },
  { label: 'Layers (Learning)', value: 'layers' },
  { label: 'Star (Values)', value: 'star' },
  { label: 'CPU (Technology)', value: 'cpu' },
  { label: 'Globe', value: 'globe' },
  { label: 'Document', value: 'document' },
  { label: 'Download', value: 'download' },
  { label: 'Music (Cultural)', value: 'music' },
  { label: 'Dumbbell (Sports)', value: 'sports' },
  { label: 'Sparkles', value: 'sparkles' },
  { label: 'Grid', value: 'grid' },
] as const

export type IconName = (typeof iconOptions)[number]['value']
