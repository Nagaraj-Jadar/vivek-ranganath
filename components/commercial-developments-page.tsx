import Image from 'next/image'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { ImageReveal } from './reveal'

type DevelopmentImageProps = {
  src: string
  alt: string
  sizes: string
  className: string
  priority?: boolean
  objectPosition?: string
}

const corporatePath = '/images/corporate-lobbies/'
const worksPath = '/images/works/'
const sculpturePath = '/images/Sculptures/'

const images = {
  hero: `${corporatePath}lobby-hero.jpg`,
  introduction: `${corporatePath}experience.jpg`,
  entrance: `${corporatePath}entrance-reception.jpg`,
  retail: `${corporatePath}lounge-art.jpg`,
  workplace: `${corporatePath}meeting-art.jpg`,
  public: `${corporatePath}campus-sculpture.jpg`,
  atrium: `${corporatePath}atrium-installation.jpg`,
  pedestrian: `${corporatePath}corridor-art.jpg`,
  featured: `${corporatePath}featured-lobby.jpg`,
  featuredDetail: `${corporatePath}featured-detail.jpg`,
  featuredMaterial: `${corporatePath}featured-material.jpg`,
  banner: `${worksPath}project-03.png`,
  sculpture: `${corporatePath}sculpture-space.jpg`,
  sculptureDetail: `${corporatePath}sculpture-detail.jpg`,
  sculptureMetal: `${corporatePath}sculpture-detail-metal.jpg`,
  artAtrium: `${corporatePath}integration-atrium.jpg`,
  artFacade: `${corporatePath}architecture-integration.jpg`,
  artWall: `${corporatePath}detail-wall-art.jpg`,
  wide: `${worksPath}project-01.png`,
  detailMetal: `${corporatePath}detail-metal-sculpture.jpg`,
  detailPaint: `${corporatePath}detail-painted-surface.jpg`,
  detailRelief: `${corporatePath}detail-clay-relief.jpg`,
  detailCarving: `${corporatePath}detail-carved-wall.jpg`,
  closing: `${corporatePath}closing-lobby.jpg`,
  sculptureCampus: `${sculpturePath}Bronze Foliage Sculpture at Industrial Campus.png`,
} as const

const developmentSpaces = [
  { title: 'Arrivals & reception', description: 'Signature art that establishes identity from the first encounter.', image: images.entrance, alt: 'Contemporary commercial lobby with a large artwork and sculptural reception.' },
  { title: 'Retail & social areas', description: 'Expressive installations that encourage pause and discovery.', image: images.retail, alt: 'Art-led commercial lounge with planting and considered visitor seating.' },
  { title: 'Workplace & office', description: 'Focused works that support culture, identity and performance.', image: images.workplace, alt: 'Commercial meeting space with contemporary botanical artwork.' },
  { title: 'Public realms', description: 'Outdoor sculpture and landmarks for shared civic space.', image: images.public, alt: 'Public sculpture set beside a modern commercial campus.' },
  { title: 'Atriums & galleries', description: 'Large-scale interventions visible across several levels.', image: images.atrium, alt: 'Suspended installation rising through a bright commercial atrium.' },
  { title: 'Pedestrian routes', description: 'Visual moments that orient and connect moving audiences.', image: images.pedestrian, alt: 'Geometric artwork integrated along a commercial corridor.' },
]

const materialDetails = [
  { image: images.detailMetal, alt: 'Close detail of a polished metal sculptural surface.', caption: 'Metal · Form' },
  { image: images.detailPaint, alt: 'Layered painted surface with expressive contemporary gesture.', caption: 'Paint · Gesture' },
  { image: images.detailRelief, alt: 'Modeled clay relief with a tactile architectural surface.', caption: 'Relief · Surface' },
  { image: images.detailCarving, alt: 'Carved wall with rhythmic material and shadow.', caption: 'Carving · Rhythm' },
]

