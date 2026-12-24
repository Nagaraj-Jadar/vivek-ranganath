import type { Metadata } from 'next'
import { GovernmentPublicSpacesPage } from '@/components/government-public-spaces-page'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/contact'

export const metadata: Metadata = {
  title: 'Government / Public Spaces | Vivek Ranganath',
  description:
    'Public sculptures, monuments and site-specific installations created for civic buildings, open spaces, institutions and communities.',
}

export default function GovernmentPublicSpacesRoute() {
  return (
    <>
      <a
        href="#public-main"
        className="eyebrow sr-only z-[60] bg-charcoal px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Navbar homePath="/" />
      <main id="public-main">
        <GovernmentPublicSpacesPage />
      </main>
      <Footer homePath="/" />
    </>
  )
}
