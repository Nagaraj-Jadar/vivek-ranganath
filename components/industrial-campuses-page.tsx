import Image from 'next/image'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { ImageReveal } from './reveal'

type CampusImageProps = {
  src: string
  alt: string
  sizes: string
  className: string
  priority?: boolean
  objectPosition?: string
}

const corporatePath = '/images/corporate-lobbies/'
const sculpturePath = '/images/Sculptures/'
const worksPath = '/images/works/'

const images = {
  hero: `${corporatePath}campus-sculpture.jpg`,
  introduction: `${corporatePath}experience.jpg`,
  entrance: `${corporatePath}entrance-reception.jpg`,
  administration: `${corporatePath}lobby-hero.jpg`,
  factory: `${sculpturePath}Educational institution sculpture 2.png`,
  public: `${corporatePath}campus-sculpture.jpg`,
  atrium: `${corporatePath}atrium-installation.jpg`,
  landscape: `${sculpturePath}Bronze Foliage Sculpture at Industrial Campus.png`,
  featured: `${sculpturePath}Garden of Stone Figures sculptures.png`,
  featuredDetail: `${corporatePath}featured-detail.jpg`,
  featuredMaterial: `${corporatePath}featured-material.jpg`,
  banner: `${worksPath}project-02.png`,
  sculpture: `${sculpturePath}Golden Copper Spiral Sculpture in Modern Lobby.png`,
  sculptureDetail: `${corporatePath}sculpture-detail.jpg`,
  sculptureMetal: `${corporatePath}detail-metal-sculpture.jpg`,
  artAtrium: `${corporatePath}integration-atrium.jpg`,
  artFacade: `${corporatePath}architecture-integration.jpg`,
  artWall: `${corporatePath}detail-wall-art.jpg`,
  wide: `${worksPath}project-05.png`,
  detailMetal: `${corporatePath}detail-metal-texture.jpg`,
  detailPaint: `${corporatePath}detail-painted-surface.jpg`,
  detailRelief: `${corporatePath}detail-clay-relief.jpg`,
  detailCarving: `${corporatePath}detail-carved-wall.jpg`,
  closing: `${corporatePath}closing-lobby.jpg`,
} as const

const campusSpaces = [
  { title: 'Main entrances', description: 'Landmarks that establish arrival and organisational identity.', image: images.entrance, alt: 'Corporate entrance with contemporary artwork and a strong arrival threshold.' },
  { title: 'Administrative lobbies', description: 'Artwork that creates clarity and a professional welcome.', image: images.administration, alt: 'Administrative lobby with art integrated into a polished interior.' },
  { title: 'Factory & plant settings', description: 'Durable interventions that bring human scale to industrial spaces.', image: images.factory, alt: 'Sculptural artwork placed within an educational and industrial setting.' },
  { title: 'Public-facing areas', description: 'Works that orient visitors, employees and the wider community.', image: images.public, alt: 'Contemporary sculpture and public artwork beside an industrial campus.' },
  { title: 'Atriums & gathering points', description: 'Large-scale visual landmarks for shared movement.', image: images.atrium, alt: 'Suspended installation across a bright architectural atrium.' },
  { title: 'Landscape & hardscape', description: 'Outdoor sculpture shaped for permanence and changing light.', image: images.landscape, alt: 'Bronze foliage sculpture placed within an industrial campus landscape.' },
]

const materialDetails = [
  { image: images.detailMetal, alt: 'Close detail of a durable textured metal surface.', caption: 'Metal · Endurance' },
  { image: images.detailPaint, alt: 'Large painted surface with expressive contemporary detail.', caption: 'Paint · Identity' },
  { image: images.detailRelief, alt: 'Architectural relief surface with tactile form.', caption: 'Relief · Surface' },
  { image: images.detailCarving, alt: 'Carved wall surface with strong rhythm and shadow.', caption: 'Stone · Permanence' },
]