function DevelopmentImage({ src, alt, sizes, className, priority = false, objectPosition = 'center' }: DevelopmentImageProps) {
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

export function CommercialDevelopmentsPage() {
  return (
    <>
      <section aria-labelledby="commercial-hero-title" className="bg-ivory pt-20">
        <div className="relative">
          <DevelopmentImage
            src={images.hero}
            alt="Art-led commercial lobby and modern workplace arrival."
            sizes="100vw"
            className="aspect-[4/3] min-h-[36rem] md:aspect-[16/7] md:min-h-[34rem]"
            priority
            objectPosition="center 50%"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/5 md:bg-gradient-to-r md:from-charcoal/75 md:via-charcoal/20 md:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-9 text-paper sm:px-10 md:inset-y-0 md:left-[6vw] md:flex md:w-[min(44vw,39rem)] md:flex-col md:justify-center md:px-0 md:pb-0">
            <Eyebrow light>Commercial developments / Art for shared places</Eyebrow>
            <h1 id="commercial-hero-title" className="mt-5 max-w-[38rem] font-serif text-[clamp(2.8rem,6.4vw,5.5rem)] leading-[0.91] font-medium text-balance">
              Art that gives<br />development a <span className="italic text-[#c49a6c]">sense of place.</span>
            </h1>
            <p className="mt-5 max-w-[32rem] text-sm leading-[1.7] font-medium text-paper/85 md:text-base">
              Public art, murals and site-responsive installations created to establish identity across commercial, mixed-use and workplace environments.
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
            <Eyebrow>The development experience</Eyebrow>
            <h2 id="experience-title" className="mt-3 max-w-[34rem] font-serif text-[clamp(2.5rem,4vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
              Buildings become<br />destinations through <span className="italic text-bronze">experience.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              A commercial development is experienced by employees, residents, visitors and the wider community. Art can unify its parts, strengthen wayfinding and give the place a memorable public identity.
            </p>
          </div>
          <DevelopmentImage src={images.introduction} alt="A bright workplace lobby with art, planting and open architectural circulation." sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] md:col-span-7 md:col-start-6 md:row-start-1 md:aspect-[16/8]" />
        </div>
      </section>

      <section id="selected-work" aria-labelledby="spaces-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="grid gap-5 border-t border-charcoal/15 pt-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-7">
              <Eyebrow>Art across the development</Eyebrow>
              <h2 id="spaces-title" className="mt-3 max-w-[43rem] font-serif text-[clamp(2.45rem,4.2vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
                One identity.<br className="hidden md:block" /> Many experiences.
              </h2>
            </div>
            <p className="max-w-[29rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-4 md:col-start-9">
              From arrival and retail to workplace and public space, an integrated artwork approach creates coherence across the full development.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 border-b border-charcoal/15 pb-6 sm:grid-cols-3 md:gap-x-5 xl:grid-cols-6 xl:gap-x-4">
            {developmentSpaces.map((space, index) => (
              <figure key={space.title} className="min-w-0">
                <DevelopmentImage src={space.image} alt={space.alt} sizes="(min-width: 1280px) 15vw, (min-width: 640px) 30vw, 46vw" className="aspect-[4/3]" />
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
            <Eyebrow>01 / Featured development</Eyebrow>
            <h2 id="featured-title" className="mt-3 font-serif text-[clamp(2.4rem,3.8vw,3.65rem)] leading-[0.96] font-medium text-charcoal">
              Architecture with<br />a <span className="italic text-bronze">recognisable identity.</span>
            </h2>
            <p className="mt-4 max-w-[27rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Large-scale artistic compositions bring material, architecture and brand character together, creating a landmark for the people who use the place every day.
            </p>
            <a href="#sculpture" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View full project
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <DevelopmentImage src={images.featured} alt="A landmark artwork integrated into a contemporary commercial lobby." sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[4/3] md:col-span-5 md:aspect-[5/4]" />
          <div className="grid grid-cols-2 gap-3 md:col-span-3 md:grid-cols-1 md:gap-4">
            <DevelopmentImage src={images.featuredDetail} alt="Detailed view of a contemporary wall artwork." sizes="(min-width: 768px) 24vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
            <DevelopmentImage src={images.featuredMaterial} alt="Material surface detail from an integrated commercial installation." sizes="(min-width: 768px) 24vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-banner-title" className="relative bg-charcoal">
        <DevelopmentImage src={images.banner} alt="Contemporary commercial project presented as a complete public setting." sizes="100vw" className="aspect-[4/3] min-h-[28rem] md:aspect-[16/6] md:min-h-[32rem]" objectPosition="center 42%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/25 to-transparent" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[36rem] text-paper">
            <Eyebrow light>Art as</Eyebrow>
            <h2 id="experience-banner-title" className="mt-3 font-serif text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.9] font-medium">IDENTITY.</h2>
            <p className="mt-5 max-w-[27rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Art can express the values of a development, create recognition and make an everyday environment feel culturally significant.
            </p>
          </div>
        </div>
      </section>

      <section id="sculpture" aria-labelledby="sculpture-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-6 md:grid-cols-12 md:items-end md:gap-5 md:px-10 xl:gap-6 xl:px-14">
          <DevelopmentImage src={images.sculpture} alt="Sculptural focal point within a contemporary commercial interior." sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-[16/10]" />
          <div className="md:col-span-5 md:col-start-8 md:row-start-1 md:pb-2">
            <Eyebrow>02 / Sculptural intervention</Eyebrow>
            <h2 id="sculpture-title" className="mt-3 font-serif text-[clamp(2.45rem,4vw,3.85rem)] leading-[0.96] font-medium text-charcoal">
              Sculpture creates<br />a <span className="italic text-bronze">shared landmark.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              A memorable sculpture can give a development a natural meeting point, orient visitors and provide a distinct image across marketing and daily use.
            </p>
            <a href="#art-nature" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View more work
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 md:col-span-5 md:col-start-8 md:row-start-2 md:gap-4">
            <DevelopmentImage src={images.sculptureDetail} alt="Detailed view of a sculptural metal form." sizes="(min-width: 768px) 21vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
            <DevelopmentImage src={images.sculptureMetal} alt="Close detail of crafted metal surface and patina." sizes="(min-width: 768px) 21vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
          </div>
        </div>
      </section>

      <section id="art-nature" aria-labelledby="integration-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="grid gap-5 border-t border-charcoal/15 pt-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-6">
              <Eyebrow>Art · Architecture · Community</Eyebrow>
              <h2 id="integration-title" className="mt-3 font-serif text-[clamp(2.5rem,4vw,3.9rem)] leading-[0.96] font-medium text-charcoal">
                When art becomes<br />part of the place.
              </h2>
            </div>
            <p className="max-w-[32rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-5 md:col-start-8">
              Successful public art responds to scale, circulation and the development&apos;s wider context, creating a meaningful relationship with architecture and community.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
            <DevelopmentImage src={images.artAtrium} alt="Large installation integrated through a commercial atrium." sizes="(min-width: 768px) 49vw, 100vw" className="col-span-2 aspect-[16/8] md:col-span-6 md:aspect-[16/9]" />
            <DevelopmentImage src={images.artFacade} alt="Contemporary artwork integrated with commercial architecture." sizes="(min-width: 768px) 23vw, 48vw" className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]" />
            <DevelopmentImage src={images.artWall} alt="Wall artwork integrated into a shared commercial setting." sizes="(min-width: 768px) 23vw, 48vw" className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]" />
            <DevelopmentImage src={images.wide} alt="Wide commercial development view with integrated public art and architecture." sizes="100vw" className="col-span-2 aspect-[16/7] md:col-span-12 md:aspect-[16/5]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="craft-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="flex flex-col gap-4 border-t border-charcoal/15 pt-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Craft · Material · Community</Eyebrow>
              <h2 id="craft-title" className="mt-3 font-serif text-[clamp(2.3rem,3.7vw,3.5rem)] leading-[0.98] font-medium text-charcoal">
                Made to belong<br className="hidden md:block" /> to the development.
              </h2>
            </div>
            <p className="max-w-[26rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Scale, durability and finish are considered alongside architecture, public use and long-term maintenance.
            </p>
          </header>
          <div className="mt-6 grid grid-cols-2 gap-3 border-b border-charcoal/15 pb-5 sm:grid-cols-4 md:gap-4">
            {materialDetails.map((detail) => (
              <figure key={detail.caption} className="min-w-0">
                <DevelopmentImage src={detail.image} alt={detail.alt} sizes="(min-width: 1280px) 22vw, (min-width: 640px) 24vw, 46vw" className="aspect-[4/5]" />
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
        <DevelopmentImage src={images.closing} alt="Contemporary commercial lobby illuminated with artwork and architectural detail." sizes="100vw" className="aspect-[4/3] min-h-[32rem] md:aspect-[16/6] md:min-h-[34rem]" objectPosition="center 55%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/50 to-charcoal/10" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[43rem] text-paper">
            <Eyebrow light>Art for the built environment</Eyebrow>
            <h2 id="closing-title" className="mt-4 font-serif text-[clamp(2.9rem,6vw,5.5rem)] leading-[0.94] font-medium text-balance">
              Create a development people <span className="italic text-[#c49a6c]">recognise and remember.</span>
            </h2>
            <p className="mt-5 max-w-[30rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Looking for public art or site-responsive artwork for a commercial or mixed-use development?
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
