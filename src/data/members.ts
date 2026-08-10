export type Member = {
  id: string
  name: string
  role: string
  image: string
  /** Breast cancer survivor */
  survivor?: boolean
}

const incorporatorIds = [
  'sharon-rodriguez',
  'sarah-canizar',
  'ma-liberty-ranoa',
  'maria-augusta-amaquin',
  'gerrica-gonzalez',
  'christian-ian-sy',
  'isabel-egdamin',
  'lucrecia-valiente',
  'mary-ann-bojos',
  'nora-rosete',
] as const

const allMembers: Member[] = [
  {
    id: 'christian-ian-sy',
    name: 'Christian Ian Sy',
    role: 'Head Coach',
    image: '/images/members/christian-ian-sy.png',
  },
  {
    id: 'ma-liberty-ranoa',
    name: 'Ma. Liberty Rañoa',
    role: 'Team Captain · Paddler',
    image: '/images/members/ma-liberty-ranoa.png',
    survivor: true,
  },
  {
    id: 'lirio-ludette-abellanosa',
    name: 'Lirio Ludette Abellanosa',
    role: 'Paddler',
    image: '/images/members/lirio-ludette-abellanosa.png',
  },
  {
    id: 'rowena-ajero',
    name: 'Rowena Ajero',
    role: 'Paddler',
    image: '/images/members/rowena-ajero.png',
  },
  {
    id: 'sarah-mae-albura',
    name: 'Sarah Mae Albura',
    role: 'Paddler',
    image: '/images/members/sarah-mae-albura.png',
  },
  {
    id: 'angelu-jane-amaquin',
    name: 'Angelu Jane Amaquin',
    role: 'Paddler',
    image: '/images/members/angelu-jane-amaquin.png',
  },
  {
    id: 'maria-augusta-amaquin',
    name: 'Maria Augusta Amaquin',
    role: 'Paddler',
    image: '/images/members/maria-augusta-amaquin.png',
    survivor: true,
  },
  {
    id: 'eva-arquisolas',
    name: 'Eva Arquisolas',
    role: 'Paddler',
    image: '/images/members/eva-arquisolas.png',
  },
  {
    id: 'mary-ainne-artiaga',
    name: 'Mary Ainne Artiaga',
    role: 'Paddler',
    image: '/images/members/mary-ainne-artiaga.png',
  },
  {
    id: 'joan-isabelle-balbin',
    name: 'Joan Isabelle Balbin',
    role: 'Paddler',
    image: '/images/members/joan-isabelle-balbin.png',
  },
  {
    id: 'april-busi',
    name: 'April Busi',
    role: 'Paddler',
    image: '/images/members/april-busi.png',
    survivor: true,
  },
  {
    id: 'von-busi',
    name: 'Von Antone Busi',
    role: 'Paddler',
    image: '/images/members/von-busi.png',
  },
  {
    id: 'adelaida-campos',
    name: 'Adelaida Campos',
    role: 'Paddler',
    image: '/images/members/adelaida-campos.png',
  },
  {
    id: 'sarah-canizar',
    name: 'Sarah Cañizar',
    role: 'Paddler',
    image: '/images/members/sarah-canizar.png',
    survivor: true,
  },
  {
    id: 'isabel-egdamin',
    name: 'Isabel Egdamin',
    role: 'Paddler',
    image: '/images/members/isabel-egdamin.png',
    survivor: true,
  },
  {
    id: 'jojemar-elarcosa',
    name: 'Jojemar Elarcosa',
    role: 'Paddler',
    image: '/images/members/jojemar-elarcosa.png',
    survivor: true,
  },
  {
    id: 'gerrica-gonzalez',
    name: 'Gerrica Gonzalez',
    role: 'Paddler',
    image: '/images/members/gerrica-gonzalez.png',
    survivor: true,
  },
  {
    id: 'hanna-mae-guerra',
    name: 'Hanna Mae Guerra',
    role: 'Paddler',
    image: '/images/members/hanna-mae-guerra.png',
  },
  {
    id: 'dorine-guy',
    name: 'Dorine Guy',
    role: 'Paddler',
    image: '/images/members/dorine-guy.png',
    survivor: true,
  },
  {
    id: 'christy-lauron',
    name: 'Christy Lauron',
    role: 'Paddler',
    image: '/images/members/christy-lauron.png',
    survivor: true,
  },
  {
    id: 'belle-lugait',
    name: 'Belle Durens',
    role: 'Paddler',
    image: '/images/members/belle-lugait.png',
  },
  {
    id: 'sharon-rodriguez',
    name: 'Sharon Rodriguez',
    role: 'Paddler',
    image: '/images/members/sharon-rodriguez.png',
    survivor: true,
  },
  {
    id: 'vengie-sidano',
    name: 'Vengie Sidano',
    role: 'Paddler',
    image: '/images/members/vengie-sidano.png',
    survivor: true,
  },
  {
    id: 'agnes-renallen-tanudra',
    name: 'Agnes Renallen Tanudra',
    role: 'Paddler',
    image: '/images/members/agnes-renallen-tanudra.png',
  },
  {
    id: 'marianne-claire-tubog',
    name: 'Marianne Claire Tubog',
    role: 'Paddler',
    image: '/images/members/marianne-claire-tubog.png',
    survivor: true,
  },
  {
    id: 'jennifer-van-zweden',
    name: 'Jennifer Van Zweden',
    role: 'Paddler',
    image: '/images/members/jennifer-van-zweden.png',
    survivor: true,
  },
  {
    id: 'lucrecia-valiente',
    name: 'Lucrecia Bungola McIntyre',
    role: 'Paddler',
    image: '/images/members/lucrecia-valiente.png',
  },
  {
    id: 'mary-ann-bojos',
    name: 'Mary Ann Bojos',
    role: 'Paddler',
    image: '/images/members/mary-ann-bojos.png',
    survivor: true,
  },
  {
    id: 'nora-rosete',
    name: 'Nora Rosete Harper',
    role: 'Paddler',
    image: '/images/members/nora-rosete-harper.png',
  },
  {
    id: 'brenda-portugalisa',
    name: 'Brenda Portugalisa',
    role: 'Paddler',
    image: '/images/members/brenda-portugalisa.png',
  },
  {
    id: 'rona-noguera',
    name: 'Rona Noguera',
    role: 'Paddler',
    image: '/images/members/rona-noguera.png',
  },
  {
    id: 'lilibeth-dela-pena-beck',
    name: 'Lilibeth Dela Peña Beck',
    role: 'Paddler',
    image: '/images/members/lilibeth-dela-pena-beck.png',
  },
  {
    id: 'cheryl-lee',
    name: 'Cheryl Lee',
    role: 'Paddler',
    image: '/images/members/cheryl-lee.png',
  },
  {
    id: 'hanna-remonte',
    name: 'Jhoanna Remonte',
    role: 'Paddler',
    image: '/images/members/hanna-remonte.png',
  },
  {
    id: 'anaia-benice-palang',
    name: 'Anaia Benice Palang',
    role: 'Paddler',
    image: '/images/members/anaia-benice-palang.png',
  },
  {
    id: 'mark-leonis-ranoa',
    name: 'Mark Leonis Rañoa',
    role: 'Paddler',
    image: '/images/members/mark-leonis-ranoa.png',
  },
  {
    id: 'nino-jan-kristoffer-ranoa',
    name: 'Nino Jan Kristoffer Rañoa',
    role: 'Paddler',
    image: '/images/members/nino-jan-kristoffer-ranoa.png',
  },
  {
    id: 'maricel-cortes',
    name: 'Maricel Cortes',
    role: 'Paddler',
    image: '/images/members/maricel-cortes.png',
    survivor: true,
  },
  {
    id: 'yuan-abellanosa',
    name: 'Yuan Andrea Abellanosa',
    role: 'Paddler',
    image: '/images/members/yuan-abellanosa.png',
  },
  {
    id: 'denise-june-rodriguez',
    name: 'Denise June Rodriguez',
    role: 'Paddler',
    image: '/images/members/denise-june-rodriguez.png',
  },
  {
    id: 'gedi-marie-gonzales',
    name: 'Gedi Marie Gonzalez',
    role: 'Paddler',
    image: '/images/members/gedi-marie-gonzales.png',
  },
]

