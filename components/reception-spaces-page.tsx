import Image from 'next/image'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { ImageReveal } from './reveal'

type ReceptionImageProps = {
  src: string
  alt: string
  sizes: string
  className: string
  priority?: boolean
  objectPosition?: string
}

const hotelPath = '/images/hotel-lobbies/'
const corporatePath = '/images/corporate-lobbies/'
const apartmentPath = '/images/apartments/'

const images = {
  hero: `${hotelPath}hotel-hero.jpg`,
  introduction: `${apartmentPath}Luxurious Lobby with Abstract Gold Art.png`,
  reception: `${hotelPath}arrival-reception.jpg`,
  desk: `${apartmentPath}Luxurious Lobby with Sculptural Mural and Rattan Lights.png`,
  lounge: `${hotelPath}guest-lounge.jpg`,
  corridors: `${corporatePath}corridor-art.jpg`,
  waiting: `${corporatePath}lounge-art.jpg`,
  atrium: `${apartmentPath}Aurora Residences Lobby Atrium.png`,
  featured: `${corporatePath}featured-lobby.jpg`,
  featuredDetail: `${corporatePath}featured-detail.jpg`,
  featuredMaterial: `${corporatePath}featured-material.jpg`,
  banner: `${hotelPath}hotel-closing.jpg`,
  sculpture: `${corporatePath}sculpture-space.jpg`,
  sculptureDetail: `${corporatePath}sculpture-detail.jpg`,
  sculptureMaterial: `${corporatePath}sculpture-detail-metal.jpg`,
  detailMetal: `${corporatePath}detail-metal-sculpture.jpg`,
  detailPaint: `${corporatePath}detail-painted-surface.jpg`,
  detailWall: `${corporatePath}detail-wall-art.jpg`,
  detailFacade: `${corporatePath}detail-facade.jpg`,
  closing: `${corporatePath}closing-lobby.jpg`,
} as const

const receptionSpaces = [
  { title: 'Reception desks', description: 'A distinctive visual identity behind the first point of contact.', image: images.reception, alt: 'Contemporary hotel reception desk with curated art and warm finishes.' },
  { title: 'Arrival lounges', description: 'Artworks that welcome guests and create space to pause.', image: images.lounge, alt: 'Welcoming guest lounge with considered furniture and artwork.' },
  { title: 'Waiting areas', description: 'Calm compositions that make time feel considered.', image: images.waiting, alt: 'Bright reception lounge with art, indoor planting and visitor seating.' },
  { title: 'Corridors & passages', description: 'Visual rhythm that connects the journey through a building.', image: images.corridors, alt: 'Art-led corridor leading through a contemporary reception environment.' },
  { title: 'Atriums', description: 'Large-scale focal points visible across multiple levels.', image: images.atrium, alt: 'Lobby atrium arranged around a dramatic sculptural focal point.' },
  { title: 'Lift & vestibule areas', description: 'Compact works that strengthen arrival and circulation.', image: images.desk, alt: 'Sculptural mural and rattan lighting within an arrival lobby.' },
]

const materialDetails = [
  { image: images.detailMetal, alt: 'Close detail of a dark metal sculptural surface.', caption: 'Metal · Surface' },
  { image: images.detailPaint, alt: 'Textured painted artwork with layered colour and gesture.', caption: 'Paint · Gesture' },
  { image: images.detailWall, alt: 'Contemporary wall artwork integrated into an architectural setting.', caption: 'Wall · Composition' },
  { image: images.detailFacade, alt: 'Detailed architectural facade catching shifting natural light.', caption: 'Facade · Light' },
]

