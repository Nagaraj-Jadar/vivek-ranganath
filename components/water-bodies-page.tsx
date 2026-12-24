import Image from 'next/image'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { ImageReveal } from './reveal'

type WaterImageProps = {
  src: string
  alt: string
  sizes: string
  className: string
  priority?: boolean
  objectPosition?: string
}

const resortPath = '/images/resorts/'
const sculpturePath = '/images/Sculptures/'
const residencePath = '/images/residences/'

const images = {
  hero: `${resortPath}featured-resort.jpg`,
  introduction: `${resortPath}nature-fountain.jpg`,
  reflecting: `${resortPath}resort-hero.jpg`,
  fountain: `${resortPath}collection-fountain.jpg`,
  pool: `${resortPath}sculpture-pool.jpg`,
  courtyard: `${resortPath}portfolio-courtyard.jpg`,
  lake: `${resortPath}nature-landscape.jpg`,
  garden: `${sculpturePath}Serene Terracotta Buddha Water Garden.png`,
  featured: `${resortPath}pool-sculpture.jpg`,
  featuredDetail: `${resortPath}featured-detail.jpg`,
  featuredContext: `${resortPath}sculpture-detail-stone.jpg`,
  banner: `${resortPath}portfolio-pool.jpg`,
  sculpture: `${resortPath}sculpture-pool.jpg`,
  sculptureDetail: `${sculpturePath}Stone Fish Sculpture Garden at Dusk.png`,
  sculptureContext: `${sculpturePath}Sculptural Face Planter in a Lush Garden.png`,
  stone: `${resortPath}material-stone.jpg`,
  bronze: `${resortPath}material-bronze.jpg`,
  waterWide: `${resortPath}resort-closing.jpg`,
  closing: `${residencePath}evening.jpg`,
} as const

const waterSpaces = [
  {
    title: 'Reflecting pools',
    description: 'Sculpture and surface work that amplify stillness and light.',
    image: images.reflecting,
    alt: 'Sculptural arch reflected in a quiet resort pool.',
  },
  {
    title: 'Fountains',
    description: 'Integrated artworks for movement, sound and social gathering.',
    image: images.fountain,
    alt: 'Sculpture rising from a garden fountain.',
  },
  {
    title: 'Pool landscapes',
    description: 'Landmark works that animate swimming and leisure settings.',
    image: images.pool,
    alt: 'Sculptural work beside a swimming pool in a tropical resort.',
  },
  {
    title: 'Water gardens',
    description: 'Compositions that bring planting, sculpture and water together.',
    image: images.courtyard,
    alt: 'Water garden courtyard with planting and calm architectural geometry.',
  },
  {
    title: 'Lakes & ponds',
    description: 'Permanent interventions responsive to scale and horizon.',
    image: images.lake,
    alt: 'Water, planting and resort architecture seen across a broad landscape.',
  },
  {
    title: 'Sacred water spaces',
    description: 'Quiet sculptures for contemplation and ritual settings.',
    image: images.garden,
    alt: 'Terracotta Buddha sculpture placed beside a planted water garden.',
  },
]

const materialDetails = [
  { image: images.stone, alt: 'Detailed carved stone surface with a natural finish.', caption: 'Stone · Timeless' },
  { image: images.bronze, alt: 'Bronze sculptural detail with a hand-finished patina.', caption: 'Bronze · Patina' },
  { image: images.featuredDetail, alt: 'Circular mosaic pattern set across a water-facing surface.', caption: 'Mosaic · Reflection' },
  { image: images.featuredContext, alt: 'Leaf motif carved in stone near a landscaped pool.', caption: 'Carving · Surface' },
]

