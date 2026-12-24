import Image from 'next/image'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { ImageReveal } from './reveal'

type LandscapeImageProps = {
  src: string
  alt: string
  sizes: string
  className: string
  priority?: boolean
  objectPosition?: string
}

const imagePath = '/images/resorts/'
const sculpturePath = '/images/Sculptures/'
const residencePath = '/images/residences/'

const images = {
  hero: `${sculpturePath}Rustic Profile Sculpture Garden.png`,
  introduction: `${residencePath}courtyard.jpg`,
  entrance: `${sculpturePath}Modern Portico with Abstract Red Sculpture.png`,
  gardens: `${sculpturePath}Terracotta Figures in a Golden Garden.png`,
  courtyards: `${residencePath}space-courtyard.jpg`,
  parks: `${imagePath}featured-sculpture.jpg`,
  water: `${sculpturePath}Serene Terracotta Buddha Water Garden.png`,
  pathways: `${sculpturePath}Terracotta Bird Sculptures in Garden Patio.png`,
  featured: `${sculpturePath}Sculptural Face Planter in a Lush Garden.png`,
  featuredDetail: `${sculpturePath}Stone Fish Sculpture Garden at Dusk.png`,
  featuredContext: `${sculpturePath}Garden of Stone Figures sculptures.png`,
  banner: `${residencePath}hero-exterior.jpg`,
  sculpture: `${sculpturePath}Verdigris Girl’s Origami Boat Statue.png`,
  sculptureDetail: `${sculpturePath}Warm Halo Deer Sculpture Display.png`,
  sculptureContext: `${sculpturePath}lady with the bird final pic.png`,
  materialStone: `${sculpturePath}Granite Dove Sculpture in Warm Lounge.png`,
  materialTerracotta: `${sculpturePath}Elegant Red-and-Black Sculpture Vignette.png`,
  materialBronze: `${sculpturePath}Bronze Foliage Sculpture at Industrial Campus.png`,
  materialPlanter: `${sculpturePath}Charcoal Stone Peacock Planter Display.png`,
  landscapeWide: `${imagePath}nature-landscape.jpg`,
  closing: `${residencePath}evening.jpg`,
} as const

const landscapeSpaces = [
  {
    title: 'Garden entrances',
    description: 'Sculptural works that welcome visitors and establish place.',
    image: images.entrance,
    alt: 'Modern portico with a red sculptural artwork in a planted outdoor setting.',
  },
  {
    title: 'Botanical gardens',
    description: 'Artworks that add rhythm among trees, planting and seasonal change.',
    image: images.gardens,
    alt: 'Terracotta figures arranged in a warm, plant-filled garden setting.',
  },
  {
    title: 'Courtyards',
    description: 'Focused works for intimate spaces shaped by architecture.',
    image: images.courtyards,
    alt: 'Contemporary courtyard with planting, stonework and open architectural views.',
  },
  {
    title: 'Parks & campuses',
    description: 'Landmarks that create orientation and moments of pause.',
    image: images.parks,
    alt: 'Large sculpture set within an expansive landscaped park.',
  },
  {
    title: 'Water gardens',
    description: 'Reflective, durable works for pools and planted water edges.',
    image: images.water,
    alt: 'Terracotta sculpture placed beside still water and green garden planting.',
  },
  {
    title: 'Walkways & thresholds',
    description: 'Art that accompanies movement through the landscape.',
    image: images.pathways,
    alt: 'Outdoor garden pathway with small terracotta bird sculptures.',
  },
]

const selectedWorks = [
  { image: images.featured, alt: 'Face planter sculpture integrated into a lush garden.', caption: 'Garden · Sculptural planter' },
  { image: images.featuredDetail, alt: 'Stone fish sculpture in a garden beside outdoor seating.', caption: 'Water garden · Stone' },
  { image: images.featuredContext, alt: 'Group of stone figures arranged in a landscaped garden.', caption: 'Landscape · Grouping' },
  { image: images.materialStone, alt: 'Granite dove sculpture in a warm outdoor lounge setting.', caption: 'Granite · Form' },
  { image: images.materialTerracotta, alt: 'Red and black sculptural object in a landscaped composition.', caption: 'Terracotta · Color' },
]

