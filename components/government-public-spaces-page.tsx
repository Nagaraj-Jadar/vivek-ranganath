import Image from 'next/image'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { ImageReveal } from './reveal'

type PublicImageProps = {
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
  hero: `${sculpturePath}Educational institution sculpture 2.png`,
  introduction: `${corporatePath}experience.jpg`,
  civic: `${corporatePath}campus-sculpture.jpg`,
  plaza: `${sculpturePath}Garden of Stone Figures sculptures.png`,
  institution: `${corporatePath}entrance-reception.jpg`,
  memorial: `${sculpturePath}lady with the bird final pic.png`,
  community: `${corporatePath}lounge-art.jpg`,
  streetscape: `${corporatePath}architecture-integration.jpg`,
  featured: `${sculpturePath}Bronze Foliage Sculpture at Industrial Campus.png`,
  featuredDetail: `${corporatePath}featured-detail.jpg`,
  featuredMaterial: `${corporatePath}featured-material.jpg`,
  banner: `${worksPath}project-06.png`,
  sculpture: `${sculpturePath}Golden Copper Spiral Sculpture in Modern Lobby.png`,
  sculptureDetail: `${corporatePath}sculpture-detail.jpg`,
  sculptureMetal: `${corporatePath}detail-metal-sculpture.jpg`,
  artAtrium: `${corporatePath}integration-atrium.jpg`,
  artFacade: `${corporatePath}architecture-integration.jpg`,
  artWall: `${corporatePath}detail-wall-art.jpg`,
  wide: `${worksPath}project-04.png`,
  detailMetal: `${corporatePath}detail-metal-texture.jpg`,
  detailPaint: `${corporatePath}detail-painted-surface.jpg`,
  detailRelief: `${corporatePath}detail-clay-relief.jpg`,
  detailCarving: `${corporatePath}detail-carved-wall.jpg`,
  closing: `${corporatePath}closing-lobby.jpg`,
} as const

const publicSpaces = [
  { title: 'Civic buildings', description: 'Public-facing artworks that express institutional identity.', image: images.civic, alt: 'Sculpture and public art beside a contemporary civic building.' },
  { title: 'Plazas & squares', description: 'Landmarks that organise gathering and shared movement.', image: images.plaza, alt: 'Stone figures arranged across an open public landscape.' },
  { title: 'Institutional entrances', description: 'Artwork that welcomes visitors and communicates purpose.', image: images.institution, alt: 'Contemporary institutional entrance with integrated public art.' },
  { title: 'Memorial spaces', description: 'Contemplative works shaped for meaning and remembrance.', image: images.memorial, alt: 'Figurative artwork within a landscaped public setting.' },
  { title: 'Community centres', description: 'Accessible artworks that encourage participation and connection.', image: images.community, alt: 'Open public lounge with art, planting and community seating.' },
  { title: 'Streetscapes', description: 'Durable interventions that bring culture into daily movement.', image: images.streetscape, alt: 'Architectural facade integrated with public-facing artwork.' },
]

const materialDetails = [
  { image: images.detailMetal, alt: 'Close detail of a durable public sculpture in metal.', caption: 'Metal · Endurance' },
  { image: images.detailPaint, alt: 'Large painted public surface with expressive detail.', caption: 'Paint · Identity' },
  { image: images.detailRelief, alt: 'Sculptural relief surface shaped for public architecture.', caption: 'Relief · Surface' },
  { image: images.detailCarving, alt: 'Carved public surface with rhythm, texture and shadow.', caption: 'Stone · Permanence' },
]

