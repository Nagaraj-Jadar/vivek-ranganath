/**
 * Central content source for the site.
 *
 * PLACEHOLDER NOTICE: every entry marked `placeholder: true` (projects, imagery,
 * client logos, press image) is temporary concept material. Replace the values
 * and swap the files in /public/images with Vivek's approved photography and
 * verified project data — the layout adapts without code changes.
 */

export const contact = {
  phoneDisplay: '+91 988 613 1904',
  phoneHref: 'tel:+919886131904',
  whatsappHref: 'https://wa.me/919886131904',
  email: 'hello@vivekranganath.com',
  location: 'Bengaluru, India',
  // TODO: replace with verified profile URLs
  linkedin: 'https://www.linkedin.com/',
  instagram: 'https://www.instagram.com/',
}

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Artwork', href: '#artworks' },
  { label: 'Projects', href: '#projects' },
  { label: 'Applications', href: '#applications' },
  { label: 'Approach', href: '#approach' },
  { label: 'Clients', href: '#clients' },
  { label: 'Press', href: '#press' },
  { label: 'Contact', href: '#contact' },
]

export type ArtworkCategory = {
  slug: 'wall-art' | 'murals' | 'sculptures' | 'canvas-paintings'
  name: string
  description: string
  image: string
  imageAlt: string
  gallery: { src: string; alt: string }[]
}