function WaterImage({
  src,
  alt,
  sizes,
  className,
  priority = false,
  objectPosition = 'center',
}: WaterImageProps) {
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

export function WaterBodiesPage() {
  return (
    <>
      <section aria-labelledby="water-hero-title" className="bg-ivory pt-20">
        <div className="relative">
          <WaterImage
            src={images.hero}
            alt="Sculptural fountain and water garden surrounded by palms and planting."
            sizes="100vw"
            className="aspect-[4/3] min-h-[36rem] md:aspect-[16/7] md:min-h-[34rem]"
            priority
            objectPosition="center 55%"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/5 md:bg-gradient-to-r md:from-charcoal/75 md:via-charcoal/20 md:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-9 text-paper sm:px-10 md:inset-y-0 md:left-[6vw] md:flex md:w-[min(44vw,39rem)] md:flex-col md:justify-center md:px-0 md:pb-0">
            <Eyebrow light>Water bodies / Art at the water&apos;s edge</Eyebrow>
            <h1 id="water-hero-title" className="mt-5 max-w-[38rem] font-serif text-[clamp(2.8rem,6.4vw,5.5rem)] leading-[0.91] font-medium text-balance">
              Art in motion.<br />Shaped by <span className="italic text-[#c49a6c]">water.</span>
            </h1>
            <p className="mt-5 max-w-[32rem] text-sm leading-[1.7] font-medium text-paper/85 md:text-base">
              Sculptures, fountains and site-responsive installations created for pools, ponds, courtyards and water landscapes.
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
            <Eyebrow>The water experience</Eyebrow>
            <h2 id="experience-title" className="mt-3 max-w-[34rem] font-serif text-[clamp(2.5rem,4vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
              Stillness, reflection<br />and <span className="italic text-bronze">movement.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Water changes throughout the day. It reflects the sky, catches movement and carries sound. Art within or beside water becomes part of that rhythm, creating a landmark that feels alive and connected to place.
            </p>
          </div>
          <WaterImage
            src={images.introduction}
            alt="Fountain and reflecting water framed by palm trees at a tropical destination."
            sizes="(min-width: 768px) 58vw, 100vw"
            className="aspect-[4/3] md:col-span-7 md:col-start-6 md:row-start-1 md:aspect-[16/8]"
          />
        </div>
      </section>

      <section id="selected-work" aria-labelledby="spaces-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="grid gap-5 border-t border-charcoal/15 pt-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-7">
              <Eyebrow>Art around the water</Eyebrow>
              <h2 id="spaces-title" className="mt-3 max-w-[43rem] font-serif text-[clamp(2.45rem,4.2vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
                Every body of water<br className="hidden md:block" /> becomes a setting.
              </h2>
            </div>
            <p className="max-w-[29rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-4 md:col-start-9">
              Scale, viewing distance, water depth and environmental exposure guide each intervention, from intimate courtyard pools to expansive public lakes.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 border-b border-charcoal/15 pb-6 sm:grid-cols-3 md:gap-x-5 xl:grid-cols-6 xl:gap-x-4">
            {waterSpaces.map((space, index) => (
              <figure key={space.title} className="min-w-0">
                <WaterImage src={space.image} alt={space.alt} sizes="(min-width: 1280px) 15vw, (min-width: 640px) 30vw, 46vw" className="aspect-[4/3]" />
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
            <Eyebrow>01 / Featured water work</Eyebrow>
            <h2 id="featured-title" className="mt-3 font-serif text-[clamp(2.4rem,3.8vw,3.65rem)] leading-[0.96] font-medium text-charcoal">
              Sculpture becomes<br />a <span className="italic text-bronze">living reflection.</span>
            </h2>
            <p className="mt-4 max-w-[27rem] text-sm leading-relaxed font-medium text-charcoal/70">
              A sculptural form can be positioned to animate the water surface, hold a view across the pool and transform with changing daylight.
            </p>
            <a href="#sculpture" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View full project
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <WaterImage
            src={images.featured}
            alt="Figurative sculpture beside a pool framed by palms and ocean."
            sizes="(min-width: 768px) 42vw, 100vw"
            className="aspect-[4/3] md:col-span-5 md:aspect-[5/4]"
          />
          <div className="grid grid-cols-2 gap-3 md:col-span-3 md:grid-cols-1 md:gap-4">
            <WaterImage
              src={images.featuredDetail}
              alt="Intricate circular artwork with a finely detailed mosaic surface."
              sizes="(min-width: 768px) 24vw, 48vw"
              className="aspect-[4/3] md:aspect-[5/3]"
            />
            <WaterImage
              src={images.featuredContext}
              alt="Ancient leaf carving set against weathered natural stone."
              sizes="(min-width: 768px) 24vw, 48vw"
              className="aspect-[4/3] md:aspect-[5/3]"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-banner-title" className="relative bg-charcoal">
        <WaterImage
          src={images.banner}
          alt="Serene pool landscape reflecting palms and open sky."
          sizes="100vw"
          className="aspect-[4/3] min-h-[28rem] md:aspect-[16/6] md:min-h-[32rem]"
          objectPosition="center 42%"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/25 to-transparent" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[36rem] text-paper">
            <Eyebrow light>Art as</Eyebrow>
            <h2 id="experience-banner-title" className="mt-3 font-serif text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.9] font-medium">REFLECTION.</h2>
            <p className="mt-5 max-w-[27rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Art at the water&apos;s edge brings surface, depth and atmosphere into the same visual experience.
            </p>
          </div>
        </div>
      </section>

      <section id="sculpture" aria-labelledby="sculpture-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-6 md:grid-cols-12 md:items-end md:gap-5 md:px-10 xl:gap-6 xl:px-14">
          <WaterImage
            src={images.sculpture}
            alt="Sculptural landmark beside the water in a tropical garden."
            sizes="(min-width: 768px) 58vw, 100vw"
            className="aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-[16/10]"
          />
          <div className="md:col-span-5 md:col-start-8 md:row-start-1 md:pb-2">
            <Eyebrow>02 / Sculptural intervention</Eyebrow>
            <h2 id="sculpture-title" className="mt-3 font-serif text-[clamp(2.45rem,4vw,3.85rem)] leading-[0.96] font-medium text-charcoal">
              A focal point<br />through <span className="italic text-bronze">light and depth.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Sculptures are developed for visibility, durability and viewpoint, responding to reflections, changing water levels and the path of approaching visitors.
            </p>
            <a href="#art-nature" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View more work
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 md:col-span-5 md:col-start-8 md:row-start-2 md:gap-4">
            <WaterImage
              src={images.sculptureDetail}
              alt="Stone fish sculpture placed within a garden water setting."
              sizes="(min-width: 768px) 21vw, 48vw"
              className="aspect-[4/3] md:aspect-[5/3]"
            />
            <WaterImage
              src={images.sculptureContext}
              alt="Sculptural face planter integrated into lush garden planting."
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
              <Eyebrow>Art · Water · Light</Eyebrow>
              <h2 id="nature-title" className="mt-3 font-serif text-[clamp(2.5rem,4vw,3.9rem)] leading-[0.96] font-medium text-charcoal">
                When art meets<br />the element of water.
              </h2>
            </div>
            <p className="max-w-[32rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-5 md:col-start-8">
              Every intervention is informed by the surrounding environment, including light, scale, movement, planting and the character of the water itself.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
            <WaterImage src={images.featured} alt="Sculpture among palms beside reflective pool water." sizes="(min-width: 768px) 49vw, 100vw" className="col-span-2 aspect-[16/8] md:col-span-6 md:aspect-[16/9]" />
            <WaterImage src={images.fountain} alt="Garden fountain sculpture surrounded by planted landscape." sizes="(min-width: 768px) 23vw, 48vw" className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]" />
            <WaterImage src={images.garden} alt="Terracotta sculpture placed in a serene water garden." sizes="(min-width: 768px) 23vw, 48vw" className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]" />
            <WaterImage src={images.waterWide} alt="Broad tropical water landscape with pools, palms and architecture." sizes="100vw" className="col-span-2 aspect-[16/7] md:col-span-12 md:aspect-[16/5]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="craft-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="flex flex-col gap-4 border-t border-charcoal/15 pt-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Craft · Material · Place</Eyebrow>
              <h2 id="craft-title" className="mt-3 font-serif text-[clamp(2.3rem,3.7vw,3.5rem)] leading-[0.98] font-medium text-charcoal">
                Made for<br className="hidden md:block" /> water and weather.
              </h2>
            </div>
            <p className="max-w-[26rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Stone, bronze, metal and durable finishes are considered for permanence, maintenance and their response to reflected light and changing conditions.
            </p>
          </header>
          <div className="mt-6 grid grid-cols-2 gap-3 border-b border-charcoal/15 pb-5 sm:grid-cols-4 md:gap-4">
            {materialDetails.map((detail) => (
              <figure key={detail.caption} className="min-w-0">
                <WaterImage src={detail.image} alt={detail.alt} sizes="(min-width: 1280px) 22vw, (min-width: 640px) 24vw, 46vw" className="aspect-[4/5]" />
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
        <WaterImage
          src={images.closing}
          alt="Contemporary residence and garden landscape illuminated beside water in the evening."
          sizes="100vw"
          className="aspect-[4/3] min-h-[32rem] md:aspect-[16/6] md:min-h-[34rem]"
          objectPosition="center 55%"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/50 to-charcoal/10" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[43rem] text-paper">
            <Eyebrow light>Art for the water&apos;s edge</Eyebrow>
            <h2 id="closing-title" className="mt-4 font-serif text-[clamp(2.9rem,6vw,5.5rem)] leading-[0.94] font-medium text-balance">
              Create a water experience that <span className="italic text-[#c49a6c]">holds attention.</span>
            </h2>
            <p className="mt-5 max-w-[30rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Looking for sculpture or a site-specific water feature for a residence, resort or public landscape?
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
