import type { Metadata } from 'next'
import { IndustrialCampusesPage } from '@/components/industrial-campuses-page'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/contact'

export const metadata: Metadata = {
  title: 'Industrial Campuses | Vivek Ranganath',
  description:
    'Monumental sculptures, site-specific murals and durable installations created for factories, logistics centres and industrial campuses.',
}

export default function IndustrialCampusesRoute() {
  return (
    <>
      <a
        href="#industrial-main"
        className="eyebrow sr-only z-[60] bg-charcoal px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar homePath="/" />
      <main id="industrial-main">
        <IndustrialCampusesPage />
      </main>
      <Footer homePath="/" />
    </>
  )
}