export const artworkCategories: ArtworkCategory[] = [
  {
    slug: 'wall-art',
    name: 'Wall Art',
    description: 'Architectural compositions, tactile surfaces and wall-based works shaped for specific interiors.',
    image: '/images/Wall art/Luxurious Coffeehouse Arches wall art work.png',
    imageAlt: 'Architectural wall artwork integrated into a luxurious coffeehouse',
    gallery: [
      { src: '/images/Wall art/Vibrant Hallway Mural collage project.png', alt: 'Vibrant wall artwork arranged along a hallway' },
      { src: '/images/Wall art/Earthy Boho Living Room wall art.png', alt: 'Earthy wall art in a contemporary living room' },
      { src: '/images/Wall art/Colorful Floral wall painting  Reception Lobby.png', alt: 'Colorful floral wall painting in a reception lobby' },
      { src: '/images/Wall art/Vibrant wall art Living Room.png', alt: 'Vibrant wall art composed for a living room' },
      { src: '/images/Wall art/Wave Mountain wall pianting + mixed media.png', alt: 'Mixed-media mountain and wave wall painting' },
      { src: '/images/Wall art/Mounain Series  wall pianting.png', alt: 'Mountain series wall painting' },
      { src: '/images/Wall art/horse series wall art living room wall.png', alt: 'Horse series wall artwork in a living room' },
      { src: '/images/Wall art/Festive Indian Courtyard with Cow wall art.png', alt: 'Indian courtyard wall artwork with a cow motif' },
      { src: '/images/Wall art/Portico exterior wall art concept 2.png', alt: 'Exterior portico wall artwork concept' },
      { src: '/images/Wall art/portico wall art concept.png', alt: 'Portico wall artwork concept' },
      { src: '/images/Wall art/Kids wall art concept.png', alt: 'Contemporary wall art concept for a children’s space' },
      { src: '/images/Wall art/tropical wall painting 3.jpg', alt: 'Tropical-themed wall painting' },
      { src: '/images/Wall art/Cafe wall Art Completed Pic.jpg', alt: 'Completed cafe wall artwork' },
    ],
  },
  {
    slug: 'murals',
    name: 'Murals',
    description: 'Large-scale and site-specific murals that give architecture a distinctive visual identity.',
    image: '/images/Murals/Warm Krishna and Radha Relief Alcove.png',
    imageAlt: 'Warm relief mural alcove depicting Krishna and Radha',
    gallery: [
      { src: '/images/Murals/Warm Rustic Guesthouse Lounge mural.png', alt: 'Warm rustic mural in a guesthouse lounge' },
      { src: '/images/Murals/Boho style rustic earthy colored mural.png', alt: 'Earth-toned boho style wall mural' },
      { src: '/images/Murals/Luxurious Bronze Floral Foyer.png', alt: 'Floral mural and relief artwork in a bronze-toned foyer' },
      { src: '/images/Murals/Bharatanatyam Dancer in Warm Studio Foyer.png', alt: 'Bharatanatyam dancer mural in a warm studio foyer' },
      { src: '/images/Murals/boho style spa waiting room wall mural.png', alt: 'Boho style mural in a spa waiting room' },
      { src: '/images/Murals/Earthy Abstract Plaques in a Warm Foyer.png', alt: 'Abstract mural plaques in a warm foyer' },
      { src: '/images/Murals/Floral monocolor finish mural for living space.png', alt: 'Monochrome floral mural for a living space' },
      { src: '/images/Murals/Warm Alcove with Sculptural Wall Art.png', alt: 'Warm alcove with sculptural wall mural' },
      { src: '/images/Murals/Warm Minimalist Living Room with Sculptural Ginkgo Art.png', alt: 'Minimalist living room mural with sculptural ginkgo forms' },
      { src: '/images/Murals/Warm Terracotta Botanical Entryway.png', alt: 'Terracotta botanical mural in an entryway' },
      { src: '/images/Murals/Warm Terracotta Mural Stair case wall.png', alt: 'Terracotta mural across a staircase wall' },
    ],
  },
  {
    slug: 'sculptures',
    name: 'Sculptures',
    description: 'Three-dimensional works exploring material, form and the relationship between object and space.',
    image: '/images/Sculptures/Bronze Foliage Sculpture at Industrial Campus.png',
    imageAlt: 'Bronze foliage sculpture at an industrial campus',
    gallery: [
      { src: '/images/Sculptures/Golden Copper Spiral Sculpture in Modern Lobby.png', alt: 'Golden copper spiral sculpture in a modern lobby' },
      { src: '/images/Sculptures/Bronze Double-Face Sculpture Lounge.png', alt: 'Bronze double-face sculpture in a lounge' },
      { src: '/images/Sculptures/lady with the bird final pic.png', alt: 'Sculpture of a lady with a bird' },
      { src: '/images/Sculptures/Lady with the fruit.jpg', alt: 'Figurative sculpture of a lady with fruit' },
      { src: '/images/Sculptures/Modern Portico with Abstract Red Sculpture.png', alt: 'Abstract red sculpture in a modern portico' },
      { src: '/images/Sculptures/Educational institution sculpture 2.png', alt: 'Sculpture for an educational institution' },
      { src: '/images/Sculptures/Garden of Stone Figures sculptures.png', alt: 'Group of stone figure sculptures in a garden' },
      { src: '/images/Sculptures/Warm Halo Deer Sculpture Display.png', alt: 'Deer sculpture displayed beneath a warm halo' },
      { src: '/images/Sculptures/Charcoal Stone Peacock Planter Display.png', alt: 'Charcoal stone peacock planter sculpture' },
      { src: '/images/Sculptures/Granite Dove Sculpture in Warm Lounge.png', alt: 'Granite dove sculpture in a warm lounge' },
      { src: '/images/Sculptures/Rustic Profile Sculpture Garden.png', alt: 'Rustic profile sculpture in a garden' },
      { src: '/images/Sculptures/Terracotta Bird Sculptures in Garden Patio.png', alt: 'Terracotta bird sculptures in a garden patio' },
      { src: '/images/Sculptures/Terracotta Figures in a Golden Garden.png', alt: 'Terracotta figure sculptures in a golden garden' },
      { src: '/images/Sculptures/Serene Terracotta Buddha Water Garden.png', alt: 'Terracotta Buddha sculpture beside a water garden' },
      { src: '/images/Sculptures/Stone Fish Sculpture Garden at Dusk.png', alt: 'Stone fish sculpture in a garden at dusk' },
      { src: '/images/Sculptures/Sculptural Face Planter in a Lush Garden.png', alt: 'Sculptural face planter in a lush garden' },
      { src: '/images/Sculptures/Verdigris Girl’s Origami Boat Statue.png', alt: 'Verdigris sculpture of a girl with an origami boat' },
      { src: '/images/Sculptures/Elegant Red-and-Black Sculpture Vignette.png', alt: 'Red-and-black sculptural vignette' },
      { src: '/images/Sculptures/Liveing room mixed media inlay sculpture.jpg', alt: 'Mixed-media inlay sculpture in a living room' },
      { src: '/images/Sculptures/Bull Sculpture tabel top mixed media.jpg', alt: 'Tabletop mixed-media bull sculpture' },
    ],
  },
  {
    slug: 'canvas-paintings',
    name: 'Canvas Paintings',
    description: 'Original paintings where texture, gesture and color become intimate studies of the world.',
    image: '/images/canvas paintings/Foyer area sunset canvas paintings.jpg',
    imageAlt: 'Sunset canvas paintings arranged in a refined foyer',
    gallery: [
      { src: '/images/canvas paintings/Mixed media series painting on canvas.jpg', alt: 'Mixed-media painting series on canvas' },
      { src: '/images/canvas paintings/Mixed media canvas painting passage area.jpg', alt: 'Mixed-media canvas painting in a passage area' },
      { src: '/images/canvas paintings/Mixed media canvas painting.jpg', alt: 'Mixed-media artwork on canvas' },
      { src: '/images/canvas paintings/Mountain series living room canvas painting.jpg', alt: 'Mountain series canvas paintings in a living room' },
      { src: '/images/canvas paintings/Foyer area village scape canvas painting.jpg', alt: 'Village landscape canvas painting in a foyer' },
      { src: '/images/canvas paintings/Dineing area couch mixed media on canvas.jpg', alt: 'Mixed-media canvas artwork in a dining area' },
      { src: '/images/canvas paintings/Birds flying mixed media canvas painting.jpg', alt: 'Canvas painting of birds in flight' },
      { src: '/images/canvas paintings/Flying birds mixed media canvas paintings.jpg', alt: 'Series of flying-bird canvas paintings' },
      { src: '/images/canvas paintings/mixed media flying birds canvas paintings.jpg', alt: 'Mixed-media flying-bird canvas paintings' },
      { src: '/images/canvas paintings/Mixed media line art painting on canvas.jpg', alt: 'Mixed-media line art painting on canvas' },
      { src: '/images/canvas paintings/Mixed media painting on wood.jpg', alt: 'Mixed-media painting on wood' },
      { src: '/images/canvas paintings/Lion semi realsitic painting on canvas.jpg', alt: 'Semi-realistic lion painting on canvas' },
      { src: '/images/canvas paintings/Jesus mixed media painting on canvas.jpg', alt: 'Mixed-media canvas painting with a Jesus motif' },
      { src: '/images/canvas paintings/passage area abstratct canvas painting.jpg', alt: 'Abstract canvas painting in a passage area' },
      { src: '/images/canvas paintings/Sea scape boat series canvas paintings.jpg', alt: 'Seascape and boat series on canvas' },
      { src: '/images/canvas paintings/Sitout area rising sun mixed media canvas painting.jpg', alt: 'Rising sun mixed-media canvas painting in a sit-out area' },
      { src: '/images/canvas paintings/textures mixed media canvas painting.jpg', alt: 'Textured mixed-media canvas painting' },
      { src: '/images/canvas paintings/canvas paintings 16.jpg', alt: 'Canvas painting from the artist collection' },
    ],
  },
]

