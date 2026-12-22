import Image from 'next/image'
import type { ArtworkCategory } from '@/data/site'
import { CtaLink } from './cta-link'
import { ImageReveal, Reveal } from './reveal'

export function ArtworkCategoryPage({ category }: { category: ArtworkCategory }) {
  const gallery = category.gallery

  return (
    <>
      <section className="mt-20 border-b border-charcoal/10 bg-paper">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-12">
          <Reveal className="flex min-h-[440px] flex-col justify-center px-5 py-16 md:px-10 lg:col-span-5 lg:min-h-[620px] xl:px-14">
            <p className="eyebrow text-bronze">Vivek Ranganath · Artworks</p>
            <h1 className="mt-5 font-serif text-[clamp(3.25rem,7vw,6.5rem)] leading-[0.88] font-normal text-charcoal">
              {category.name}
            </h1>
            <p className="mt-7 max-w-[34rem] text-base leading-relaxed font-medium text-warm-grey md:text-lg">
              {category.description}
            </p>
            <CtaLink href="/#contact" className="mt-8 w-fit">Discuss a Commission</CtaLink>
          </Reveal>
          <ImageReveal className="relative min-h-[420px] overflow-hidden bg-stone lg:col-span-7 lg:min-h-[620px]">
            <Image src={category.image} alt={category.imageAlt} fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          </ImageReveal>
        </div>
      </section>

      <section aria-label={`${category.name} gallery`} className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10 xl:px-14">
          <div className="mb-8 flex items-end justify-between border-b border-charcoal/15 pb-5">
            <h2 className="font-serif text-3xl text-charcoal md:text-4xl">Selected Works</h2>
            <p className="eyebrow text-[0.625rem] text-warm-grey">{String(gallery.length).padStart(2, '0')} Works</p>
          </div>

          <div className="columns-1 gap-5 md:columns-2 lg:columns-3 lg:gap-6">
            {gallery.map((item, index) => (
              <Reveal key={item.src} delay={(index % 3) * 0.06} y={16} className="mb-5 break-inside-avoid lg:mb-6">
                <figure className="group">
                  <div className="relative overflow-hidden bg-stone">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={1600}
                      height={1200}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="h-auto w-full transition-transform duration-[1.4s] ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 flex flex-col items-start justify-between gap-8 border-t border-charcoal/15 pt-8 md:flex-row md:items-center">
            <p className="max-w-xl font-serif text-2xl leading-snug text-charcoal md:text-3xl">Commission a work shaped around your space.</p>
            <CtaLink href="/#contact">Start a Conversation</CtaLink>
          </Reveal>
        </div>
      </section>
    </>
  )
}
