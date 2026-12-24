import type { Metadata } from 'next'
import { LandscapeAreasPage } from '@/components/landscape-areas-page'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/contact'

export const metadata: Metadata = {
  title: 'Landscape Areas | Vivek Ranganath',
  description:
    'Site-responsive sculptures, garden works and outdoor installations created for landscapes shaped by nature, architecture and human movement.',
}

export default function LandscapeAreasRoute() {
  return (
    <>
      <a
        href="#landscape-main"
        className="eyebrow sr-only z-[60] bg-charcoal px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar homePath="/" />
      <main id="landscape-main">
        <LandscapeAreasPage />
      </main>
      <Footer homePath="/" />
    </>
  )
}