export const images = {
  hero: '/images/hero.png',
  about: '/images/about-artwork-final.png',
  portrait: '/images/artist-portrait.png',
  approach: '/images/approach.png',
  logo: '/images/logo.svg',
}

export const heroStats = [
  { value: '22+', label: 'Years of Experience' },
  { value: '1000+', label: 'Murals' },
  { value: 'Site-Specific', label: 'Commissioned Works' },
]

export const credentials = [
  { value: '22+', label: 'Years of Experience' },
  { value: '1000+', label: 'Murals' },
  { value: 'Masters in Visual Arts', label: 'Karnataka Chitrakala Parishath' },
  { value: 'Bengaluru, India', label: 'Based out of' },
]

export type Project = {
  number: string
  name: string
  medium: string
  size: string
  location: string
  application: string
  conceptNote: string
  customisedForSite?: boolean
  image: string
  imageAlt: string
  placeholder: boolean
}

export const projects: Project[] = [
  {
    number: '01',
    name: 'Project Title — To Be Confirmed',
    medium: 'Mural — Mixed Media',
    size: '00 ft (W) × 00 ft (H)',
    location: 'Location to be confirmed',
    application: 'Hotel Lobby',
    conceptNote: 'A sweeping mixed-media mural gives the hotel lobby a strong focal point, carrying warm ochre, deep blue and stone tones across the arrival space.',
    customisedForSite: true,
    image: '/images/first-work.png',
    imageAlt: 'Wide view of a contemporary hotel lobby with a large mural and seating area',
    placeholder: true,
  },
  {
    number: '02',
    name: 'Project Title — To Be Confirmed',
    medium: 'Sculpture — Bronze & Steel',
    size: '00 ft (H)',
    location: 'Location to be confirmed',
    application: 'Corporate Campus · Water Body',
    conceptNote: 'A sculptural bronze-and-steel form is imagined beside still water, where its geometric silhouette meets the architecture and landscape.',
    customisedForSite: true,
    image: '/images/works/project-02.png',
    imageAlt: 'Concept image: monumental sculpture in a reflecting pool before a corporate building',
    placeholder: true,
  },
  {
    number: '03',
    name: 'Project Title — To Be Confirmed',
    medium: 'Suspended Installation — Brass & Terracotta',
    size: '00 ft (W) × 00 ft (H)',
    location: 'Location to be confirmed',
    application: 'Corporate Lobby',
    conceptNote: 'A suspended brass-and-terracotta installation introduces movement overhead, bringing material warmth and rhythm to the lobby.',
    customisedForSite: true,
    image: '/images/works/project-03.png',
    imageAlt: 'Concept image: suspended wave installation in a double-height corporate lobby',
    placeholder: true,
  },
  {
    number: '04',
    name: 'Project Title — To Be Confirmed',
    medium: 'Relief Mural — Textured Mixed Media',
    size: '00 ft (W) × 00 ft (H)',
    location: 'Location to be confirmed',
    application: 'Apartment Entrance',
    conceptNote: 'A textured relief mural adds depth to the entrance, creating a tactile first impression that sits naturally within the architecture.',
    image: '/images/works/project-04.png',
    imageAlt: 'Concept image: textured relief mural in a residential entrance lobby',
    placeholder: true,
  },
  {
    number: '05',
    name: 'Project Title — To Be Confirmed',
    medium: 'Outdoor Sculpture — Stone & Metal',
    size: '00 ft (H)',
    location: 'Location to be confirmed',
    application: 'Resort · Landscape',
    conceptNote: 'An outdoor sculpture is positioned within a garden setting, using material and scale to create a quiet landmark.',
    customisedForSite: true,
    image: '/images/works/project-05.png',
    imageAlt: 'Concept image: outdoor sculpture in a resort courtyard beside a pool',
    placeholder: true,
  },
  {
    number: '06',
    name: 'Project Title — To Be Confirmed',
    medium: 'Mural — Acrylic on Wall',
    size: '00 ft (W) × 00 ft (H)',
    location: 'Location to be confirmed',
    application: 'Clubhouse',
    conceptNote: 'Layered acrylic forms bring color and character to the clubhouse lounge, complementing its curved walls and social atmosphere.',
    image: '/images/works/project-06.png',
    imageAlt: 'Concept image: vibrant figurative mural across the curved wall of a clubhouse lounge',
    placeholder: true,
  },
]