function PublicImage({ src, alt, sizes, className, priority = false, objectPosition = 'center' }: PublicImageProps) {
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

export function GovernmentPublicSpacesPage() {
  return (
    <>
      <section aria-labelledby="public-hero-title" className="bg-ivory pt-20">
        <div className="relative">
          <PublicImage
            src={images.hero}
            alt="Monumental public sculpture placed within an institutional outdoor setting."
            sizes="100vw"
            className="aspect-[4/3] min-h-[36rem] md:aspect-[16/7] md:min-h-[34rem]"
            priority
            objectPosition="center 50%"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/5 md:bg-gradient-to-r md:from-charcoal/75 md:via-charcoal/20 md:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-9 text-paper sm:px-10 md:inset-y-0 md:left-[6vw] md:flex md:w-[min(44vw,39rem)] md:flex-col md:justify-center md:px-0 md:pb-0">
            <Eyebrow light>Government / Public spaces / Art for the community</Eyebrow>
            <h1 id="public-hero-title" className="mt-5 max-w-[38rem] font-serif text-[clamp(2.8rem,6.4vw,5.5rem)] leading-[0.91] font-medium text-balance">
              Art that belongs<br />to <span className="italic text-[#c49a6c]">everyone.</span>
            </h1>
            <p className="mt-5 max-w-[32rem] text-sm leading-[1.7] font-medium text-paper/85 md:text-base">
              Public sculptures, monuments and site-specific installations created for civic buildings, open spaces, institutions and communities.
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
            <Eyebrow>The civic experience</Eyebrow>
            <h2 id="experience-title" className="mt-3 max-w-[34rem] font-serif text-[clamp(2.5rem,4vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
              Shared spaces become<br />places through <span className="italic text-bronze">meaning.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Public art gives a community a visible point of connection. It can commemorate, orient, invite reflection and create a sense of belonging across generations and everyday life.
            </p>
          </div>
          <PublicImage src={images.introduction} alt="Public building lobby with sculpture, artwork and generous community circulation." sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] md:col-span-7 md:col-start-6 md:row-start-1 md:aspect-[16/8]" />
        </div>
      </section>

      <section id="selected-work" aria-labelledby="spaces-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="grid gap-5 border-t border-charcoal/15 pt-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-7">
              <Eyebrow>Art across public life</Eyebrow>
              <h2 id="spaces-title" className="mt-3 max-w-[43rem] font-serif text-[clamp(2.45rem,4.2vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
                One city.<br className="hidden md:block" /> Many shared moments.
              </h2>
            </div>
            <p className="max-w-[29rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-4 md:col-start-9">
              From civic thresholds and memorial gardens to open squares and streets, public art can give the community memorable points of orientation and pause.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 border-b border-charcoal/15 pb-6 sm:grid-cols-3 md:gap-x-5 xl:grid-cols-6 xl:gap-x-4">
            {publicSpaces.map((space, index) => (
              <figure key={space.title} className="min-w-0">
                <PublicImage src={space.image} alt={space.alt} sizes="(min-width: 1280px) 15vw, (min-width: 640px) 30vw, 46vw" className="aspect-[4/3]" />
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
            <Eyebrow>01 / Featured public work</Eyebrow>
            <h2 id="featured-title" className="mt-3 font-serif text-[clamp(2.4rem,3.8vw,3.65rem)] leading-[0.96] font-medium text-charcoal">
              A landmark that<br />creates <span className="italic text-bronze">shared memory.</span>
            </h2>
            <p className="mt-4 max-w-[27rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Public sculpture can give a place a recognisable image, a meeting point and a lasting relationship with the community and its history.
            </p>
            <a href="#sculpture" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View full project
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <PublicImage src={images.featured} alt="Outdoor public sculpture integrated within a landscaped civic campus." sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[4/3] md:col-span-5 md:aspect-[5/4]" />
          <div className="grid grid-cols-2 gap-3 md:col-span-3 md:grid-cols-1 md:gap-4">
            <PublicImage src={images.featuredDetail} alt="Detailed public artwork view showing scale and surface." sizes="(min-width: 768px) 24vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
            <PublicImage src={images.featuredMaterial} alt="Public installation material detail integrated into architecture." sizes="(min-width: 768px) 24vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-banner-title" className="relative bg-charcoal">
        <PublicImage src={images.banner} alt="Public development and civic landscape presented as a shared setting." sizes="100vw" className="aspect-[4/3] min-h-[28rem] md:aspect-[16/6] md:min-h-[32rem]" objectPosition="center 42%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/25 to-transparent" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[36rem] text-paper">
            <Eyebrow light>Art as</Eyebrow>
            <h2 id="experience-banner-title" className="mt-3 font-serif text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.9] font-medium">BELONGING.</h2>
            <p className="mt-5 max-w-[27rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Public art gives people a reason to look, gather and connect, transforming everyday infrastructure into part of civic life.
            </p>
          </div>
        </div>
      </section>

      <section id="sculpture" aria-labelledby="sculpture-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-6 md:grid-cols-12 md:items-end md:gap-5 md:px-10 xl:gap-6 xl:px-14">
          <PublicImage src={images.sculpture} alt="Monumental sculptural work placed within a public environment." sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-[16/10]" />
          <div className="md:col-span-5 md:col-start-8 md:row-start-1 md:pb-2">
            <Eyebrow>02 / Monumental intervention</Eyebrow>
            <h2 id="sculpture-title" className="mt-3 font-serif text-[clamp(2.45rem,4vw,3.85rem)] leading-[0.96] font-medium text-charcoal">
              Sculpture creates<br />a <span className="italic text-bronze">place in common.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              A civic sculpture can provide orientation and identity while creating a place for memory, celebration, conversation and rest.
            </p>
            <a href="#art-nature" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View more work
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 md:col-span-5 md:col-start-8 md:row-start-2 md:gap-4">
            <PublicImage src={images.sculptureDetail} alt="Detailed public sculpture form in an outdoor setting." sizes="(min-width: 768px) 21vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
            <PublicImage src={images.sculptureMetal} alt="Patinated metal detail on a public sculpture." sizes="(min-width: 768px) 21vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
          </div>
        </div>
      </section>

      <section id="art-nature" aria-labelledby="integration-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="grid gap-5 border-t border-charcoal/15 pt-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-6">
              <Eyebrow>Art · Architecture · Community</Eyebrow>
              <h2 id="integration-title" className="mt-3 font-serif text-[clamp(2.5rem,4vw,3.9rem)] leading-[0.96] font-medium text-charcoal">
                When public space<br />becomes a shared place.
              </h2>
            </div>
            <p className="max-w-[32rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-5 md:col-start-8">
              Public art responds to scale, history and movement, creating a meaningful relationship with architecture, landscape and the people who use the space every day.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
            <PublicImage src={images.artAtrium} alt="Large public artwork integrated through an architectural atrium." sizes="(min-width: 768px) 49vw, 100vw" className="col-span-2 aspect-[16/8] md:col-span-6 md:aspect-[16/9]" />
            <PublicImage src={images.artFacade} alt="Public artwork integrated with civic architecture." sizes="(min-width: 768px) 23vw, 48vw" className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]" />
            <PublicImage src={images.artWall} alt="Wall artwork integrated into a shared public setting." sizes="(min-width: 768px) 23vw, 48vw" className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]" />
            <PublicImage src={images.wide} alt="Wide public development view with integrated art and architecture." sizes="100vw" className="col-span-2 aspect-[16/7] md:col-span-12 md:aspect-[16/5]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="craft-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="flex flex-col gap-4 border-t border-charcoal/15 pt-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Craft · Material · Legacy</Eyebrow>
              <h2 id="craft-title" className="mt-3 font-serif text-[clamp(2.3rem,3.7vw,3.5rem)] leading-[0.98] font-medium text-charcoal">
                Made to endure,<br className="hidden md:block" /> open to all.
              </h2>
            </div>
            <p className="max-w-[26rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Scale, engineering and material are considered for public access, durability, weather exposure and long-term maintenance.
            </p>
          </header>
          <div className="mt-6 grid grid-cols-2 gap-3 border-b border-charcoal/15 pb-5 sm:grid-cols-4 md:gap-4">
            {materialDetails.map((detail) => (
              <figure key={detail.caption} className="min-w-0">
                <PublicImage src={detail.image} alt={detail.alt} sizes="(min-width: 1280px) 22vw, (min-width: 640px) 24vw, 46vw" className="aspect-[4/5]" />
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
        <PublicImage src={images.closing} alt="Public-facing civic lobby illuminated with artwork and architectural detail." sizes="100vw" className="aspect-[4/3] min-h-[32rem] md:aspect-[16/6] md:min-h-[34rem]" objectPosition="center 55%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/50 to-charcoal/10" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[43rem] text-paper">
            <Eyebrow light>Art for civic life</Eyebrow>
            <h2 id="closing-title" className="mt-4 font-serif text-[clamp(2.9rem,6vw,5.5rem)] leading-[0.94] font-medium text-balance">
              Create a public place people <span className="italic text-[#c49a6c]">carry with them.</span>
            </h2>
            <p className="mt-5 max-w-[30rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Looking for public art, monuments or site-responsive artwork for a civic or community project?
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
