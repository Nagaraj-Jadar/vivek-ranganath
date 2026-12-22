import Image from 'next/image'
import { clients } from '@/data/site'
import { Reveal } from './reveal'

export function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-title" className="pt-24 pb-8 md:pt-28 md:pb-10 lg:pt-32 lg:pb-12">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 xl:px-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow flex items-center gap-4 text-warm-grey">
                <span aria-hidden="true" className="h-px w-10 bg-charcoal/30" />
                <span>Clients</span>
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2
                id="clients-title"
                className="mt-10 font-serif text-[clamp(2.25rem,4.2vw,4rem)] leading-[1.02] font-light text-charcoal text-balance"
              >
                Trusted by <span className="italic">leading brands.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.2}>
          <ul className="mt-16 grid grid-cols-2 border-t border-l border-charcoal/15 lg:grid-cols-4">
            {clients.map((client) => (
              <li
                key={client.name}
                className="group flex aspect-[3/2] items-center justify-center border-r border-b border-charcoal/15 bg-paper/30 p-6 transition-colors duration-300 hover:bg-paper/70 md:aspect-[2/1] md:p-8"
              >
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  width={client.width}
                  height={client.height}
                  className={`w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.03] ${client.logoClassName}`}
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function Press() {
  return (
    <section id="press" aria-label="Press feature" className="relative pb-12 pt-0 md:pb-16 lg:pb-20">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 xl:px-14">
        <Reveal>
          <div className="overflow-hidden">
            <Image
              src="/images/toi-final.png"
              alt="Times of India editorial feature featuring Vivek Ranganath"
              width={1800}
              height={1170}
              priority
              className="block h-auto w-full object-contain"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