const materialDetails = [
  { image: images.materialStone, alt: 'Close view of a carved granite sculpture.', caption: 'Stone · Permanent' },
  { image: images.materialTerracotta, alt: 'Hand-shaped terracotta artwork with a warm finish.', caption: 'Terracotta · Earth' },
  { image: images.materialBronze, alt: 'Bronze foliage sculpture set within a public landscape.', caption: 'Bronze · Patina' },
  { image: images.materialPlanter, alt: 'Charcoal stone planter sculpture among planted surroundings.', caption: 'Stone · Living' },
]

function LandscapeImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
  objectPosition = 'center',
}: LandscapeImageProps) {
  const frame = `group relative block min-w-0 overflow-hidden bg-stone ${className}`
  const image = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      style={{ objectPosition }}
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
    />
  )

  return priority ? <div className={frame}>{image}</div> : <ImageReveal className={frame}>{image}</ImageReveal>
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${light ? 'text-paper/75' : 'text-bronze'}`}>
      {children}
      <span aria-hidden="true" className={`h-px w-8 ${light ? 'bg-paper/40' : 'bg-bronze/60'}`} />
    </p>
  )
}

export function LandscapeAreasPage() {
  return (
    <>
      <section aria-labelledby="landscape-hero-title" className="bg-ivory pt-20">
        <div className="relative">
          <LandscapeImage
            src={images.hero}
            alt="Sculptural profile artwork integrated into a landscaped garden setting."
            sizes="100vw"
            className="aspect-[4/3] min-h-[36rem] md:aspect-[16/7] md:min-h-[34rem]"
            priority
            objectPosition="center 55%"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/5 md:bg-gradient-to-r md:from-charcoal/75 md:via-charcoal/20 md:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-9 text-paper sm:px-10 md:inset-y-0 md:left-[6vw] md:flex md:w-[min(44vw,39rem)] md:flex-col md:justify-center md:px-0 md:pb-0">
            <Eyebrow light>Landscape areas / Art in the outdoors</Eyebrow>
            <h1 id="landscape-hero-title" className="mt-5 max-w-[38rem] font-serif text-[clamp(2.8rem,6.4vw,5.5rem)] leading-[0.91] font-medium text-balance">
              Art that belongs<br />to the <span className="italic text-[#c49a6c]">landscape.</span>
            </h1>
            <p className="mt-5 max-w-[32rem] text-sm leading-[1.7] font-medium text-paper/85 md:text-base">
              Site-responsive sculptures, garden works and outdoor installations created for landscapes shaped by nature, architecture and human movement.
            </p>
            <a href="#selected-work" className="group mt-7 inline-flex w-fit items-center gap-3 eyebrow text-[0.625rem] text-paper">
              View selected work
              <ArrowDown aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-y-1" strokeWidth={1.3} />
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto grid max-w-[1440px] gap-7 px-6 md:grid-cols-12 md:items-center md:gap-8 md:px-10 xl:px-14">
          <div className="md:col-span-5 md:col-start-1 md:row-start-1">
            <Eyebrow>The outdoor experience</Eyebrow>
            <h2 id="experience-title" className="mt-3 max-w-[34rem] font-serif text-[clamp(2.5rem,4vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
              Nature provides<br />the <span className="italic text-bronze">setting.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Landscape is shaped by light, weather, growth and the routes people take through it. Outdoor artworks respond to these changing conditions, creating landmarks, gathering points and moments of discovery.
            </p>
          </div>
          <LandscapeImage
            src={images.introduction}
            alt="Residence courtyard with planted landscape, textured walls and open-air gathering space."
            sizes="(min-width: 768px) 58vw, 100vw"
            className="aspect-[4/3] md:col-span-7 md:col-start-6 md:row-start-1 md:aspect-[16/8]"
          />
        </div>
      </section>

      <section id="selected-work" aria-labelledby="journey-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="grid gap-5 border-t border-charcoal/15 pt-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-7">
              <Eyebrow>Art across the outdoors</Eyebrow>
              <h2 id="journey-title" className="mt-3 max-w-[43rem] font-serif text-[clamp(2.45rem,4.2vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
                Works for every<br className="hidden md:block" /> kind of landscape.
              </h2>
            </div>
            <p className="max-w-[29rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-4 md:col-start-9">
              From intimate courtyards to expansive public grounds, each intervention is developed around scale, viewpoint, circulation and the character of the setting.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 border-b border-charcoal/15 pb-6 sm:grid-cols-3 md:gap-x-5 xl:grid-cols-6 xl:gap-x-4">
            {landscapeSpaces.map((space, index) => (
              <figure key={space.title} className="min-w-0">
                <LandscapeImage src={space.image} alt={space.alt} sizes="(min-width: 1280px) 15vw, (min-width: 640px) 30vw, 46vw" className="aspect-[4/3]" />
                <figcaption className="mt-2.5">
                  <p className="eyebrow text-bronze">{String(index + 1).padStart(2, '0')}</p>
                  <h3 className="mt-1.5 eyebrow text-charcoal">{space.title}</h3>
                  <p className="mt-1 text-[0.7rem] leading-relaxed text-warm-grey">{space.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-6 md:grid-cols-12 md:items-center md:gap-5 md:px-10 xl:gap-6 xl:px-14">
          <div className="md:col-span-4">
            <Eyebrow>01 / Featured landscape</Eyebrow>
            <h2 id="featured-title" className="mt-3 font-serif text-[clamp(2.4rem,3.8vw,3.65rem)] leading-[0.96] font-medium text-charcoal">
              Sculpture that<br />creates a <span className="italic text-bronze">landmark.</span>
            </h2>
            <p className="mt-4 max-w-[27rem] text-sm leading-relaxed font-medium text-charcoal/70">
              A site-specific sculpture can give a garden or development a recognizable identity while opening new points of view through planting and architecture.
            </p>
            <a href="#sculpture" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View full project
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <LandscapeImage
            src={images.featured}
            alt="Sculptural planter integrated into dense garden planting."
            sizes="(min-width: 768px) 42vw, 100vw"
            className="aspect-[4/3] md:col-span-5 md:aspect-[5/4]"
          />
          <div className="grid grid-cols-2 gap-3 md:col-span-3 md:grid-cols-1 md:gap-4">
            <LandscapeImage
              src={images.featuredDetail}
              alt="Stone fish sculpture set within a garden landscape at dusk."
              sizes="(min-width: 768px) 24vw, 48vw"
              className="aspect-[4/3] md:aspect-[5/3]"
            />
            <LandscapeImage
              src={images.featuredContext}
              alt="Stone figures arranged as a sculptural garden grouping."
              sizes="(min-width: 768px) 24vw, 48vw"
              className="aspect-[4/3] md:aspect-[5/3]"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-banner-title" className="relative bg-charcoal">
        <LandscapeImage
          src={images.banner}
          alt="Contemporary residence opening onto a broad, carefully planted landscape."
          sizes="100vw"
          className="aspect-[4/3] min-h-[28rem] md:aspect-[16/6] md:min-h-[32rem]"
          objectPosition="center 42%"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/25 to-transparent" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[36rem] text-paper">
            <Eyebrow light>Art as</Eyebrow>
            <h2 id="experience-banner-title" className="mt-3 font-serif text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.9] font-medium">LANDMARK.</h2>
            <p className="mt-5 max-w-[27rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Outdoor art can orient a place, mark an arrival and create a memorable reason to pause, gather or look again.
            </p>
          </div>
        </div>
      </section>

      <section id="sculpture" aria-labelledby="sculpture-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-6 md:grid-cols-12 md:items-end md:gap-5 md:px-10 xl:gap-6 xl:px-14">
          <LandscapeImage
            src={images.sculpture}
            alt="Sculptural figure and boat form displayed within a planted outdoor landscape."
            sizes="(min-width: 768px) 58vw, 100vw"
            className="aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-[16/10]"
          />
          <div className="md:col-span-5 md:col-start-8 md:row-start-1 md:pb-2">
            <Eyebrow>02 / Sculptural intervention</Eyebrow>
            <h2 id="sculpture-title" className="mt-3 font-serif text-[clamp(2.45rem,4vw,3.85rem)] leading-[0.96] font-medium text-charcoal">
              Form creates<br />a <span className="italic text-bronze">point of view.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Scale, silhouette and material are considered in relation to sky, planting, paving and the path of the viewer, allowing the work to feel discovered rather than imposed.
            </p>
            <a href="#art-nature" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View more work
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 md:col-span-5 md:col-start-8 md:row-start-2 md:gap-4">
            <LandscapeImage
              src={images.sculptureDetail}
              alt="Warm halo deer sculpture detail in an outdoor art setting."
              sizes="(min-width: 768px) 21vw, 48vw"
              className="aspect-[4/3] md:aspect-[5/3]"
            />
            <LandscapeImage
              src={images.sculptureContext}
              alt="Bird sculpture set in a garden with natural planting."
              sizes="(min-width: 768px) 21vw, 48vw"
              className="aspect-[4/3] md:aspect-[5/3]"
            />
          </div>
        </div>
      </section>

      <section id="art-nature" aria-labelledby="nature-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="grid gap-5 border-t border-charcoal/15 pt-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-6">
              <Eyebrow>Art · Landscape · Light</Eyebrow>
              <h2 id="nature-title" className="mt-3 font-serif text-[clamp(2.5rem,4vw,3.9rem)] leading-[0.96] font-medium text-charcoal">
                When art grows<br />from place.
              </h2>
            </div>
            <p className="max-w-[32rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-5 md:col-start-8">
              Material, proportion and finish respond to climate and surroundings, allowing artworks to age naturally while remaining connected to the architecture and planting around them.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
            <LandscapeImage
              src={selectedWorks[0].image}
              alt={selectedWorks[0].alt}
              sizes="(min-width: 768px) 49vw, 100vw"
              className="col-span-2 aspect-[16/8] md:col-span-6 md:aspect-[16/9]"
            />
            <LandscapeImage
              src={selectedWorks[1].image}
              alt={selectedWorks[1].alt}
              sizes="(min-width: 768px) 23vw, 48vw"
              className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]"
            />
            <LandscapeImage
              src={selectedWorks[2].image}
              alt={selectedWorks[2].alt}
              sizes="(min-width: 768px) 23vw, 48vw"
              className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]"
            />
            <LandscapeImage
              src={images.landscapeWide}
              alt="Wide landscaped setting with pools, planting and architectural context."
              sizes="100vw"
              className="col-span-2 aspect-[16/7] md:col-span-12 md:aspect-[16/5]"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="craft-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="flex flex-col gap-4 border-t border-charcoal/15 pt-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Craft · Material · Place</Eyebrow>
              <h2 id="craft-title" className="mt-3 font-serif text-[clamp(2.3rem,3.7vw,3.5rem)] leading-[0.98] font-medium text-charcoal">
                Made to belong<br className="hidden md:block" /> to the outdoors.
              </h2>
            </div>
            <p className="max-w-[26rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Outdoor works are developed around durable materials, structural requirements, environmental exposure and the particular character of each site.
            </p>
          </header>
          <div className="mt-6 grid grid-cols-2 gap-3 border-b border-charcoal/15 pb-5 sm:grid-cols-4 md:gap-4">
            {materialDetails.map((detail) => (
              <figure key={detail.caption} className="min-w-0">
                <LandscapeImage
                  src={detail.image}
                  alt={detail.alt}
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 24vw, 46vw"
                  className="aspect-[4/5]"
                />
                <figcaption className="mt-2 eyebrow text-[0.55rem] text-charcoal">{detail.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-[0.65rem] leading-relaxed text-warm-grey">
            Photography is illustrative and is not presented as a record of completed Vivek Ranganath commissions.
          </p>
        </div>
      </section>

      <section aria-labelledby="closing-title" className="relative bg-charcoal">
        <LandscapeImage
          src={images.closing}
          alt="Modern residence and garden landscape illuminated in the evening."
          sizes="100vw"
          className="aspect-[4/3] min-h-[32rem] md:aspect-[16/6] md:min-h-[34rem]"
          objectPosition="center 55%"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/50 to-charcoal/10" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[43rem] text-paper">
            <Eyebrow light>Art for the outdoors</Eyebrow>
            <h2 id="closing-title" className="mt-4 font-serif text-[clamp(2.9rem,6vw,5.5rem)] leading-[0.94] font-medium text-balance">
              Give every landscape a <span className="italic text-[#c49a6c]">point of meaning.</span>
            </h2>
            <p className="mt-5 max-w-[30rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Looking for sculpture or site-responsive artwork for a garden, campus or outdoor development?
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