function CampusImage({ src, alt, sizes, className, priority = false, objectPosition = 'center' }: CampusImageProps) {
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

export function IndustrialCampusesPage() {
  return (
    <>
      <section aria-labelledby="industrial-hero-title" className="bg-ivory pt-20">
        <div className="relative">
          <CampusImage
            src={images.hero}
            alt="Public sculpture set beside a large modern industrial campus."
            sizes="100vw"
            className="aspect-[4/3] min-h-[36rem] md:aspect-[16/7] md:min-h-[34rem]"
            priority
            objectPosition="center 50%"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/5 md:bg-gradient-to-r md:from-charcoal/75 md:via-charcoal/20 md:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-9 text-paper sm:px-10 md:inset-y-0 md:left-[6vw] md:flex md:w-[min(44vw,39rem)] md:flex-col md:justify-center md:px-0 md:pb-0">
            <Eyebrow light>Industrial campuses / Art at a monumental scale</Eyebrow>
            <h1 id="industrial-hero-title" className="mt-5 max-w-[38rem] font-serif text-[clamp(2.8rem,6.4vw,5.5rem)] leading-[0.91] font-medium text-balance">
              Art that brings<br />human scale to <span className="italic text-[#c49a6c]">industry.</span>
            </h1>
            <p className="mt-5 max-w-[32rem] text-sm leading-[1.7] font-medium text-paper/85 md:text-base">
              Monumental sculptures, site-specific murals and durable installations created for factories, logistics centres and industrial campuses.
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
            <Eyebrow>The industrial experience</Eyebrow>
            <h2 id="experience-title" className="mt-3 max-w-[34rem] font-serif text-[clamp(2.5rem,4vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
              Built for purpose.<br />Made for <span className="italic text-bronze">meaning.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Industrial campuses combine infrastructure, logistics and people at a significant scale. Art can humanise the environment, strengthen identity and create landmarks for communities that work, move and gather there.
            </p>
          </div>
          <CampusImage src={images.introduction} alt="Commercial campus interior with clear circulation, artwork and generous scale." sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] md:col-span-7 md:col-start-6 md:row-start-1 md:aspect-[16/8]" />
        </div>
      </section>

      <section id="selected-work" aria-labelledby="spaces-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="grid gap-5 border-t border-charcoal/15 pt-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-7">
              <Eyebrow>Art across the campus</Eyebrow>
              <h2 id="spaces-title" className="mt-3 max-w-[43rem] font-serif text-[clamp(2.45rem,4.2vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
                One landmark.<br className="hidden md:block" /> A connected environment.
              </h2>
            </div>
            <p className="max-w-[29rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-4 md:col-start-9">
              From the entrance to the factory edge, an integrated artwork approach creates orientation, identity and moments of connection across a large industrial site.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 border-b border-charcoal/15 pb-6 sm:grid-cols-3 md:gap-x-5 xl:grid-cols-6 xl:gap-x-4">
            {campusSpaces.map((space, index) => (
              <figure key={space.title} className="min-w-0">
                <CampusImage src={space.image} alt={space.alt} sizes="(min-width: 1280px) 15vw, (min-width: 640px) 30vw, 46vw" className="aspect-[4/3]" />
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
            <Eyebrow>01 / Featured campus</Eyebrow>
            <h2 id="featured-title" className="mt-3 font-serif text-[clamp(2.4rem,3.8vw,3.65rem)] leading-[0.96] font-medium text-charcoal">
              A landmark with<br />a <span className="italic text-bronze">shared identity.</span>
            </h2>
            <p className="mt-4 max-w-[27rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Large-scale sculpture can give an industrial campus a recognisable image, a meeting point and a place within the wider public landscape.
            </p>
            <a href="#sculpture" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View full project
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <CampusImage src={images.featured} alt="Stone figure sculptures arranged across a landscaped outdoor setting." sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[4/3] md:col-span-5 md:aspect-[5/4]" />
          <div className="grid grid-cols-2 gap-3 md:col-span-3 md:grid-cols-1 md:gap-4">
            <CampusImage src={images.featuredDetail} alt="Detailed view of a contemporary public artwork." sizes="(min-width: 768px) 24vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
            <CampusImage src={images.featuredMaterial} alt="Architectural material surface for a large public setting." sizes="(min-width: 768px) 24vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-banner-title" className="relative bg-charcoal">
        <CampusImage src={images.banner} alt="Industrial campus development presented in a broad architectural view." sizes="100vw" className="aspect-[4/3] min-h-[28rem] md:aspect-[16/6] md:min-h-[32rem]" objectPosition="center 42%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/25 to-transparent" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[36rem] text-paper">
            <Eyebrow light>Art as</Eyebrow>
            <h2 id="experience-banner-title" className="mt-3 font-serif text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.9] font-medium">IDENTITY.</h2>
            <p className="mt-5 max-w-[27rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Public art can express the values of an organisation, create recognition and make an industrial environment feel purposeful and human.
            </p>
          </div>
        </div>
      </section>

      <section id="sculpture" aria-labelledby="sculpture-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-6 md:grid-cols-12 md:items-end md:gap-5 md:px-10 xl:gap-6 xl:px-14">
          <CampusImage src={images.sculpture} alt="Large sculptural form placed within a modern industrial setting." sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-[16/10]" />
          <div className="md:col-span-5 md:col-start-8 md:row-start-1 md:pb-2">
            <Eyebrow>02 / Monumental intervention</Eyebrow>
            <h2 id="sculpture-title" className="mt-3 font-serif text-[clamp(2.45rem,4vw,3.85rem)] leading-[0.96] font-medium text-charcoal">
              Scale creates<br />a <span className="italic text-bronze">point of recognition.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Monumental sculpture gives large infrastructure a centre of gravity, helping visitors navigate the site and giving employees a shared symbol of identity.
            </p>
            <a href="#art-nature" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View more work
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 md:col-span-5 md:col-start-8 md:row-start-2 md:gap-4">
            <CampusImage src={images.sculptureDetail} alt="Detailed sculptural form in a campus setting." sizes="(min-width: 768px) 21vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
            <CampusImage src={images.sculptureMetal} alt="Durable metal sculpture detail with patina and surface texture." sizes="(min-width: 768px) 21vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
          </div>
        </div>
      </section>

      <section id="art-nature" aria-labelledby="integration-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="grid gap-5 border-t border-charcoal/15 pt-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-6">
              <Eyebrow>Art · Architecture · Community</Eyebrow>
              <h2 id="integration-title" className="mt-3 font-serif text-[clamp(2.5rem,4vw,3.9rem)] leading-[0.96] font-medium text-charcoal">
                When infrastructure<br />becomes a place.
              </h2>
            </div>
            <p className="max-w-[32rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-5 md:col-start-8">
              Industrial landscapes are shaped by logistics and movement. Art can respond to these conditions, creating clear visual moments for arrival, pause and gathering.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
            <CampusImage src={images.artAtrium} alt="Large artwork integrated through an industrial atrium." sizes="(min-width: 768px) 49vw, 100vw" className="col-span-2 aspect-[16/8] md:col-span-6 md:aspect-[16/9]" />
            <CampusImage src={images.artFacade} alt="Artwork integrated with the facade of an industrial building." sizes="(min-width: 768px) 23vw, 48vw" className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]" />
            <CampusImage src={images.artWall} alt="Wall artwork integrated into a shared campus setting." sizes="(min-width: 768px) 23vw, 48vw" className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]" />
            <CampusImage src={images.wide} alt="Wide industrial development view with integrated public art and architecture." sizes="100vw" className="col-span-2 aspect-[16/7] md:col-span-12 md:aspect-[16/5]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="craft-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="flex flex-col gap-4 border-t border-charcoal/15 pt-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Craft · Material · Permanence</Eyebrow>
              <h2 id="craft-title" className="mt-3 font-serif text-[clamp(2.3rem,3.7vw,3.5rem)] leading-[0.98] font-medium text-charcoal">
                Made for scale,<br className="hidden md:block" /> built for permanence.
              </h2>
            </div>
            <p className="max-w-[26rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Material, engineering and finish are considered alongside wind, weather, maintenance and the everyday demands of a large operational site.
            </p>
          </header>
          <div className="mt-6 grid grid-cols-2 gap-3 border-b border-charcoal/15 pb-5 sm:grid-cols-4 md:gap-4">
            {materialDetails.map((detail) => (
              <figure key={detail.caption} className="min-w-0">
                <CampusImage src={detail.image} alt={detail.alt} sizes="(min-width: 1280px) 22vw, (min-width: 640px) 24vw, 46vw" className="aspect-[4/5]" />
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
        <CampusImage src={images.closing} alt="Contemporary campus lobby illuminated with artwork and architectural detail." sizes="100vw" className="aspect-[4/3] min-h-[32rem] md:aspect-[16/6] md:min-h-[34rem]" objectPosition="center 55%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/50 to-charcoal/10" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[43rem] text-paper">
            <Eyebrow light>Art for the working landscape</Eyebrow>
            <h2 id="closing-title" className="mt-4 font-serif text-[clamp(2.9rem,6vw,5.5rem)] leading-[0.94] font-medium text-balance">
              Create an industrial place people <span className="italic text-[#c49a6c]">recognise and remember.</span>
            </h2>
            <p className="mt-5 max-w-[30rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Looking for public art or monumental sculpture for an industrial campus or operational site?
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