function ReceptionImage({ src, alt, sizes, className, priority = false, objectPosition = 'center' }: ReceptionImageProps) {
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

export function ReceptionSpacesPage() {
  return (
    <>
      <section aria-labelledby="reception-hero-title" className="bg-ivory pt-20">
        <div className="relative">
          <ReceptionImage
            src={images.hero}
            alt="Art-led hotel reception with sculptural artwork and warm architectural finishes."
            sizes="100vw"
            className="aspect-[4/3] min-h-[36rem] md:aspect-[16/7] md:min-h-[34rem]"
            priority
            objectPosition="center 50%"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/5 md:bg-gradient-to-r md:from-charcoal/75 md:via-charcoal/20 md:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-9 text-paper sm:px-10 md:inset-y-0 md:left-[6vw] md:flex md:w-[min(44vw,39rem)] md:flex-col md:justify-center md:px-0 md:pb-0">
            <Eyebrow light>Reception spaces / Art for the first impression</Eyebrow>
            <h1 id="reception-hero-title" className="mt-5 max-w-[38rem] font-serif text-[clamp(2.8rem,6.4vw,5.5rem)] leading-[0.91] font-medium text-balance">
              Art that welcomes<br />with <span className="italic text-[#c49a6c]">purpose.</span>
            </h1>
            <p className="mt-5 max-w-[32rem] text-sm leading-[1.7] font-medium text-paper/85 md:text-base">
              Murals, sculptures and spatial artworks created to give reception areas a clear identity, a memorable welcome and an enduring sense of arrival.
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
            <Eyebrow>The arrival experience</Eyebrow>
            <h2 id="experience-title" className="mt-3 max-w-[34rem] font-serif text-[clamp(2.5rem,4vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
              First impressions<br />become <span className="italic text-bronze">lasting memory.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              A reception is both a functional threshold and an expression of identity. Artwork can orient visitors, communicate the character of an organisation and turn an ordinary point of arrival into a considered experience.
            </p>
          </div>
          <ReceptionImage
            src={images.introduction}
            alt="Gold, charcoal and ivory artwork integrated into a polished reception lounge."
            sizes="(min-width: 768px) 58vw, 100vw"
            className="aspect-[4/3] md:col-span-7 md:col-start-6 md:row-start-1 md:aspect-[16/8]"
          />
        </div>
      </section>

      <section id="selected-work" aria-labelledby="spaces-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="grid gap-5 border-t border-charcoal/15 pt-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-7">
              <Eyebrow>Art across the arrival journey</Eyebrow>
              <h2 id="spaces-title" className="mt-3 max-w-[43rem] font-serif text-[clamp(2.45rem,4.2vw,4rem)] leading-[0.96] font-medium text-charcoal text-balance">
                One welcome.<br className="hidden md:block" /> Every point considered.
              </h2>
            </div>
            <p className="max-w-[29rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-4 md:col-start-9">
              From the threshold to the waiting lounge, a coordinated art approach gives the entire reception journey visual clarity and purpose.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 border-b border-charcoal/15 pb-6 sm:grid-cols-3 md:gap-x-5 xl:grid-cols-6 xl:gap-x-4">
            {receptionSpaces.map((space, index) => (
              <figure key={space.title} className="min-w-0">
                <ReceptionImage src={space.image} alt={space.alt} sizes="(min-width: 1280px) 15vw, (min-width: 640px) 30vw, 46vw" className="aspect-[4/3]" />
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
            <Eyebrow>01 / Featured reception</Eyebrow>
            <h2 id="featured-title" className="mt-3 font-serif text-[clamp(2.4rem,3.8vw,3.65rem)] leading-[0.96] font-medium text-charcoal">
              A reception with<br />a <span className="italic text-bronze">distinct identity.</span>
            </h2>
            <p className="mt-4 max-w-[27rem] text-sm leading-relaxed font-medium text-charcoal/70">
              A focal artwork can bring architecture, material and brand language together to establish a memorable moment for every visitor.
            </p>
            <a href="#sculpture" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View full project
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <ReceptionImage src={images.featured} alt="Contemporary lobby reception with a sculptural artwork as the primary arrival focal point." sizes="(min-width: 768px) 42vw, 100vw" className="aspect-[4/3] md:col-span-5 md:aspect-[5/4]" />
          <div className="grid grid-cols-2 gap-3 md:col-span-3 md:grid-cols-1 md:gap-4">
            <ReceptionImage src={images.featuredDetail} alt="Close detail of artwork integrated into a reception interior." sizes="(min-width: 768px) 24vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
            <ReceptionImage src={images.featuredMaterial} alt="Textured sculptural material used within a reception environment." sizes="(min-width: 768px) 24vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="experience-banner-title" className="relative bg-charcoal">
        <ReceptionImage src={images.banner} alt="Sunlit hotel lobby with generous reception seating and architectural artwork." sizes="100vw" className="aspect-[4/3] min-h-[28rem] md:aspect-[16/6] md:min-h-[32rem]" objectPosition="center 42%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/25 to-transparent" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[36rem] text-paper">
            <Eyebrow light>Art as</Eyebrow>
            <h2 id="experience-banner-title" className="mt-3 font-serif text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.9] font-medium">WELCOME.</h2>
            <p className="mt-5 max-w-[27rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Art can orient, reassure and inspire, helping every visitor feel that they have entered a place of meaning and care.
            </p>
          </div>
        </div>
      </section>

      <section id="sculpture" aria-labelledby="sculpture-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto grid max-w-[1440px] gap-5 px-6 md:grid-cols-12 md:items-end md:gap-5 md:px-10 xl:gap-6 xl:px-14">
          <ReceptionImage src={images.sculpture} alt="Sculptural focal point integrated into a contemporary reception space." sizes="(min-width: 768px) 58vw, 100vw" className="aspect-[4/3] md:col-span-7 md:row-span-2 md:aspect-[16/10]" />
          <div className="md:col-span-5 md:col-start-8 md:row-start-1 md:pb-2">
            <Eyebrow>02 / Sculptural intervention</Eyebrow>
            <h2 id="sculpture-title" className="mt-3 font-serif text-[clamp(2.45rem,4vw,3.85rem)] leading-[0.96] font-medium text-charcoal">
              Sculpture creates<br />a <span className="italic text-bronze">natural meeting point.</span>
            </h2>
            <p className="mt-4 max-w-[31rem] text-sm leading-relaxed font-medium text-charcoal/70">
              A sculptural centre can establish scale, organise circulation and give people a memorable landmark as they arrive and move through the space.
            </p>
            <a href="#art-nature" className="group mt-5 inline-flex items-center gap-3 eyebrow text-[0.625rem] text-charcoal">
              View more work
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.3} />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 md:col-span-5 md:col-start-8 md:row-start-2 md:gap-4">
            <ReceptionImage src={images.sculptureDetail} alt="Close detail of a metal sculpture in a reception setting." sizes="(min-width: 768px) 21vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
            <ReceptionImage src={images.sculptureMaterial} alt="Sculptural metal surface showing crafted detail and patina." sizes="(min-width: 768px) 21vw, 48vw" className="aspect-[4/3] md:aspect-[5/3]" />
          </div>
        </div>
      </section>

      <section id="art-nature" aria-labelledby="nature-title" className="bg-ivory py-10 md:py-14">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="grid gap-5 border-t border-charcoal/15 pt-5 md:grid-cols-12 md:items-end md:gap-8">
            <div className="md:col-span-6">
              <Eyebrow>Art · Light · Architecture</Eyebrow>
              <h2 id="nature-title" className="mt-3 font-serif text-[clamp(2.5rem,4vw,3.9rem)] leading-[0.96] font-medium text-charcoal">
                When art completes<br />the arrival.
              </h2>
            </div>
            <p className="max-w-[32rem] text-sm leading-relaxed font-medium text-charcoal/70 md:col-span-5 md:col-start-8">
              The strongest reception works respond to scale, daylight, circulation and the surrounding materials, becoming part of the architecture rather than an isolated addition.
            </p>
          </header>
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
            <ReceptionImage src={images.featured} alt="Art-led reception interior seen as a complete spatial composition." sizes="(min-width: 768px) 49vw, 100vw" className="col-span-2 aspect-[16/8] md:col-span-6 md:aspect-[16/9]" />
            <ReceptionImage src={images.reception} alt="Reception desk with contemporary art and warm finishes." sizes="(min-width: 768px) 23vw, 48vw" className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]" />
            <ReceptionImage src={images.lounge} alt="Reception lounge with curated artwork and comfortable seating." sizes="(min-width: 768px) 23vw, 48vw" className="aspect-[4/3] md:col-span-3 md:aspect-[4/5]" />
            <ReceptionImage src={images.atrium} alt="Wide reception atrium with sculptural architecture and open circulation." sizes="100vw" className="col-span-2 aspect-[16/7] md:col-span-12 md:aspect-[16/5]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="craft-title" className="bg-ivory py-9 md:py-12">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-14">
          <header className="flex flex-col gap-4 border-t border-charcoal/15 pt-5 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Craft · Material · Identity</Eyebrow>
              <h2 id="craft-title" className="mt-3 font-serif text-[clamp(2.3rem,3.7vw,3.5rem)] leading-[0.98] font-medium text-charcoal">
                Made to express<br className="hidden md:block" /> the character of place.
              </h2>
            </div>
            <p className="max-w-[26rem] text-sm leading-relaxed font-medium text-charcoal/70">
              Material, scale and finish are developed around the architecture and organisation, ensuring the artwork feels precise, enduring and distinctly local.
            </p>
          </header>
          <div className="mt-6 grid grid-cols-2 gap-3 border-b border-charcoal/15 pb-5 sm:grid-cols-4 md:gap-4">
            {materialDetails.map((detail) => (
              <figure key={detail.caption} className="min-w-0">
                <ReceptionImage src={detail.image} alt={detail.alt} sizes="(min-width: 1280px) 22vw, (min-width: 640px) 24vw, 46vw" className="aspect-[4/5]" />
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
        <ReceptionImage src={images.closing} alt="Contemporary lobby viewed at dusk with layered art and architectural lighting." sizes="100vw" className="aspect-[4/3] min-h-[32rem] md:aspect-[16/6] md:min-h-[34rem]" objectPosition="center 55%" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/50 to-charcoal/10" />
        <div className="absolute inset-y-0 left-0 z-10 flex w-full max-w-[1440px] items-center px-6 sm:px-10 xl:px-14">
          <div className="max-w-[43rem] text-paper">
            <Eyebrow light>Art for the first impression</Eyebrow>
            <h2 id="closing-title" className="mt-4 font-serif text-[clamp(2.9rem,6vw,5.5rem)] leading-[0.94] font-medium text-balance">
              Create a welcome people <span className="italic text-[#c49a6c]">remember.</span>
            </h2>
            <p className="mt-5 max-w-[30rem] text-sm leading-relaxed font-medium text-paper/85 md:text-base">
              Looking for artwork for a reception, lobby or public-facing arrival space?
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
