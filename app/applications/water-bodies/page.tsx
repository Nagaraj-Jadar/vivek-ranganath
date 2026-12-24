import type { Metadata } from 'next'
import { WaterBodiesPage } from '@/components/water-bodies-page'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/contact'

export const metadata: Metadata = {
  title: 'Water Bodies | Vivek Ranganath',
  description:
    'Sculptures, fountains and site-responsive installations created for pools, ponds, courtyards and water landscapes.',
}

export default function WaterBodiesRoute() {
  return (
    <>
      <a
        href="#water-main"
        className="eyebrow sr-only z-[60] bg-charcoal px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar homePath="/" />
      <main id="water-main">
        <WaterBodiesPage />
      </main>
      <Footer homePath="/" />
    </>
  )
}