const byId = Object.fromEntries(allMembers.map((m) => [m.id, m])) as Record<
  string,
  Member
>

const incorporatorIdSet = new Set<string>(incorporatorIds)

function lastName(name: string) {
  const parts = name.trim().split(/\s+/)
  return parts[parts.length - 1]
}

function byLastName(a: Member, b: Member) {
  return lastName(a.name).localeCompare(lastName(b.name), 'en', {
    sensitivity: 'base',
  })
}

function leadershipRank(member: Member) {
  if (/coach/i.test(member.role)) return 0
  if (/captain/i.test(member.role)) return 1
  return 2
}

export const incorporators: Member[] = incorporatorIds
  .map((id) => byId[id])
  .sort((a, b) => {
    const rankDiff = leadershipRank(a) - leadershipRank(b)
    return rankDiff !== 0 ? rankDiff : byLastName(a, b)
  })

export const members: Member[] = allMembers
  .filter((member) => !incorporatorIdSet.has(member.id))
  .sort((a, b) => {
    // Keep Eva Arquisolas at the end (not in A–Z order).
    if (a.id === 'eva-arquisolas') return 1
    if (b.id === 'eva-arquisolas') return -1
    const survivorDiff = Number(!!b.survivor) - Number(!!a.survivor)
    return survivorDiff !== 0 ? survivorDiff : byLastName(a, b)
  })
