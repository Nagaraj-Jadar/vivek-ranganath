import type { Metadata } from 'next'
import { CommercialDevelopmentsPage } from '@/components/commercial-developments-page'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/contact'

export const metadata: Metadata = {
  title: 'Commercial Developments | Vivek Ranganath',
  description:
    'Public art, murals and site-responsive installations created to establish identity across commercial, mixed-use and workplace environments.',
}

export default function CommercialDevelopmentsRoute() {
  return (
    <>
      <a
        href="#commercial-main"
        className="eyebrow sr-only z-[60] bg-charcoal px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar homePath="/" />
      <main id="commercial-main">
        <CommercialDevelopmentsPage />
      </main>
      <Footer homePath="/" />
    </>
  )
}
