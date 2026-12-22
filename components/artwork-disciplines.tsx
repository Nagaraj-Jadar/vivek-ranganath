import Image from 'next/image'
import { artworkCategories } from '@/data/site'
import { Reveal } from './reveal'

export function ArtworkDisciplines() {
  return (
    <section id="artworks" aria-labelledby="artworks-title" className="border-t border-charcoal/10 bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 xl:px-14">
        <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)] lg:items-end">
          <Reveal>
            <p className="eyebrow text-bronze">Artistic Disciplines</p>
            <h2 id="artworks-title" className="mt-4 font-serif text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[0.98] font-normal text-charcoal text-balance">
              Art Beyond <span className="italic text-bronze">Boundaries.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[420px] text-base leading-relaxed font-medium text-warm-grey md:text-lg">
              From expressive canvas paintings to monumental murals, sculptural installations and architectural wall art, each creation explores the relationship between art, space and human experience.
            </p>
          </Reveal>
        </header>

        <div className="mt-10 grid gap-x-5 gap-y-10 md:mt-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-14">
          {artworkCategories.map((category, index) => (
            <Reveal key={category.slug} delay={(index % 2) * 0.08} y={20}>
              <a href={`/artwork/${category.slug}`} className="group block" aria-label={`Explore ${category.name}`}>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                  <figcaption className="mt-5 grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-3 border-t border-charcoal/15 pt-4">
                    <span className="eyebrow text-[0.625rem] text-bronze">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="font-serif text-[1.75rem] leading-none text-charcoal md:text-[2rem]">{category.name}</h3>
                      <p className="mt-2 max-w-[34rem] text-sm leading-relaxed text-warm-grey">{category.description}</p>
                    </div>
                    <span aria-hidden="true" className="font-serif text-2xl text-bronze transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </figcaption>
                </figure>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
