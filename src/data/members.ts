export type Member = {
  id: string
  name: string
  role: string
  image: string
}

const incorporatorIds = [
  'sharon-rodriguez',
  'sarah-canizar',
  'ma-liberty-ranoa',
  'maria-augusta-amaquin',
  'gerrica-gonzalez',
  'christian-ian-sy',
  'isabel-egdamin',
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
  },
  {
    id: 'von-busi',
    name: 'Von Busi',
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
  },
  {
    id: 'isabel-egdamin',
    name: 'Isabel Egdamin',
    role: 'Paddler',
    image: '/images/members/isabel-egdamin.png',
  },
  {
    id: 'jojemar-elarcosa',
    name: 'Jojemar Elarcosa',
    role: 'Paddler',
    image: '/images/members/jojemar-elarcosa.png',
  },
  {
    id: 'gerrica-gonzalez',
    name: 'Gerrica Gonzalez',
    role: 'Paddler',
    image: '/images/members/gerrica-gonzalez.png',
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
  },
  {
    id: 'christy-lauron',
    name: 'Christy Lauron',
    role: 'Paddler',
    image: '/images/members/christy-lauron.png',
  },
  {
    id: 'belle-lugait',
    name: 'Belle Lugait',
    role: 'Paddler',
    image: '/images/members/belle-lugait.png',
  },
  {
    id: 'sharon-rodriguez',
    name: 'Sharon Rodriguez',
    role: 'Paddler',
    image: '/images/members/sharon-rodriguez.png',
  },
  {
    id: 'vengie-sidano',
    name: 'Vengie Sidano',
    role: 'Paddler',
    image: '/images/members/vengie-sidano.png',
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
  },
  {
    id: 'jennifer-van-zweden',
    name: 'Jennifer Van Zweden',
    role: 'Paddler',
    image: '/images/members/jennifer-van-zweden.png',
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

export const incorporators: Member[] = incorporatorIds
  .map((id) => byId[id])
  .sort((a, b) => lastName(a.name).localeCompare(lastName(b.name), 'en', { sensitivity: 'base' }))

export const members: Member[] = allMembers.filter(
  (member) => !incorporatorIdSet.has(member.id),
)