export type Application = {
  name: string
  image: string
  imageAlt: string
  href?: string
}

export const applications: Application[] = [
  { name: 'Luxury Residences', image: '/images/applications/luxury-residences.png', imageAlt: 'Artwork in a luxury residence living room', href: '/applications/luxury-residences' },
  { name: 'Apartment Entrances', image: '/images/apartments/Luxurious Lobby with Abstract Gold Art.png', imageAlt: 'Abstract artwork integrated into a luxury apartment entrance lobby', href: '/applications/apartment-entrances' },
  { name: 'Clubhouses', image: '/images/clubhouses/hero-mural-lounge.jpg', imageAlt: 'Mural-led clubhouse lounge', href: '/applications/clubhouses' },
  { name: 'Corporate Lobbies', image: '/images/applications/corporate-lobbies.png', imageAlt: 'Wall installation in a corporate lobby', href: '/applications/corporate-lobbies' },
  { name: 'Hotel Lobbies', image: '/images/hotel-lobbies/hotel-hero.jpg', imageAlt: 'Art-led reception in a contemporary hotel lobby', href: '/applications/hotel-lobbies' },
  { name: 'Resorts', image: '/images/resorts/resort-hero.jpg', imageAlt: 'Reflecting pool and sculptural arrival arch at a tropical resort', href: '/applications/resorts' },
  { name: 'Landscape Areas', image: '/images/applications/landscape-areas.png', imageAlt: 'Sculpture in a landscaped garden', href: '/applications/landscape-areas' },
  { name: 'Water Bodies', image: '/images/applications/water-bodies.png', imageAlt: 'Sculpture rising from still water', href: '/applications/water-bodies' },
  { name: 'Reception Spaces', image: '/images/applications/reception-spaces.png', imageAlt: 'Mural above a reception desk', href: '/applications/reception-spaces' },
  { name: 'Commercial Developments', image: '/images/works/project-03.png', imageAlt: 'Installation in a commercial development', href: '/applications/commercial-developments' },
  { name: 'Industrial Campuses', image: '/images/works/project-02.png', imageAlt: 'Sculpture on an industrial campus', href: '/applications/industrial-campuses' },
  { name: 'Government / Public Spaces', image: '/images/applications/public-spaces.png', imageAlt: 'Monument sculpture in a public plaza', href: '/applications/government-public-spaces' },
]

