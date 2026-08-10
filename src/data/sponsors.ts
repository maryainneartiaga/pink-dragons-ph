export type PartnerSponsor = {
  name: string
  logo?: string
}

export const partnerSponsors: PartnerSponsor[] = [
  {
    name: 'Filipino Dragons Singapore',
    logo: '/images/sponsors/filipino-dragons-singapore.png',
  },
  {
    name: 'Gaelic Dragons',
    logo: '/images/sponsors/gaelic-dragons.png',
  },
  {
    name: 'Pink Paddlers Singapore',
    logo: '/images/sponsors/pink-paddlers-singapore.png',
  },
  {
    name: 'Universidad de Zamboanga',
    logo: '/images/sponsors/universidad-de-zamboanga.png',
  },
  {
    name: 'CGY Oro Dragons',
    logo: '/images/sponsors/cgy-oro-dragons.png',
  },
  {
    name: 'Bugsay Mindanao — Thousand Paddles',
    logo: '/images/sponsors/thousand-paddles.png',
  },
]

export const donorSponsors = [
  'Lucrecia McIntyre',
  'Lilibeth Dela Peña Beck',
  'Brenda Portugaliza',
  'Rona Noguera',
  'Cheryl Bolo',
  'Sarah Cañizar',
  'January Builders',
  'Jachin Jace Jose Reyes',
  'ARQ Builders',
  'Pink Dragons PH Incorporators',
  'Cebu City Bantay Dagat',
] as const
