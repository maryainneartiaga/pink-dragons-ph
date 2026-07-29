export type NewsCategory = 'Event' | 'Race' | 'News'

export type FacebookEmbed = {
  src: string
  width: number
  height: number
}

export type NewsArticle = {
  id: string
  slug: string
  title: string
  category: NewsCategory
  date: string
  dateLabel: string
  excerpt: string
  body: string[]
  image: string
  images?: string[]
  location?: string
  facebookEmbeds?: FacebookEmbed[]
}

export const newsArticles: NewsArticle[] = [
  {
    id: '8',
    slug: 'recruiting-breast-cancer-survivors',
    title: 'We are recruiting breast cancer survivors',
    category: 'News',
    date: '2026-07-29',
    dateLabel: 'Jul 29, 2026',
    location: 'Cebu Philippines',
    image: '/images/news/recruiting-breast-cancer-survivors.png',
    excerpt:
      'Pink Dragons Philippines is recruiting breast cancer survivors to join our dragon boat family — paddle with us toward strength, hope, and community.',
    body: [
      'Pink Dragons Philippines is recruiting breast cancer survivors to join our dragon boat team in Cebu Philippines.',
      'Whether you are reclaiming your strength after treatment or looking for a supportive community on the water, you belong here. Together we rise, we paddle, and we win.',
      'Sea training is Saturdays and Sundays with a 5:30 AM call time at Il Corso, Cebu South Road Properties, Cebu Philippines. Message us to join.',
      'See the recruitment flyer and full Facebook announcement below.',
    ],
    images: ['/images/news/recruiting-breast-cancer-survivors.png'],
    facebookEmbeds: [
      {
        src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid0Whj4e3Ncgck1rXvDLEkiZhBK5kLEJhGP6og6EcYHgU5aTNp5DfCDE56s5A63sj9xl%26id%3D61575777634750&show_text=true&width=500',
        width: 500,
        height: 699,
      },
    ],
  },
  {
    id: '1',
    slug: 'coastal-clean-up-drive',
    title: 'Coastal clean-up before sea training',
    category: 'News',
    date: '2026-06-28',
    dateLabel: 'Jun 28, 2026',
    location: 'Cebu Philippines waters',
    image: '/images/news/coastal-clean-up-drive.jpg',
    excerpt:
      'Pink Dragons joined Bantay Dagat and government agencies for a coastal clean-up before sea training — protecting the waters we paddle.',
    body: [
      'Before we hit the water for sea training, Pink Dragons Philippines joined forces with Bantay Dagat and various government agencies for a coastal clean-up.',
      'As dragon boat paddlers, the sea is more than our training ground — it is a resource we must protect. We don’t just paddle; we do our part to care for the environment so future generations can continue to enjoy and appreciate our waters.',
      'Thank you to everyone who volunteered their time and effort. Together we rise, together we paddle, together we protect. See the full update below.',
    ],
    facebookEmbeds: [
      {
        src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid0jcoDruTgXijoxRYK7uPzdneENfVMNprDFQNFJQvAEH2uqiEzmTKtbNYnuDACjF1Ml%26id%3D61575777634750&show_text=true&width=500',
        width: 500,
        height: 746,
      },
    ],
  },
  {
    id: '2',
    slug: 'mami-run-2026',
    title: '6K finish at MAMI Run 2026',
    category: 'Event',
    date: '2026-05-10',
    dateLabel: 'May 10, 2026',
    image: '/images/news/mami-run-2026.jpg',
    excerpt:
      'Pink Dragons ran with purpose at MAMI Run 2026 for Mother’s Day — celebrating strength, sisterhood, and Mami Weng’s inspiring event.',
    body: [
      'Today, we ran with purpose, joy, and gratitude at MAMI Run 2026 in celebration of Mother’s Day. More than crossing the finish line, this run was about honoring the strength, love, and resilience of all mothers.',
      'Our Pink Dragons family proudly joined this meaningful fun run to support our dear Mami Weng. Congratulations to Mami Weng for organizing this inspiring event, and to our strong mommies of Pink Dragons PH for conquering the 6K.',
      'Celebrating Mother’s Day with fitness, sisterhood, and purpose made this day even more special. See the full recap below.',
    ],
    facebookEmbeds: [
      {
        src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid0w7CRjarTSRUw398FVifnZBnXXUPPGhZBeFfh8BEfDQHQ4jWvnL2yTi9LUCjqfPVul%26id%3D61575777634750&show_text=true&width=500',
        width: 500,
        height: 746,
      },
    ],
  },
  {
    id: '3',
    slug: 'dragon-boat-gift-universidad-zamboanga',
    title: 'A gift that moves us forward',
    category: 'News',
    date: '2025-07-20',
    dateLabel: 'Jul 20, 2025',
    image: '/images/news/dragon-boat-gift-universidad-zamboanga.jpg',
    excerpt:
      'Universidad de Zamboanga donates a dragon boat to Pink Dragons Philippines — a powerful symbol of hope for our survivor community.',
    body: [
      'We extend our heartfelt gratitude to President Abram M. Eustaquio, MBA of the Universidad de Zamboanga for his incredible support and generosity to Pink Dragons Philippines.',
      'His donation of a dragon boat is more than a gift — it’s a powerful symbol of hope, strength, and solidarity for our breast cancer survivor community. Deep thanks also go to the Universidad de Zamboanga administrative staff, Coach Natski of Filipino Dragons Singapore, CGY Oro Dragons, BUGSAY Mindanao, and Coach Jun Cañete for helping bring this boat home.',
      'Because of all of you, we paddle forward — together, stronger, and more inspired than ever. Watch the full thank-you post below.',
    ],
    facebookEmbeds: [
      {
        src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid02ScxTpCZxhsqcFpfJigsfqksQxfQyaja4rVuk9Lupuk6Cb1RJaEDNi4ZdVE3NYjH7l%26id%3D61575777634750&show_text=true&width=500',
        width: 500,
        height: 726,
      },
    ],
  },
  {
    id: '4',
    slug: 'run-for-hope-registration',
    title: 'Register now for Run for Hope: Pink Dragons 10K Challenge',
    category: 'Event',
    date: '2026-07-29',
    dateLabel: 'Jul 29, 2026',
    location: 'Mandani Bay, Mandaue City',
    image: '/images/news/run-for-hope-registration.jpg',
    excerpt:
      'Registration is open for Run for Hope on October 4, 2026 — 3K, 5K, and 10K options, with every kilometer supporting breast cancer patients and survivors.',
    body: [
      'Run for Hope: Pink Dragons Philippines 10K Challenge is set for October 4, 2026 at Mandani Bay, Mandaue City — and the route preview is out.',
      'Whether you’re joining the 10K race or the 3K/5K for cancer patients, survivors, and beginners, knowing the course helps you pace yourself and enjoy every step. Every kilometer supports breast cancer patients and survivors through Pink Dragons Philippines.',
      'Race kits include an event shirt, finisher’s medal, race bib, post-race meal, and hydration.',
      '🏅 Every registered participant will receive a finisher’s medal!',
      'Register now and support Pink Dragons Philippines; a Breast Cancer Survivor Dragon Boat Team dedicated to strength, hope, and resilience.',
      'Every registration helps us continue our mission of empowering survivors, promoting wellness, and inspiring our community.',
      'Together we rise. Together we paddle. Together we win. 💗 #PinkDragonsPh #RunForACause #Run4Hope',
    ],
    images: [
      '/images/news/run-for-hope-medals.jpg',
      '/images/news/run-for-hope-virtual-qr.jpg',
      '/images/news/run-for-hope-ground-qr.jpg',
    ],
    facebookEmbeds: [
      {
        src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid0xGacvdXQFC1yDMZYRYCDR9om3UQqbcbAAf6FBunxcaY7EN9Kbdk9Aj9idFPD9QNzl%26id%3D61575777634750&show_text=true&width=500',
        width: 500,
        height: 771,
      },
      {
        src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid02wcgbd5jSfff2t8ezice3nz9WpnqpNAFquEeoey5XQn6RHdEz4aPjCQY2CLNSU6Anl%26id%3D61590396633394&show_text=true&width=500',
        width: 500,
        height: 754,
      },
    ],
  },
  {
    id: '5',
    slug: 'hualien-debut-race-2025',
    title: 'Debut race in Hualien, Taiwan',
    category: 'Race',
    date: '2025-10-26',
    dateLabel: 'Oct 26, 2025',
    location: 'Hualien, Taiwan',
    image: '/images/news/hualien-debut-race-2025.jpg',
    excerpt:
      'Pink Dragons Philippines made their international debut at the Hualien Pacific International Dragon Boat Festival alongside CGY Oro Dragons.',
    body: [
      'The waves of Hualien carried not just boats, but stories of courage and unity — and in 2025, Pink Dragons Philippines proudly stood among them at the Hualien Pacific International Dragon Boat Festival.',
      'Together with partner team CGY Oro Dragons – Philippines, Cebuano paddlers Coach Christian Ian Sy, Gigi Gonzalez, Angie Amaquin, and Rowena Ajero paddled with heart — bringing honor to the country and proving that strength and survivorship know no limits.',
      'This race was a celebration of life, courage, and community. Once a Pink Dragon, always a fighter — on water and in life. See the full race recap below.',
    ],
    facebookEmbeds: [
      {
        src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid0nV1rVNAfWXVSGk5QfCuprEJM48G1cXWhbqT2grERvAj7r9Fvw2s7CpHC1gynf2Sxl%26id%3D61575777634750&show_text=true&width=500',
        width: 500,
        height: 755,
      },
    ],
  },
  {
    id: '6',
    slug: 'nustar-dragon-boat-regatta-2026',
    title: 'Registered for NUSTAR Dragon Boat Regatta 2026',
    category: 'Race',
    date: '2026-07-22',
    dateLabel: 'Jul 22, 2026',
    location: 'Cebu',
    image: '/images/news/nustar-dragon-boat-regatta-2026.jpg',
    excerpt:
      'Pink Dragons Philippines is among the first teams registered for the NUSTAR Dragon Boat Regatta, September 18–20, 2026.',
    body: [
      'We are proud to be among the first batch of teams registered for the NUSTAR Dragon Boat Regatta 2026, racing September 18–20 alongside crews from across the country.',
      'Fellow first-batch teams include Aklan Dagyab, Bakunawa, Bohol Paddlers, Manila Klasiko, PNP Dragon Boat Team, Siargao Dragons, and University of the Philippines — with more paddlers still welcome to join.',
      'Registration and race details are available through NUSTAR. See the official team announcement below.',
    ],
    facebookEmbeds: [
      {
        src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fphoto.php%3Ffbid%3D122174615534942917%26set%3Da.122106720644942917%26type%3D3&show_text=false&width=500',
        width: 500,
        height: 652,
      },
    ],
  },
  {
    id: '7',
    slug: 'mt-manunggal-climb-for-hope',
    title: 'Climb for Hope at Mt. Manunggal',
    category: 'News',
    date: '2025-07-15',
    dateLabel: 'Jul 15, 2025',
    location: 'Mt. Manunggal, Cebu',
    image: '/images/news/mt-manunggal-climb-for-hope.jpg',
    excerpt:
      'For the first time in Cebu’s history, breast cancer survivors from Pink Dragons reached the summit of Mt. Manunggal — a climb for hope.',
    body: [
      'Mt. Manunggal witnessed something extraordinary. For the first time in Cebu’s history, a group of cancer survivors reached its summit — not just as climbers, but as living symbols of courage, healing, and the will to keep moving forward.',
      'Congratulations to Kap. Ma. Liberty Rañoa, Angie Amaquin, Babie Egdamin, and Dorine Guy. From chemo chairs to mountaintops, these warriors dedicated the climb to those still in the fight, those we’ve lost, and every survivor who believes there’s life beyond diagnosis.',
      'Deep thanks to the organizers, sponsors, and partners who made this Climb for Hope possible. See the full posts from the mountain below.',
    ],
    facebookEmbeds: [
      {
        src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid02EVXzc3xgv39TRVK3xX24aYNoz6xSWpNrzWfH65tLodr5TqTv9cELPknJHDaLpVUcl%26id%3D61575777634750&show_text=true&width=500',
        width: 500,
        height: 746,
      },
      {
        src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid0HbWmW32LTkTGrxeM8GGF92HWMERjN97zkDFKxDfjeAs6FhZJarVCtJcn4nYeJDkzl%26id%3D61575777634750&show_text=true&width=500',
        width: 500,
        height: 823,
      },
      {
        src: 'https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid02o7bkG3715fJHLq2DSnbX7EThko2SeMqyz7pvBKG68wGiUMnrcLqMmWdJvS9gALZXl%26id%3D61575777634750&show_text=true&width=500',
        width: 500,
        height: 740,
      },
    ],
  },
]

export function getArticleBySlug(slug: string) {
  return newsArticles.find((article) => article.slug === slug)
}

export function getArticlesByCategory(category?: NewsCategory) {
  if (!category) return newsArticles
  return newsArticles.filter((article) => article.category === category)
}