export const processSteps = [
  { number: '01', title: 'Understand', detail: 'Space · Purpose · Context' },
  { number: '02', title: 'Conceptualise', detail: 'Ideas · Visual Direction' },
  { number: '03', title: 'Develop', detail: 'Materials · Form · Finish' },
  { number: '04', title: 'Create', detail: 'Fabrication · Execution' },
  { number: '05', title: 'Install', detail: 'On-site Placement · Final Detailing' },
]

/**
 * Only verified references from the existing profile.
 * `logo` is null until official logo files are supplied — a typographic
 * wordmark is rendered in the meantime.
 */
export const clients: { name: string; logo: string; width: number; height: number; logoClassName: string }[] = [
  {
    name: 'World Trade Center',
    logo: '/images/clients/wtc-bengaluru-transparent.png',
    width: 612,
    height: 126,
    logoClassName: 'h-10 max-w-[230px] md:h-12',
  },
  {
    name: 'Biocon',
    logo: '/images/clients/biocon.png',
    width: 240,
    height: 92,
    logoClassName: 'h-12 max-w-[190px] md:h-14',
  },
  {
    name: 'Sun Pharma',
    logo: '/images/clients/sun-pharma.svg',
    width: 312,
    height: 419,
    logoClassName: 'h-20 max-w-[5.5rem]',
  },
  {
    name: 'GRT Jewellers',
    logo: '/images/clients/grt-jewellers.png',
    width: 339,
    height: 220,
    logoClassName: 'h-14 max-w-[8rem] mix-blend-multiply md:h-16',
  },
]

export const press = {
  publication: 'The Times of India',
  image: '/images/press/times-of-india.svg',
  excerpt: 'Widely recognised for excellence, with an indubitable presence in the industry.',
  articleUrl: '#',
}

export const commissionOfferings = [
  ['Custom Sculptures', 'Murals', 'Art Installations'],
  ['Site-Specific Concepts', 'Custom Dimensions', 'Material & Finish Development'],
]

export const projectTypes = [
  'Custom Sculpture',
  'Mural',
  'Art Installation',
  'Site-Specific Concept',
  'Other',
]
